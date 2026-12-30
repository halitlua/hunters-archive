const express = require("express");
const searchBosses = require("../controllers/bossController");

const router = express.Router();

router.get("/", searchBosses);

module.exports = router;