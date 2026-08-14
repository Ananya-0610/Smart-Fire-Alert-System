// Small colored pill used to represent a status (normal / warning / alert).
// Centralizing this mapping keeps status colors consistent across the app.
const STATUS_STYLES = {
  normal: 'bg-status-normal/10 text-status-normal border-status-normal/20',
  warning: 'bg-status-warning/10 text-status-warning border-status-warning/20',
  alert: 'bg-status-alert/10 text-status-alert border-status-alert/20',
  neutral: 'bg-slate-100 text-ink-muted border-slate-200',
};

const DOT_STYLES = {
  normal: 'bg-status-normal',
  warning: 'bg-status-warning',
  alert: 'bg-status-alert',
  neutral: 'bg-slate-400',
};

export default function StatusPill({ status = 'neutral', label, pulse = false }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${STATUS_STYLES[status]}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${DOT_STYLES[status]} ${
          pulse ? 'animate-pulse-slow' : ''
        }`}
      />
      {label}
    </span>
  );
}
