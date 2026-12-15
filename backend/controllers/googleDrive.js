const crypto = require("crypto");
const { google } = require("googleapis");

const User = require("../models/user");
const GoogleOAuthState = require("../models/googleOAuthState");
const { encryptToken } = require("../utils/googleTokenEncryption");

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


async function callback(req, res) {
  const frontendUrl = process.env.FRONTEND_URL || "https://dawgtravel.app";
  console.log("Google Drive callback redirecting to:", frontendUrl);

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

    if (!tokens.refresh_token) {
      throw new Error("Google did not return a refresh token.");
    }

    const oauth2 = google.oauth2({
      auth: oauth2Client,
      version: "v2",
    });

    const { data: googleAccount } = await oauth2.userinfo.get();

    if (!googleAccount.email) {
      throw new Error("Unable to retrieve Google account email.");
    }

    const encrypted = encryptToken(tokens.refresh_token);

    const drive = google.drive({
      version: "v3",
      auth: oauth2Client,
    });

    const folder = await drive.files.create({
      requestBody: {
        name: "DAWG",
        mimeType: "application/vnd.google-apps.folder",
      },
      fields: "id",
    });

    user.googleDrive = {
      connected: true,
      email: googleAccount.email,
      folderId: folder.data.id,
      encryptedRefreshToken: encrypted.encryptedToken,
      iv: encrypted.iv,
      authTag: encrypted.authTag,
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

module.exports = {
  connect,
  callback,
  getStatus,
};
