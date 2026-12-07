import Button from "../../components/common/Button.jsx";
import DataTable, { Badge } from "../../components/admin/DataTable.jsx";
import { users } from "../../services/api.js";

export default function Users() {
  return (
    <>
      <h1 className="page-title mb-6">Users</h1>
      <DataTable rows={users} columns={[
        { key: "name", label: "Name" }, { key: "email", label: "Email" }, { key: "joined", label: "Joined" },
        { key: "status", label: "Status", render: (u) => <Badge value={u.status} /> },
        { key: "act", label: "", render: (u) => (
          <Button size="sm" variant={u.status === "ACTIVE" ? "danger" : "secondary"}>
            {u.status === "ACTIVE" ? "Suspend" : "Reactivate"}
          </Button>) },
      ]} />
    </>
  );
}
