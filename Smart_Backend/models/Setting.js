const mongoose = require("mongoose");

const settingSchema = new mongoose.Schema(
  {
    smsAlerts: {
      type: Boolean,
      default: true,
    },

    voiceCalls: {
      type: Boolean,
      default: true,
    },

    twoFactorAuth: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const Setting = mongoose.model("Setting", settingSchema);

module.exports = Setting;