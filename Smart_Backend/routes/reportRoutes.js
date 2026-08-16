const express = require("express");
const auth = require("../middlewares/auth");
const { requireAdmin } = require("../middlewares/roles");
const {
  createReport,
  getReports,
  getReportById,
  updateReportStatus,
} = require("../controllers/reportController");

const router = express.Router();

router.get("/", auth, getReports);
router.get("/:id", auth, getReportById);
router.post("/", auth, createReport);
router.put("/:id", auth, requireAdmin, updateReportStatus);

module.exports = router;
