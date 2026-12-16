const User = require("../models/user");
const Profile = require("../models/profile");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { OAuth2Client } = require("google-auth-library");

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

module.exports = {
  signUp,
  logIn,
  googleLogin,
};

async function logIn(req, res) {
  try {
    const user = await User.findOne({ email: req.body.email });

    if (!user || !user.password) {
      throw new Error("Bad credentials");
    }

    const match = await bcrypt.compare(req.body.password, user.password);

    if (!match) throw new Error("Bad credentials");

    res.json(createJWT(user));
  } catch (err) {
    res.status(400).json({ message: "Bad Credentials" });
  }
}

async function signUp(req, res) {
  try {
    const user = await User.create(req.body);

    await Profile.create({
      author: user._id,
      name: user.name,
      avatar: user.avatar,
    });

    res.json(createJWT(user));
  } catch (err) {
    console.error("Signup error:", err);
    res.status(400).json({ message: "Unable to create account." });
  }
}

async function googleLogin(req, res) {
  try {
    const { credential } = req.body;

    if (!credential) {
      return res.status(400).json({
        message: "Google credential is missing.",
      });
    }

    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    if (!payload || !payload.email || payload.email_verified !== true) {
      return res.status(401).json({
        message: "Google could not verify your email address.",
      });
    }

    const email = payload.email.toLowerCase();

    let user = await User.findOne({ email });

    if (!user) {
      user = await User.create({
        name: payload.name || email.split("@")[0],
        email,
      });

      await Profile.create({
        author: user._id,
        name: user.name,
      });
    }

    res.json(createJWT(user));
  } catch (err) {
    console.error("Google login error:", err.message);

    res.status(401).json({
      message: "Unable to sign in with Google.",
    });
  }
}

function createJWT(user) {
  return jwt.sign({ user }, process.env.SECRET, {
    expiresIn: "24h",
  });
}
