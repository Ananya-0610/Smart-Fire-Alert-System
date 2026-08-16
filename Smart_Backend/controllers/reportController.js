const Report = require("../models/Report");
const { createNotification, notifyAdmins } = require("../utils/notify");

const ALLOWED_TYPES = [
  "Fire",
  "Smoke",
  "Gas Leak",
  "Electrical Fault",
  "Medical Emergency",
  "Blocked Exit",
];

const ALLOWED_PRIORITIES = ["Low", "Medium", "High", "Critical"];
const ALLOWED_STATUSES = ["Pending", "In Progress", "Resolved"];

const createReport = async (req, res) => {
  try {
    const {
      emergencyType,
      location,
      description,
      priority,
      imageName,
      imageData,
    } = req.body;

    if (!emergencyType || !location || !description) {
      return res.status(400).json({
        message: "Emergency type, location and description are required.",
      });
    }

    if (!ALLOWED_TYPES.includes(emergencyType)) {
      return res.status(400).json({
        message: "Invalid emergency type.",
      });
    }

    const selectedPriority = priority || "Medium";
    if (!ALLOWED_PRIORITIES.includes(selectedPriority)) {
      return res.status(400).json({
        message: "Invalid priority.",
      });
    }

    if (imageData && imageData.length > 1_500_000) {
      return res.status(400).json({
        message: "Image is too large. Please use a smaller photo.",
      });
    }

    const report = await Report.create({
      emergencyType,
      location,
      description,
      priority: selectedPriority,
      status: "Pending",
      reportedBy: req.user.name,
      reportedByUser: req.user._id,
      imageName: imageName || "",
      imageData: imageData || "",
    });

    await createNotification({
      user: req.user._id,
      message: `New emergency report submitted: ${emergencyType} at ${location}.`,
      type: "report_created",
      report: report._id,
    });

    await notifyAdmins({
      message: `New emergency report submitted by ${req.user.name}: ${emergencyType} at ${location}.`,
      type: "report_created",
      report: report._id,
    });

    res.status(201).json({
      message: "Emergency report created successfully",
      report,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create emergency report",
      error: error.message,
    });
  }
};

const getReports = async (req, res) => {
  try {
    const filter =
      req.user.role === "admin" ? {} : { reportedByUser: req.user._id };

    const reports = await Report.find(filter)
      .sort({ createdAt: -1 })
      .select("-imageData");

    res.status(200).json(reports);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch reports",
      error: error.message,
    });
  }
};

const getReportById = async (req, res) => {
  try {
    const report = await Report.findById(req.params.id);

    if (!report) {
      return res.status(404).json({
        message: "Report not found",
      });
    }

    const isOwner =
      report.reportedByUser &&
      report.reportedByUser.toString() === req.user._id.toString();

    if (req.user.role !== "admin" && !isOwner) {
      return res.status(403).json({
        message: "You do not have permission to view this report.",
      });
    }

    res.status(200).json(report);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch report",
      error: error.message,
    });
  }
};

const updateReportStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!ALLOWED_STATUSES.includes(status)) {
      return res.status(400).json({
        message: "Status must be Pending, In Progress or Resolved.",
      });
    }

    const report = await Report.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).select("-imageData");

    if (!report) {
      return res.status(404).json({
        message: "Report not found",
      });
    }

    if (report.reportedByUser) {
      const statusMessage =
        status === "Resolved"
          ? `Your report has been resolved.`
          : `Your report status changed to ${status}.`;

      await createNotification({
        user: report.reportedByUser,
        message: statusMessage,
        type: "status_update",
        report: report._id,
      });
    }

    res.status(200).json({
      message: "Report status updated successfully",
      report,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update report status",
      error: error.message,
    });
  }
};

module.exports = {
  createReport,
  getReports,
  getReportById,
  updateReportStatus,
};
