import { Routes, Route } from "react-router-dom";
import UserLayout from "./layouts/UserLayout.jsx";
import AdminLayout from "./layouts/AdminLayout.jsx";
import Login from "./pages/auth/Login.jsx";
import Home from "./pages/user/Home.jsx";
import MyMemories from "./pages/user/MyMemories.jsx";
import SharedMemories from "./pages/user/SharedMemories.jsx";
import MemoryPage from "./pages/user/MemoryPage.jsx";
import Invitations from "./pages/user/Invitations.jsx";
import Notifications from "./pages/user/Notifications.jsx";
import Settings from "./pages/user/Settings.jsx";
import Support from "./pages/user/Support.jsx";
import Dashboard from "./pages/admin/Dashboard.jsx";
import Users from "./pages/admin/Users.jsx";
import Memories from "./pages/admin/Memories.jsx";
import Reports from "./pages/admin/Reports.jsx";
import SupportInbox from "./pages/admin/SupportInbox.jsx";
import Feedback from "./pages/admin/Feedback.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route element={<UserLayout />}>
        <Route path="/home" element={<Home />} />
        <Route path="/my-memories" element={<MyMemories />} />
        <Route path="/shared" element={<SharedMemories />} />
        <Route path="/memories/:id" element={<MemoryPage />} />
        <Route path="/invitations" element={<Invitations />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/support" element={<Support />} />
      </Route>

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="users" element={<Users />} />
        <Route path="memories" element={<Memories />} />
        <Route path="reports" element={<Reports />} />
        <Route path="support" element={<SupportInbox />} />
        <Route path="feedback" element={<Feedback />} />
      </Route>
    </Routes>
  );
}
