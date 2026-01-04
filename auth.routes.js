// const express = require("express");
// const router = express.Router();

// const { login } = require("../controllers/auth.controller");

// // POST /api/auth/login
// router.post("/login", login);

// module.exports = router;   // ✅ VERY IMPORTANT
const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth.controller");

router.post("/login", authController.login);

module.exports = router;
