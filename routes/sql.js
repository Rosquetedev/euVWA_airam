const express = require("express");
const router = express.Router();
const controller = require("../controllers/sqlController");

router.get("/sql", controller.form);
router.post("/sql", controller.vulnerable);
router.get("/sql-safe", controller.formSafe);
router.post("/sql-safe", controller.safe);

module.exports = router;