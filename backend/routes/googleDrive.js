const express = require("express");
const router = express.Router();
const googleDriveCtrl = require("../controllers/googleDrive");

// Start Google authorization.
router.get("/connect", googleDriveCtrl.connect);

// Handle Google's redirect after authorization.
router.get("/callback", googleDriveCtrl.callback);

// Check Google Drive connection status.
router.get("/status", googleDriveCtrl.getStatus);

module.exports = router;
