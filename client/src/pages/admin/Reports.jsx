import Button from "../../components/common/Button.jsx";
import DataTable, { Badge } from "../../components/admin/DataTable.jsx";
import { reports } from "../../services/api.js";

export default function Reports() {
  return (
    <>
      <h1 className="page-title mb-6">Reports</h1>
      <DataTable rows={reports} columns={[
        { key: "id", label: "ID" }, { key: "reason", label: "Reason" }, { key: "memory", label: "Memory" },
        { key: "reporter", label: "Reporter" },
        { key: "status", label: "Status", render: (r) => <Badge value={r.status} /> },
        { key: "act", label: "", render: () => <Button size="sm" variant="secondary">Review</Button> },
      ]} />
    </>
  );
}
