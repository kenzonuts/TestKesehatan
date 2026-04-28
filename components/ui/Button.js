import Link from "next/link";

const variants = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  outline: "btn-outline",
};

export default function Button({
  variant = "primary",
  href,
  children,
  className = "",
  ...props
}) {
  const cls = `${variants[variant] || variants.primary} ${className}`;
  if (href) {
    return (
      <Link href={href} className={cls} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <button className={cls} {...props}>
      {children}
    </button>
  );
}
