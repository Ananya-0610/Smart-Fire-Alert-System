const Report = require("../models/Report");

const createReport = async (req, res) => {
  try {
    const { emergencyType, location, description, reportedBy, priority, status } = req.body;

    const report = await Report.create({
      emergencyType,
      location,
      description,
      reportedBy,
      priority,
      status,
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
    const reports = await Report.find().sort({ createdAt: -1 });

    res.status(200).json(reports);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch reports",
      error: error.message,
    });
  }
};

const updateReportStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const report = await Report.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!report) {
      return res.status(404).json({
        message: "Report not found",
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
  updateReportStatus,
};