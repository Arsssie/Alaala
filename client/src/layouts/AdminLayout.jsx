import { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/common/Navbar.jsx";
import Sidebar from "../components/common/Sidebar.jsx";

const links = [
  { to: "/admin", label: "Dashboard", end: true },
  { to: "/admin/users", label: "Users" },
  { to: "/admin/memories", label: "Memories" },
  { to: "/admin/reports", label: "Reports" },
  { to: "/admin/support", label: "Support inbox" },
  { to: "/admin/feedback", label: "Feedback" },
];

export default function AdminLayout() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen">
      <Navbar admin onMenu={() => setOpen(!open)} />
      <div className="flex">
        <Sidebar links={links} open={open} onClose={() => setOpen(false)} />
        <main className="min-w-0 flex-1 p-4 sm:p-8"><Outlet /></main>
      </div>
    </div>
  );
}
