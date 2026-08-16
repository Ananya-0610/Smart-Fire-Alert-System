const express = require("express");
const auth = require("../middlewares/auth");
const {
  getNotifications,
  markNotificationRead,
} = require("../controllers/notificationController");

const router = express.Router();

router.get("/", auth, getNotifications);
router.put("/:id/read", auth, markNotificationRead);

module.exports = router;
