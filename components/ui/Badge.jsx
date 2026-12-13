"use client";

export default function Badge({ children, variant = "default" }) {
  const styles =
    variant === "pro"
      ? "bg-black/80 text-white font-semibold"
      : "bg-black/75 text-white font-medium";

  return (
    <span className={`text-[11px] px-2 py-0.5 rounded-md ${styles}`}>
      {children}
    </span>
  );
}