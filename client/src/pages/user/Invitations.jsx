import Button from "../../components/common/Button.jsx";
import { invitations } from "../../services/api.js";

export default function Invitations() {
  return (
    <>
      <h1 className="page-title mb-6">Invitations</h1>
      <div className="flex max-w-2xl flex-col gap-3">
        {invitations.map((i) => (
          <div key={i.id} className="card flex flex-wrap items-center justify-between gap-3 p-4">
            <div>
              <p className="font-medium">{i.page}</p>
              <p className="text-sm text-muted">Invited by {i.from} &middot; {i.date}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" size="sm">Decline</Button>
              <Button size="sm">Accept</Button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
