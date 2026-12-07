import { NavLink } from "react-router-dom";

export default function Sidebar({ links, open, onClose }) {
  return (
    <>
      {open && <div className="fixed inset-0 z-30 bg-ink/30 lg:hidden" onClick={onClose} />}
      <aside className={`${open ? "fixed" : "hidden"} inset-y-0 left-0 top-14 z-30 w-60 overflow-y-auto border-r border-line bg-white p-3 lg:sticky lg:top-14 lg:block lg:h-[calc(100vh-3.5rem)] lg:shrink-0`}>
        <nav className="flex flex-col gap-1">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} onClick={onClose}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm font-medium ${isActive ? "bg-plum text-white" : "text-ink hover:bg-paper"}`}>
              {l.label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}
