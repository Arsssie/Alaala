import { useState } from "react";
import Button from "../../components/common/Button.jsx";
import Modal from "../../components/common/Modal.jsx";
import MemoryCard from "../../components/memory/MemoryCard.jsx";
import { memories } from "../../services/api.js";

export default function MyMemories() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="page-title">My memories</h1>
        <Button onClick={() => setOpen(true)}>New memory</Button>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {memories.map((m) => <MemoryCard key={m.id} memory={m} />)}
      </div>

      <Modal open={open} title="New memory page" onClose={() => setOpen(false)}>
        <div className="flex flex-col gap-3">
          <input className="input" placeholder="Title" />
          <textarea className="input" rows="3" placeholder="Description" />
          <select className="input"><option>Private (members only)</option></select>
          <Button onClick={() => setOpen(false)}>Create</Button>
        </div>
      </Modal>
    </>
  );
}
