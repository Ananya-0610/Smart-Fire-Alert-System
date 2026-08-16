const mongoose = require("mongoose");
const Device = require("../models/Device");

const getDevices = async (req, res) => {
  try {
    const devices = await Device.find().sort({ name: 1 });

    const dbState = mongoose.connection.readyState;
    const databaseStatus = dbState === 1 ? "Connected" : "Offline";

    const systemServices = [
      {
        _id: "sys-network",
        name: "Network",
        type: "network",
        status: "Connected",
        firmware: "--",
        ip: "--",
        memory: "--",
        uptime: "Continuous",
        lastSeen: new Date(),
        isSimulated: false,
        integrationNote: "Connected",
      },
      {
        _id: "sys-backend",
        name: "Backend",
        type: "backend",
        status: "Connected",
        firmware: "--",
        ip: "--",
        memory: "--",
        uptime: "Continuous",
        lastSeen: new Date(),
        isSimulated: false,
        integrationNote: "Connected",
      },
      {
        _id: "sys-database",
        name: "Database",
        type: "database",
        status: databaseStatus,
        firmware: "--",
        ip: "--",
        memory: "--",
        uptime: databaseStatus === "Connected" ? "Continuous" : "--",
        lastSeen: new Date(),
        isSimulated: false,
        integrationNote: databaseStatus,
      },
    ];

    res.status(200).json([...devices, ...systemServices]);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch devices",
      error: error.message,
    });
  }
};

const updateDevice = async (req, res) => {
  try {
    const updates = { ...req.body };
    updates.lastSeen = Date.now();
    delete updates._id;

    const device = await Device.findByIdAndUpdate(req.params.id, updates, {
      new: true,
    });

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
