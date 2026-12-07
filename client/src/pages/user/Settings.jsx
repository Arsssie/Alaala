import Button from "../../components/common/Button.jsx";
import { currentUser } from "../../services/api.js";

export default function Settings() {
  return (
    <>
      <h1 className="page-title mb-6">Settings</h1>
      <div className="flex max-w-xl flex-col gap-6">
        <section className="card flex flex-col gap-3 p-5">
          <h2 className="font-semibold">Profile</h2>
          <label className="flex flex-col gap-1 text-sm">Name<input className="input" defaultValue={currentUser.name} /></label>
          <label className="flex flex-col gap-1 text-sm">Email (from Google)<input className="input" value={currentUser.email} disabled /></label>
          <Button className="self-start">Save changes</Button>
        </section>

        <section className="card flex flex-col gap-3 p-5">
          <h2 className="font-semibold">Notifications</h2>
          {["New photos in my memories", "Invitations", "Support replies"].map((t) => (
            <label key={t} className="flex items-center gap-2 text-sm"><input type="checkbox" defaultChecked className="accent-plum" /> {t}</label>
          ))}
        </section>

        <section className="card flex items-center justify-between gap-3 border-crimson/40 p-5">
          <div><h2 className="font-semibold text-crimson">Delete account</h2><p className="text-sm text-muted">This cannot be undone.</p></div>
          <Button variant="danger">Delete</Button>
        </section>
      </div>
    </>
  );
}
