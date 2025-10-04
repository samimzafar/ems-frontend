'use client';
import React, { useState } from "react";
import Navbar from "@/components/LayoutComponents/Navbar";
import Sidebar from "@/components/LayoutComponents/sidebar";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  }
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="h-screen">
        <div className="px-3 flex flex-col gap-4 h-full ">
          <Navbar toggleSidebar={toggleSidebar} />
          <div className="flex flex-1 gap-4">
            {sidebarOpen && (
              <>
                <div className="fixed md:relative left-3 md:left-0 top-20 md:top-0 bottom-4 md:bottom-auto z-50 md:z-auto">
                  <Sidebar />
                </div>
              </>
            )}
            <div className="flex h-full w-full">{children}</div>
          </div>

        </div>
      </body>
    </html>
  );
}
