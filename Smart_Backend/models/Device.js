const mongoose = require("mongoose");

const deviceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    type: {
      type: String,
      required: true, // e.g. "controller", "wifi", "sensor", "display", "power"
    },

    status: {
      type: String,
      enum: ["Online", "Offline", "Connected", "Healthy", "Working", "Stable"],
      default: "Offline",
    },

    firmware: {
      type: String,
      default: "--",
    },

    ip: {
      type: String,
      default: "--",
    },

    memory: {
      type: String,
      default: "--",
    },

    uptime: {
      type: String,
      default: "--",
    },

    lastSeen: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

const Device = mongoose.model("Device", deviceSchema);

module.exports = Device;