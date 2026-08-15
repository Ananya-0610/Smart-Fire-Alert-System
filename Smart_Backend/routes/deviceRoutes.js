const express = require("express");

const router = express.Router();

const { getDevices, updateDevice } = require("../controllers/deviceController");

router.get("/", getDevices);

router.put("/:id", updateDevice);

module.exports = router;