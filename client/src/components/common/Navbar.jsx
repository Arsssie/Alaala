import { Link } from "react-router-dom";
import { currentUser } from "../../services/api.js";

export default function Navbar({ onMenu, admin = false }) {
  return (
    <header className="sticky top-0 z-40 flex h-14 items-center gap-3 border-b border-line bg-white px-4">
      <button onClick={onMenu} aria-label="Menu" className="text-2xl lg:hidden">&#9776;</button>
      <Link to={admin ? "/admin" : "/home"} className="font-script text-3xl text-plum">Alaala</Link>
      {admin && <span className="rounded-full bg-plum px-2 py-0.5 text-xs text-white">Admin</span>}
      <div className="flex-1" />
      {!admin && <input className="input hidden max-w-xs sm:block" placeholder="Search memories" />}
      {!admin && (
        <Link to="/notifications" aria-label="Notifications" className="relative text-xl">
          &#128276;<span className="absolute -right-1 top-0 size-2 rounded-full bg-crimson" />
        </Link>
      )}
      <Link to="/" title={`${currentUser.name} (sign out)`}
        className="grid size-9 place-items-center rounded-full bg-plum text-white">{currentUser.name[0]}</Link>
    </header>
  );
}
