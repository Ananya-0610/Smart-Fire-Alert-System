const Notification = require("../models/Notification");
const User = require("../models/User");

const createNotification = async ({ user, message, type, report }) => {
  if (!user || !message) {
    return null;
  }

  return Notification.create({
    user,
    message,
    type: type || "system",
    report: report || null,
  });
};

const notifyAdmins = async ({ message, type, report }) => {
  const admins = await User.find({ role: "admin" }).select("_id");

  await Promise.all(
    admins.map((admin) =>
      createNotification({
        user: admin._id,
        message,
        type,
        report,
      })
    )
  );
};

module.exports = {
  createNotification,
  notifyAdmins,
};
