const express = require("express");
const auth = require("../middlewares/auth");
const { requireAdmin } = require("../middlewares/roles");
const { getDevices, updateDevice } = require("../controllers/devicesController");

const router = express.Router();

router.get("/", auth, getDevices);
router.put("/:id", auth, requireAdmin, updateDevice);

module.exports = router;
