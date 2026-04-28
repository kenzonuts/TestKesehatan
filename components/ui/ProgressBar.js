export default function ProgressBar({
  value = 0,
  className = "",
  color = "primary",
  showLabel = false,
}) {
  const safe = Math.max(0, Math.min(100, value));
  const bar =
    color === "secondary"
      ? "bg-gradient-to-r from-secondary-300 to-secondary"
      : "bg-gradient-to-r from-primary-300 to-primary";
  return (
    <div className={`w-full ${className}`}>
      <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
        <div
          className={`h-full rounded-full transition-all duration-500 ${bar}`}
          style={{ width: `${safe}%` }}
        />
      </div>
      {showLabel && (
        <div className="mt-1 text-right text-xs font-semibold text-gray-500">
          {safe}%
        </div>
      )}
    </div>
  );
}
