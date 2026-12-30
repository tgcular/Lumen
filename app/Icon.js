export default function IconButton({ icon: Icon, label, onClick, active, className = "", tip = "top", type = "button", disabled }) {
  const place = tip === "right" ? "bottom-full mb-2 md:bottom-auto md:mb-0 md:left-full md:ml-3" : "bottom-full mb-2";
  return (
    <button type={type} onClick={onClick} disabled={disabled} aria-label={label}
      className={`group relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl transition hover:-translate-y-0.5 disabled:opacity-40 ${active ? "bg-flame/15 text-flame" : "text-ink/60 hover:bg-white/5 hover:text-ink"} ${className}`}>
      <Icon size={22} />
      <span className={`pointer-events-none absolute z-50 whitespace-nowrap rounded-lg bg-ink px-2 py-1 text-xs text-night opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 ${place}`}>{label}</span>
    </button>
  );
}
