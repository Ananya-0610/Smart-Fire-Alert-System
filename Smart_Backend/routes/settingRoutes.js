const express = require("express");
const auth = require("../middlewares/auth");
const { requireAdmin } = require("../middlewares/roles");
const { getSettings, updateSettings } = require("../controllers/settingController");

const router = express.Router();

router.get("/", auth, requireAdmin, getSettings);
router.put("/", auth, requireAdmin, updateSettings);

module.exports = router;
