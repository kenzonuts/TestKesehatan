export default function Badge({ children, color = "primary", className = "" }) {
  const palette = {
    primary: "bg-primary-50 text-primary-600",
    secondary: "bg-secondary-50 text-secondary-500",
    yellow: "bg-yellow-50 text-yellow-700",
    red: "bg-red-50 text-red-600",
    blue: "bg-blue-50 text-blue-600",
    gray: "bg-gray-100 text-gray-600",
  };
  return (
    <span className={`chip ${palette[color] || palette.primary} ${className}`}>
      {children}
    </span>
  );
}
