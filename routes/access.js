const express = require("express");
const router = express.Router();
const controller = require("../controllers/accessController");

router.get("/admin", controller.vulnerable);
router.get("/admin-safe", controller.safe);

module.exports = router;