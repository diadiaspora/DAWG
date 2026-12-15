const express = require("express");
const router = express.Router();
const authCtrl = require("../controllers/auth");

router.post("/signup", authCtrl.signUp);

router.post("/login", authCtrl.logIn);

router.post("/google", authCtrl.googleLogin);

module.exports = router;
