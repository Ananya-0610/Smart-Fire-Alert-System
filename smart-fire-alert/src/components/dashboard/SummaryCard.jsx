const STATUS_STYLES = {
  normal: {
    icon: "bg-green-100 text-green-600",
    badge: "bg-green-100 text-green-700",
    border: "border-green-200",
  },
  warning: {
    icon: "bg-yellow-100 text-yellow-600",
    badge: "bg-yellow-100 text-yellow-700",
    border: "border-yellow-200",
  },
  alert: {
    icon: "bg-red-100 text-red-600",
    badge: "bg-red-100 text-red-700",
    border: "border-red-200",
  },
};

export default function SummaryCard({
  icon: Icon,
  label,
  value,
  description,
  status = "normal",
}) {
  const style = STATUS_STYLES[status];

  return (
    <div
      className={`bg-white rounded-2xl border ${style.border} shadow-sm hover:shadow-lg transition-all duration-300 p-5`}
    >
      <div className="flex justify-between items-start">
        <div
          className={`w-14 h-14 rounded-xl flex items-center justify-center ${style.icon}`}
        >
          <Icon className="w-7 h-7" />
        </div>

        <span
          className={`text-xs font-semibold px-3 py-1 rounded-full ${style.badge}`}
        >
          {status.toUpperCase()}
        </span>
      </div>

      <div className="mt-5">
        <p className="text-gray-500 text-sm">{label}</p>

        <h2 className="text-3xl font-bold mt-2 text-gray-800">
          {value}
        </h2>

        <p className="text-gray-500 text-sm mt-3">
          {description}
        </p>
      </div>
    </div>
  );
}