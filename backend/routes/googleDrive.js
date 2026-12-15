const express = require("express");
const router = express.Router();
const googleDriveCtrl = require("../controllers/googleDrive");

// Start Google authorization.
router.get("/connect", googleDriveCtrl.connect);

// Handle Google's redirect after authorization.
router.get("/callback", googleDriveCtrl.callback);

// Check Google Drive connection status.
router.get("/status", googleDriveCtrl.getStatus);

// List files in the user's private DAWG folder.
router.get("/files", googleDriveCtrl.listFiles);

// Upload a file (maximum 25 MB).
router.post(
  "/files",
  googleDriveCtrl.upload.single("file"),
  googleDriveCtrl.handleUploadError,
  googleDriveCtrl.uploadFile,
);

// Download a file.
router.get("/files/:fileId/download", googleDriveCtrl.downloadFile);

// Delete a file.
router.delete("/files/:fileId", googleDriveCtrl.deleteFile);

module.exports = router;
