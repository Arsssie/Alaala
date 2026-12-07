export default function StatsCard({ label, value, accent = "bg-plum" }) {
  return (
    <div className="card flex items-center gap-4 p-5">
      <span className={`h-10 w-1.5 rounded-full ${accent}`} />
      <div>
        <p className="text-sm text-muted">{label}</p>
        <p className="text-2xl font-semibold">{value}</p>
      </div>
    </div>
  );
}
