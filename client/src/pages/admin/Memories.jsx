import Button from "../../components/common/Button.jsx";
import DataTable from "../../components/admin/DataTable.jsx";
import { memories, sharedMemories } from "../../services/api.js";

export default function Memories() {
  return (
    <>
      <h1 className="page-title mb-6">Memory pages</h1>
      <DataTable rows={[...memories, ...sharedMemories]} columns={[
        { key: "title", label: "Title" }, { key: "owner", label: "Owner" },
        { key: "members", label: "Members" }, { key: "photos", label: "Photos" },
        { key: "act", label: "", render: () => <Button size="sm" variant="secondary">View</Button> },
      ]} />
    </>
  );
}
