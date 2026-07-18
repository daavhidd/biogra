import { useState } from "react";
import { DashboardRoutes, SideBar, Navbar } from "../components";

const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const openSidebar  = () => setIsSidebarOpen(true);
  const closeSidebar = () => setIsSidebarOpen(false);
  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  return (
    <div className="min-h-screen bg-[#F3F5F9]">
      {/* Fixed top navbar */}
      <Navbar isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      {/* Sidebar (handles its own overlay internally) */}
      <SideBar isOpen={isSidebarOpen} onClose={closeSidebar} />

      {/* Main content — offset by navbar height + sidebar width on desktop */}
      <main
        className="
          pt-[69px]
          lg:ml-[270px]
          min-h-screen
          transition-all duration-300
        "
      >
        <div className="p-5 md:p-7">
          <DashboardRoutes />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;