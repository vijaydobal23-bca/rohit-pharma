import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { ToastProvider } from "../ui/Toast";

const MainLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <ToastProvider>
      <div className="min-h-screen bg-[#F4F7FB] bg-clinical-grid flex flex-col antialiased text-slate-800 relative">
        {/* Soft ambient header glow */}
        <div className="pointer-events-none fixed inset-x-0 top-0 h-72 bg-gradient-to-b from-blue-500/[0.04] via-indigo-500/[0.02] to-transparent z-0" />

        {/* Left Navigation Rail */}
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        {/* Main Workspace */}
        <div className="lg:pl-72 flex flex-col flex-1 min-w-0 relative z-10">
          <Topbar onOpenSidebar={() => setSidebarOpen(true)} />
          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1600px] w-full mx-auto">
            <Outlet />
          </main>
        </div>
      </div>
    </ToastProvider>
  );
};

export default MainLayout;
