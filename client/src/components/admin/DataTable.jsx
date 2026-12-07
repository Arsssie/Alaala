// columns: [{ key, label, render?: (row) => node }]
export default function DataTable({ columns, rows }) {
  return (
    <div className="card overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr>{columns.map((c) => <th key={c.key} className="border-b border-line px-4 py-3 font-medium text-muted">{c.label}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.id ?? i} className="border-b border-line last:border-0">
              {columns.map((c) => <td key={c.key} className="px-4 py-3">{c.render ? c.render(r) : r[c.key]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const Badge = ({ value }) => (
  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
    ["SUSPENDED", "OPEN"].includes(value) ? "bg-crimson/10 text-crimson" : "bg-emerald-100 text-emerald-800"}`}>
    {value}
  </span>
);
