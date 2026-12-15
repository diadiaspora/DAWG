const crypto = require("crypto");
const { google } = require("googleapis");
const multer = require("multer");
const { Readable } = require("stream");

const User = require("../models/user");
const GoogleOAuthState = require("../models/googleOAuthState");
const {
  encryptToken,
  decryptToken,
} = require("../utils/googleTokenEncryption");

const MAX_FILE_SIZE = 25 * 1024 * 1024;

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_FILE_SIZE,
    files: 1,
  },
});

function createOAuthClient() {
  return new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI,
  );
}

function requireUser(req, res) {
  if (!req.user || !req.user._id) {
    res.status(401).json({
      message: "Please log in to DAWG first.",
    });
    return false;
  }

  return true;
}

async function getDriveForUser(userId) {
  const user = await User.findById(userId).select("googleDrive");

  if (!user || !user.googleDrive?.connected) {
    throw new Error("Google Drive is not connected.");
  }

  const { encryptedRefreshToken, iv, authTag, folderId } = user.googleDrive;

  if (!encryptedRefreshToken || !iv || !authTag || !folderId) {
    throw new Error("Google Drive connection is incomplete. Please reconnect.");
  }

  const refreshToken = decryptToken(encryptedRefreshToken, iv, authTag);

  const oauth2Client = createOAuthClient();

  oauth2Client.setCredentials({
    refresh_token: refreshToken,
  });

  return {
    user,
    drive: google.drive({
      version: "v3",
      auth: oauth2Client,
    }),
    folderId,
  };
}

// Start Google authorization.
async function connect(req, res) {
  if (!requireUser(req, res)) return;

  try {
    const state = crypto.randomBytes(32).toString("hex");

    const stateHash = crypto.createHash("sha256").update(state).digest("hex");

    await GoogleOAuthState.create({
      stateHash,
      userId: req.user._id,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000),
    });

    const oauth2Client = createOAuthClient();

    const authorizationUrl = oauth2Client.generateAuthUrl({
      access_type: "offline",
      prompt: "consent",
      include_granted_scopes: true,
      scope: ["openid", "email", "https://www.googleapis.com/auth/drive.file"],
      state,
    });

    res.json({ authorizationUrl });
  } catch (err) {
    console.error("Google Drive connection error:", err);

    res.status(500).json({
      message: "Unable to start Google Drive connection.",
    });
  }
}

// Handle Google's OAuth callback.
async function callback(req, res) {
  const frontendUrl = process.env.FRONTEND_URL || "https://dawgtravel.app";

  try {
    if (req.query.error) {
      return res.redirect(`${frontendUrl}/?googleDrive=cancelled`);
    }

    const { code, state } = req.query;

    if (typeof code !== "string" || typeof state !== "string") {
      return res.redirect(`${frontendUrl}/?googleDrive=error`);
    }

    const stateHash = crypto.createHash("sha256").update(state).digest("hex");

    const authorizationState = await GoogleOAuthState.findOneAndDelete({
      stateHash,
      expiresAt: { $gt: new Date() },
    });

    if (!authorizationState) {
      return res.redirect(`${frontendUrl}/?googleDrive=error`);
    }

    const user = await User.findById(authorizationState.userId);

    if (!user) {
      return res.redirect(`${frontendUrl}/?googleDrive=error`);
    }

    const oauth2Client = createOAuthClient();

    const { tokens } = await oauth2Client.getToken(code);
    oauth2Client.setCredentials(tokens);

    const oauth2 = google.oauth2({
      auth: oauth2Client,
      version: "v2",
    });

    const { data: googleAccount } = await oauth2.userinfo.get();

    if (!googleAccount.email) {
      throw new Error("Unable to retrieve Google account email.");
    }

    // Preserve the existing refresh token only when reconnecting
    // the same Google account.
    let encrypted = null;

    const previousEmail = user.googleDrive?.email;

    const isSameGoogleAccount =
      previousEmail &&
      previousEmail.toLowerCase() === googleAccount.email.toLowerCase();

    if (tokens.refresh_token) {
      encrypted = encryptToken(tokens.refresh_token);
    } else if (isSameGoogleAccount && user.googleDrive?.encryptedRefreshToken) {
      encrypted = null;
    } else {
      throw new Error(
        "Google did not return a refresh token. Please reconnect with Google consent.",
      );
    }

    const drive = google.drive({
      version: "v3",
      auth: oauth2Client,
    });

    // Reuse the existing DAWG folder whenever possible.
    let folderId = isSameGoogleAccount
      ? user.googleDrive?.folderId || null
      : null;

    if (folderId) {
      try {
        const existingFolder = await drive.files.get({
          fileId: folderId,
          fields: "id,mimeType,trashed",
        });

        if (
          existingFolder.data.mimeType !==
            "application/vnd.google-apps.folder" ||
          existingFolder.data.trashed
        ) {
          folderId = null;
        }
      } catch (err) {
        console.warn("Existing DAWG folder unavailable; will recreate it.");
        folderId = null;
      }
    }

    if (!folderId) {
      const folder = await drive.files.create({
        requestBody: {
          name: "DAWG",
          mimeType: "application/vnd.google-apps.folder",
        },
        fields: "id",
      });

      folderId = folder.data.id;
    }

    user.googleDrive = {
      connected: true,
      email: googleAccount.email,
      folderId,
      encryptedRefreshToken:
        encrypted?.encryptedToken ||
        (isSameGoogleAccount ? user.googleDrive?.encryptedRefreshToken : null),
      iv: encrypted?.iv || (isSameGoogleAccount ? user.googleDrive?.iv : null),
      authTag:
        encrypted?.authTag ||
        (isSameGoogleAccount ? user.googleDrive?.authTag : null),
      connectedAt: new Date(),
    };

    await user.save();

    return res.redirect(`${frontendUrl}/?googleDrive=connected`);
  } catch (err) {
    console.error("Google Drive callback error:", err);
    return res.redirect(`${frontendUrl}/?googleDrive=error`);
  }
}

// Check Google Drive connection status.
async function getStatus(req, res) {
  if (!requireUser(req, res)) return;

  try {
    const user = await User.findById(req.user._id).select("googleDrive");

    if (!user) {
      return res.status(404).json({
        message: "User not found.",
      });
    }

    res.json({
      connected: user.googleDrive?.connected || false,
      email: user.googleDrive?.email || null,
    });
  } catch (err) {
    console.error("Google Drive status error:", err);

    res.status(500).json({
      message: "Unable to retrieve Google Drive status.",
    });
  }
}

// List files in this user's DAWG folder.
async function listFiles(req, res) {
  if (!requireUser(req, res)) return;

  try {
    const { drive, folderId } = await getDriveForUser(req.user._id);

    const result = await drive.files.list({
      q: `'${folderId}' in parents and trashed = false`,
      fields: "files(id,name,mimeType,size,modifiedTime)",
      orderBy: "modifiedTime desc",
      pageSize: 100,
    });

    res.json({ files: result.data.files || [] });
  } catch (err) {
    console.error("Google Drive list error:", err);

    res.status(500).json({
      message: "Unable to retrieve your DAWG files.",
    });
  }
}

// Upload one file into this user's DAWG folder.
async function uploadFile(req, res) {
  if (!requireUser(req, res)) return;

  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Please select a file to upload.",
      });
    }

    const { drive, folderId } = await getDriveForUser(req.user._id);

    const result = await drive.files.create({
      requestBody: {
        name: req.file.originalname,
        parents: [folderId],
      },
      media: {
        mimeType: req.file.mimetype || "application/octet-stream",
        body: Readable.from(req.file.buffer),
      },
      fields: "id,name,mimeType,size,modifiedTime",
    });

    res.status(201).json({
      message: "File uploaded successfully.",
      file: result.data,
    });
  } catch (err) {
    console.error("Google Drive upload error:", err);

    res.status(500).json({
      message: "Unable to upload your file.",
    });
  }
}

// Verify that a file belongs to this user's DAWG folder.
async function getOwnedFile(drive, folderId, fileId) {
  const result = await drive.files.get({
    fileId,
    fields: "id,name,mimeType,size,parents,trashed",
  });

  const file = result.data;

  if (
    file.trashed ||
    !Array.isArray(file.parents) ||
    !file.parents.includes(folderId)
  ) {
    const error = new Error("File not found in your DAWG folder.");
    error.status = 404;
    throw error;
  }

  return file;
}

// Download a file from this user's DAWG folder.
async function downloadFile(req, res) {
  if (!requireUser(req, res)) return;

  try {
    const { drive, folderId } = await getDriveForUser(req.user._id);

    const file = await getOwnedFile(drive, folderId, req.params.fileId);

    const result = await drive.files.get(
      {
        fileId: file.id,
        alt: "media",
      },
      {
        responseType: "stream",
      },
    );

    const safeName = file.name.replace(/["\r\n]/g, "_");

    res.setHeader("Content-Disposition", `attachment; filename="${safeName}"`);

    res.setHeader("Content-Type", file.mimeType || "application/octet-stream");

    result.data.on("error", (err) => {
      console.error("Google Drive download stream error:", err);

      if (!res.headersSent) {
        res.status(500).end("Unable to download file.");
      } else {
        res.destroy(err);
      }
    });

    result.data.pipe(res);
  } catch (err) {
    console.error("Google Drive download error:", err);

    if (!res.headersSent) {
      res.status(err.status || 500).json({
        message: err.status ? err.message : "Unable to download your file.",
      });
    }
  }
}

// Delete a file from this user's DAWG folder.
async function deleteFile(req, res) {
  if (!requireUser(req, res)) return;

  try {
    const { drive, folderId } = await getDriveForUser(req.user._id);

    const file = await getOwnedFile(drive, folderId, req.params.fileId);

    await drive.files.delete({
      fileId: file.id,
    });

    res.json({
      message: "File deleted successfully.",
    });
  } catch (err) {
    console.error("Google Drive delete error:", err);

    res.status(err.status || 500).json({
      message: err.status ? err.message : "Unable to delete your file.",
    });
  }
}

// Handle Multer upload errors.
function handleUploadError(err, req, res, next) {
  if (err instanceof multer.MulterError && err.code === "LIMIT_FILE_SIZE") {
    return res.status(413).json({
      message: "Files must be 25 MB or smaller.",
    });
  }

  if (err) {
    return res.status(400).json({
      message: err.message || "Unable to process the uploaded file.",
    });
  }

  next();
}

module.exports = {
  connect,
  callback,
  getStatus,
  listFiles,
  upload,
  uploadFile,
  downloadFile,
  deleteFile,
  handleUploadError,
};
