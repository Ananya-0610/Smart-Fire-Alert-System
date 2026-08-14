// Generic placeholder used on pages that are not yet fully built out.
// Keeps empty pages visually consistent with the rest of the dashboard.
export default function PlaceholderCard({ icon: Icon, title, message }) {
  return (
    <div className="dash-card flex flex-col items-center justify-center text-center py-16">
      {Icon && (
        <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
          <Icon className="h-6 w-6 text-primary" strokeWidth={1.75} />
        </div>
      )}
      <h3 className="text-base font-semibold text-ink">{title}</h3>
      {message && (
        <p className="text-sm text-ink-muted mt-1 max-w-sm">{message}</p>
      )}
    </div>
  );
}
