import { useState } from "react";
import DashboardSidebar from "../components/dashboard/DashboardSidebar";
import DashboardTopbar from "../components/dashboard/DashboardTopbar";
import { useProfile } from "../hooks/useProfile";

export default function DashboardLayout({ children, title = "Dashboard" }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { data: user = null } = useProfile();

  return (
    <div className="flex min-h-screen bg-[#EAF3F6] font-sans">
      <DashboardSidebar
        user={user}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />
      <div className="flex-1 min-w-0 flex flex-col">
        <DashboardTopbar
          title={title}
          user={user}
          onMenuClick={() => setMobileOpen(true)}
        />
        <div className="flex-1 px-4 sm:px-6 py-6">{children}</div>
      </div>
    </div>
  );
}
