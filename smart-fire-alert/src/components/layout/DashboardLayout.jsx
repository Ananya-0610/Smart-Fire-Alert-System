import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function DashboardLayout() {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen flex bg-gray-50">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setSidebarOpen(false)}
        collapsed={collapsed}
      />

      <div className="flex-1 flex flex-col">

        <Navbar
          collapsed={collapsed}
          onMenuClick={() => {
            if (window.innerWidth < 1024) {
              setSidebarOpen(true);
            } else {
              setCollapsed(!collapsed);
            }
          }}
        />

        <main className="flex-1 p-6 transition-all duration-300">
          <Outlet />
        </main>

      </div>
    </div>
  );
}