const Device = require("../models/Device");

const getDevices = async (req, res) => {
  try {
    const devices = await Device.find().sort({ name: 1 });
    res.status(200).json(devices);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch devices",
      error: error.message,
    });
  }
};

const updateDevice = async (req, res) => {
  try {
    const updates = req.body;
    updates.lastSeen = Date.now();

    const device = await Device.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true }
    );

    if (!device) {
      return res.status(404).json({ message: "Device not found" });
    }

    res.status(200).json({
      message: "Device updated successfully",
      device,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update device",
      error: error.message,
    });
  }
};

module.exports = {
  getDevices,
  updateDevice,
};