import { useState } from "react";
import Button from "../../components/common/Button.jsx";
import Modal from "../../components/common/Modal.jsx";
import PhotoCard from "../../components/memory/PhotoCard.jsx";
import UploadForm from "../../components/memory/UploadForm.jsx";
import { photos, members } from "../../services/api.js";

export default function MemoryPage() {
  const [modal, setModal] = useState(null); // "invite" | "upload" | null
  const close = () => setModal(null);

  return (
    <>
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="page-title">Baguio trip 2026</h1>
          <p className="text-muted">Pine trees, strawberry taho, and too many sweaters.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => setModal("invite")}>Invite</Button>
          <Button onClick={() => setModal("upload")}>Add photos</Button>
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {members.map((m) => (
          <span key={m.name} className="rounded-full border border-line bg-white px-3 py-1 text-sm">
            {m.name} <em className="ml-1 text-xs not-italic text-muted">{m.role}</em>
          </span>
        ))}
      </div>

      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
        {photos.map((p) => <div key={p.id} className="mb-4 break-inside-avoid"><PhotoCard photo={p} /></div>)}
      </div>

      <Modal open={modal === "invite"} title="Invite a member" onClose={close}>
        <div className="flex flex-col gap-3">
          <input className="input" type="email" placeholder="Registered user's email" />
          <Button onClick={close}>Send invitation</Button>
        </div>
      </Modal>
      <Modal open={modal === "upload"} title="Add photos" onClose={close}>
        <UploadForm onDone={close} />
      </Modal>
    </>
  );
}
