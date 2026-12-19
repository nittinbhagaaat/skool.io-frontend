import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ShieldAlert, LogOut } from "lucide-react";
import PortalSearchBar from "@/components/common/PortalSearchBar";

export default function SuperAdminLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/super-admin-login");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-gray-900 text-white p-4 flex justify-between items-center gap-4 shadow-md flex-shrink-0 z-50 sticky top-0">
        <h1 className="text-xl font-bold flex items-center gap-2 cursor-pointer" onClick={() => navigate("/admin")}>
          <ShieldAlert className="text-red-500" />
          Super Admin Dashboard
        </h1>
        <div className="flex items-center gap-3">
          <PortalSearchBar variant="dark" />
          <Button variant="destructive" size="sm" onClick={handleLogout} className="flex gap-2">
            <LogOut size={16} /> Logout
          </Button>
        </div>
      </header>

      <main className="flex-1 flex flex-col w-full">
        <Outlet />
      </main>
    </div>
  );
}
