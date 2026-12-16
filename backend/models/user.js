const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const bcrypt = require("bcrypt");

const SALT_ROUNDS = 6;

const googleDriveSchema = new Schema(
  {
    connected: { type: Boolean, default: false },
    email: { type: String, default: null },
    folderId: { type: String, default: null },
    encryptedRefreshToken: { type: String, default: null },
    iv: { type: String, default: null },
    authTag: { type: String, default: null },
    connectedAt: { type: Date, default: null },
  },
  { _id: false },
);

const userSchema = new Schema(
  {
    name: { type: String, required: true },
    email: {
      type: String,
      unique: true,
      trim: true,
      lowercase: true,
      required: true,
    },
    password: {
      type: String,
      default: null,
    },
    googleDrive: {
      type: googleDriveSchema,
      default: () => ({}),
    },
  },
  {
    timestamps: true,

    toJSON: {
      transform: function (doc, ret) {
        delete ret.password;
        delete ret.googleDrive;
        return ret;
      },
    },
  },
);

userSchema.pre("save", async function (next) {
  if (!this.password || !this.isModified("password")) return next();

  this.password = await bcrypt.hash(this.password, SALT_ROUNDS);
  next();
});

module.exports = mongoose.model("User", userSchema);
