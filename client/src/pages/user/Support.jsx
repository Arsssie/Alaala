import Button from "../../components/common/Button.jsx";
import { supportChats } from "../../services/api.js";

export default function Support() {
  const chat = supportChats[0];
  return (
    <>
      <h1 className="page-title mb-6">Support</h1>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card flex flex-col gap-3 p-5">
          <h2 className="font-semibold">Send feedback or report a problem</h2>
          <select className="input"><option>Feedback</option><option>Report content</option><option>Account issue</option></select>
          <textarea className="input" rows="5" placeholder="Tell us what happened" />
          <Button className="self-start">Submit</Button>
        </section>

        <section className="card flex flex-col gap-3 p-5">
          <h2 className="font-semibold">Conversation with support</h2>
          <div className="flex flex-col gap-2">
            {chat.messages.map((m, i) => (
              <p key={i} className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${m.from === "user" ? "self-end bg-plum text-white" : "self-start bg-paper"}`}>{m.text}</p>
            ))}
          </div>
          <div className="mt-2 flex gap-2"><input className="input" placeholder="Type a message" /><Button>Send</Button></div>
        </section>
      </div>
    </>
  );
}
