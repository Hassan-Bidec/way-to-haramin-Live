"use client";

import dynamic from "next/dynamic";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useAuthStore } from "@/lib/useAuthStore";

// Lazy load components to reduce build load
const Sidebar = dynamic(() => import("./components/Sidebar"), { ssr: false });
const Topbar = dynamic(() => import("./components/Topbar"), { ssr: false });

export default function DashboardLayout({ children }) {
  const { token } = useAuthStore();

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar only for logged-in users */}
      {token && <Sidebar />}

      <div className="flex-1">
        <Topbar />
        <main className="p-6">{children}</main>
      </div>

      {/* Toast notifications */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  );
}
