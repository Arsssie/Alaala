const styles = {
  primary: "bg-sun text-ink hover:brightness-95",
  plum: "bg-plum text-white hover:brightness-110",
  danger: "bg-crimson text-white hover:brightness-95",
  secondary: "border border-line bg-white hover:bg-paper",
  ghost: "hover:bg-paper",
};

export default function Button({ variant = "primary", size = "md", className = "", ...props }) {
  const pad = size === "sm" ? "px-3 py-1 text-sm" : "px-4 py-2";
  return (
    <button
      className={`rounded-lg font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${pad} ${styles[variant]} ${className}`}
      {...props}
    />
  );
}
