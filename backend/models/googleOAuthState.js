const mongoose = require("mongoose");

const googleOAuthStateSchema = new mongoose.Schema({
  stateHash: {
    type: String,
    required: true,
    unique: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  expiresAt: {
    type: Date,
    required: true,
    expires: 0,
  },
});

module.exports = mongoose.model("GoogleOAuthState", googleOAuthStateSchema);
