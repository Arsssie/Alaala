import { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/common/Navbar.jsx";
import Sidebar from "../components/common/Sidebar.jsx";

const links = [
  { to: "/home", label: "Home" },
  { to: "/my-memories", label: "My memories" },
  { to: "/shared", label: "Shared with me" },
  { to: "/invitations", label: "Invitations" },
  { to: "/notifications", label: "Notifications" },
  { to: "/settings", label: "Settings" },
  { to: "/support", label: "Support" },
];

export default function UserLayout() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen">
      <Navbar onMenu={() => setOpen(!open)} />
      <div className="flex">
        <Sidebar links={links} open={open} onClose={() => setOpen(false)} />
        <main className="min-w-0 flex-1 p-4 sm:p-8"><Outlet /></main>
      </div>
    </div>
  );
}
