import StatsCard from "../../components/admin/StatsCard.jsx";
import DataTable, { Badge } from "../../components/admin/DataTable.jsx";
import { stats, reports } from "../../services/api.js";

export default function Dashboard() {
  return (
    <div className="flex flex-col gap-8">
      <h1 className="page-title">Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard label="Users" value={stats.users} />
        <StatsCard label="Memory pages" value={stats.memories} accent="bg-crimson" />
        <StatsCard label="Photos" value={stats.photos} accent="bg-tangerine" />
        <StatsCard label="Open reports" value={stats.openReports} accent="bg-sun" />
      </div>
      <section>
        <h2 className="mb-3 text-lg font-semibold">Recent reports</h2>
        <DataTable rows={reports} columns={[
          { key: "id", label: "ID" }, { key: "reason", label: "Reason" }, { key: "memory", label: "Memory" },
          { key: "status", label: "Status", render: (r) => <Badge value={r.status} /> },
        ]} />
      </section>
    </div>
  );
}
