import {
  Cpu,
  Flame,
  Wifi,
  MonitorSmartphone,
  Zap,
  CheckCircle,
  Clock3,
  Activity,
} from "lucide-react";

const DEVICE_ICONS = {
  "arduino-uno": Cpu,
  "fire-sensor": Flame,
  "tcpip-module": Wifi,
  "lcd-display": MonitorSmartphone,
  "power-supply": Zap,
};

const STATUS_COLORS = {
  normal: {
    badge: "bg-green-100 text-green-700",
    dot: "bg-green-500",
  },
  warning: {
    badge: "bg-yellow-100 text-yellow-700",
    dot: "bg-yellow-500",
  },
  alert: {
    badge: "bg-red-100 text-red-700",
    dot: "bg-red-500",
  },
};

export default function DeviceHealthCard({ device }) {
  const Icon = DEVICE_ICONS[device.id] || Cpu;

  const style =
    STATUS_COLORS[device.statusType] || STATUS_COLORS.normal;

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 p-5 border border-gray-100">

      {/* Top */}

      <div className="flex justify-between items-start">

        <div className="flex gap-4">

          <div className="w-14 h-14 rounded-xl bg-red-50 flex items-center justify-center">
            <Icon className="w-7 h-7 text-red-600" />
          </div>

          <div>

            <h3 className="font-bold text-gray-800">
              {device.name}
            </h3>

            <p className="text-sm text-gray-500">
              {device.detail}
            </p>

          </div>

        </div>

        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold ${style.badge}`}
        >
          {device.status}
        </span>

      </div>

      {/* Divider */}

      <div className="border-t my-5"></div>

      {/* Information */}

      <div className="space-y-3 text-sm">

        <div className="flex justify-between">

          <div className="flex items-center gap-2 text-gray-500">
            <Activity size={16} />
            Status
          </div>

          <div className="flex items-center gap-2">

            <span
              className={`w-2.5 h-2.5 rounded-full ${style.dot}`}
            ></span>

            <span className="font-semibold">
              {device.status}
            </span>

          </div>

        </div>

        <div className="flex justify-between">

          <div className="flex items-center gap-2 text-gray-500">
            <Clock3 size={16} />
            Last Sync
          </div>

          <span className="font-semibold">
            {device.lastComm}
          </span>

        </div>

        <div className="flex justify-between">

          <div className="flex items-center gap-2 text-gray-500">
            <CheckCircle size={16} />
            Health
          </div>

          <span className="text-green-600 font-semibold">
            Good
          </span>

        </div>

      </div>

    </div>
  );
}