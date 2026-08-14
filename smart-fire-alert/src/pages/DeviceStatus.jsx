import { useEffect, useState } from "react";
import {
  Cpu,
  Wifi,
  Flame,
  MonitorSmartphone,
  Zap,
  CheckCircle,
  XCircle,
  Clock3,
  MemoryStick,
  HardDrive,
  Globe,
} from "lucide-react";

import PageHeader from "../components/common/PageHeader";

// Map device "type" (from backend) to an icon
const TYPE_ICONS = {
  controller: Cpu,
  wifi: Wifi,
  sensor: Flame,
  display: MonitorSmartphone,
  power: Zap,
};

export default function DeviceStatus() {
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/devices")
      .then((response) => response.json())
      .then((data) => {
        setDevices(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching devices:", error);
        setLoading(false);
      });
  }, []);

  const totalDevices = devices.length;

  const offlineDevices = devices.filter(
    (device) => device.status === "Offline"
  ).length;

  const onlineDevices = totalDevices - offlineDevices;

  const overallHealth =
    totalDevices > 0
      ? Math.round((onlineDevices / totalDevices) * 100)
      : 0;

  const allOnline = offlineDevices === 0 && totalDevices > 0;

  // Format "lastSeen" (a timestamp from backend) into a relative string
  const formatLastSeen = (lastSeen) => {
    if (!lastSeen) return "--";

    const diffMs = Date.now() - new Date(lastSeen).getTime();
    const diffSec = Math.floor(diffMs / 1000);

    if (diffSec < 60) return `${diffSec} sec ago`;
    if (diffSec < 3600) return `${Math.floor(diffSec / 60)} min ago`;
    return `${Math.floor(diffSec / 3600)} hr ago`;
  };

  return (
    <div className="space-y-8">
      <PageHeader
        title="Device Status"
        description="Monitor the health and connectivity of every hardware component."
      />

      {/* Hero */}

      <section className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl p-8 text-white shadow-lg">

        <div className="flex justify-between items-center flex-wrap gap-6">

          <div>

            <h1 className="text-4xl font-bold">
              {allOnline ? "All Devices Online" : "Some Devices Need Attention"}
            </h1>

            <p className="mt-3 text-blue-100 max-w-xl">
              {allOnline
                ? "Every connected component is communicating normally with the monitoring system."
                : `${offlineDevices} of ${totalDevices} device(s) currently offline.`}
            </p>

          </div>

          <div className="bg-white/10 rounded-xl p-6">

            <h3 className="font-semibold mb-3">
              Overall Health
            </h3>

            <h2 className="text-4xl font-bold">
              {overallHealth}%
            </h2>

            <p className="text-blue-100">
              Operational
            </p>

          </div>

        </div>

      </section>

      {/* Device Cards */}

      {loading ? (
        <div className="bg-white rounded-2xl shadow-sm p-8 text-center text-gray-500">
          Loading devices...
        </div>
      ) : devices.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm p-8 text-center text-gray-500">
          No devices found.
        </div>
      ) : (
        <section className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

          {devices.map((device) => {
            const Icon = TYPE_ICONS[device.type] || Cpu;
            const isOnline = device.status !== "Offline";

            return (
              <div
                key={device._id}
                className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition p-6"
              >
                <div className="flex justify-between items-center">

                  <div className="flex items-center gap-3">

                    <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center">

                      <Icon className="text-blue-600 w-7 h-7" />

                    </div>

                    <div>

                      <h3 className="font-bold">
                        {device.name}
                      </h3>

                      <span
                        className={`inline-flex items-center gap-1 text-sm ${
                          isOnline ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {isOnline ? (
                          <CheckCircle size={16} />
                        ) : (
                          <XCircle size={16} />
                        )}
                        {device.status}
                      </span>

                    </div>

                  </div>

                </div>

                <div className="border-t my-5"></div>

                <div className="space-y-3 text-sm">

                  <div className="flex justify-between">
                    <span className="flex items-center gap-2 text-gray-500">
                      <HardDrive size={16} />
                      Firmware
                    </span>

                    <span>{device.firmware}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="flex items-center gap-2 text-gray-500">
                      <Clock3 size={16} />
                      Uptime
                    </span>

                    <span>{device.uptime}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="flex items-center gap-2 text-gray-500">
                      <Globe size={16} />
                      IP Address
                    </span>

                    <span>{device.ip}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="flex items-center gap-2 text-gray-500">
                      <MemoryStick size={16} />
                      Memory
                    </span>

                    <span>{device.memory}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="flex items-center gap-2 text-gray-500">
                      <Clock3 size={16} />
                      Last Seen
                    </span>

                    <span>{formatLastSeen(device.lastSeen)}</span>
                  </div>

                </div>
              </div>
            );
          })}

        </section>
      )}

      {/* System Summary */}

      <section className="bg-white rounded-2xl shadow-sm p-6">

        <h2 className="text-xl font-bold mb-6">
          System Summary
        </h2>

        <div className="grid md:grid-cols-4 gap-5">

          <div className="bg-green-50 rounded-xl p-5 text-center">
            <h3 className="text-3xl font-bold text-green-600">
              {totalDevices}
            </h3>
            <p className="text-gray-600 mt-2">
              Connected Devices
            </p>
          </div>

          <div className="bg-blue-50 rounded-xl p-5 text-center">
            <h3 className="text-3xl font-bold text-blue-600">
              {overallHealth}%
            </h3>
            <p className="text-gray-600 mt-2">
              Device Health
            </p>
          </div>

          <div className="bg-yellow-50 rounded-xl p-5 text-center">
            <h3 className="text-3xl font-bold text-yellow-600">
              2 Days
            </h3>
            <p className="text-gray-600 mt-2">
              System Uptime
            </p>
          </div>

          <div className="bg-red-50 rounded-xl p-5 text-center">
            <h3 className="text-3xl font-bold text-red-600">
              {offlineDevices}
            </h3>
            <p className="text-gray-600 mt-2">
              Offline Devices
            </p>
          </div>

        </div>

      </section>

    </div>
  );
}