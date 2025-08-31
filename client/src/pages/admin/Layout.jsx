import React from "react";
import AdminNavbar from "../../components/admin/AdminNavbar";
import AdminSidebar from "../../components/admin/AdminSidebar";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <>
      <div className="flex min-h-screen">
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main content area */}
      <div className="flex-1 flex flex-col ml-16 md:ml-60">
        {/* Navbar */}
        <div className="fixed top-0 left-16 md:left-60 right-0 z-10">
          <AdminNavbar />
        </div>

        {/* Page content */}
        <div className="flex-1 overflow-y-auto mt-16 p-6">
          <Outlet />
        </div>
      </div>
    </div>
    </>
  );
};

export default Layout;
