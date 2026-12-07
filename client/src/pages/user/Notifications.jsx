import { notifications } from "../../services/api.js";

export default function Notifications() {
  return (
    <>
      <h1 className="page-title mb-6">Notifications</h1>
      <div className="card max-w-2xl divide-y divide-line">
        {notifications.map((n) => (
          <div key={n.id} className="flex items-start gap-3 p-4">
            <span className={`mt-2 size-2 shrink-0 rounded-full ${n.unread ? "bg-crimson" : "bg-line"}`} />
            <div>
              <p>{n.text}</p>
              <p className="text-xs text-muted">{n.time}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
