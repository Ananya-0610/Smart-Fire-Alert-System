require("dotenv").config();
const mongoose = require("mongoose");
const Device = require("./models/Device");

const devices = [
  { name: "Arduino UNO", type: "controller", status: "Online", firmware: "v1.2.0", uptime: "2 Days 14 Hours", ip: "192.168.1.10", memory: "62%" },
  { name: "ESP8266 WiFi Module", type: "wifi", status: "Connected", firmware: "v3.1.5", uptime: "2 Days 14 Hours", ip: "192.168.1.15", memory: "48%" },
  { name: "Fire Sensor", type: "sensor", status: "Healthy", firmware: "v1.0.0", uptime: "Always Active" },
  { name: "16x2 LCD Display", type: "display", status: "Working", firmware: "v1.0", uptime: "2 Days" },
  { name: "Power Supply", type: "power", status: "Stable", uptime: "Continuous" },
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  await Device.deleteMany({});
  await Device.insertMany(devices);
  console.log("Devices seeded successfully");
  process.exit();
}

seed();