import { useState } from "react";
import Button from "../../components/common/Button.jsx";
import { supportChats } from "../../services/api.js";

export default function SupportInbox() {
  const [active, setActive] = useState(supportChats[0]);
  return (
    <>
      <h1 className="page-title mb-6">Support inbox</h1>
      <div className="grid gap-4 md:grid-cols-[260px_1fr]">
        <div className="card divide-y divide-line">
          {supportChats.map((c) => (
            <button key={c.id} onClick={() => setActive(c)}
              className={`block w-full p-4 text-left ${active.id === c.id ? "bg-paper" : ""}`}>
              <p className="font-medium">{c.user}</p>
              <p className="truncate text-sm text-muted">{c.messages.at(-1).text}</p>
            </button>
          ))}
        </div>
        <div className="card flex min-h-80 flex-col gap-3 p-5">
          <h2 className="font-semibold">{active.user}</h2>
          <div className="flex flex-1 flex-col gap-2">
            {active.messages.map((m, i) => (
              <p key={i} className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${m.from === "admin" ? "self-end bg-plum text-white" : "self-start bg-paper"}`}>{m.text}</p>
            ))}
          </div>
          <div className="flex gap-2"><input className="input" placeholder="Reply" /><Button>Send</Button></div>
        </div>
      </div>
    </>
  );
}
