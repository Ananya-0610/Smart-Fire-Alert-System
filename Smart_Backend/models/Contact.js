const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      required: true,
    },

    relation: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["Primary", "Secondary"],
      default: "Secondary",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Contact", contactSchema);