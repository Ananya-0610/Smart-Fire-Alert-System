const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema(
  {
    emergencyType: {
      type: String,
      required: [true, "Emergency type is required"],
      trim: true,
    },
    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },
    reportedBy: {
      type: String,
      required: [true, "Reporter name is required"],
      trim: true,
    },
    reportedByUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    priority: {
      type: String,
      enum: ["Low", "Medium", "High", "Critical"],
      default: "Medium",
    },
    status: {
      type: String,
      enum: ["Pending", "In Progress", "Resolved"],
      default: "Pending",
    },
    imageName: {
      type: String,
      default: "",
    },
    imageData: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const Report = mongoose.model("Report", reportSchema);

module.exports = Report;
