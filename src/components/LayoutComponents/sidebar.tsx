"use client";
import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "../ui/button";
import { sideBarRoutes } from "@/utils/sideBarRoutes";
const Sidebar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const handleLogout = () => {
    router.push("/employee/login");
  };
  return (
    <div className="h-full md:w-57 w-56 bg-white py-4 m-0 pl-4 rounded-t-xl flex flex-col justify-between">
      <nav className="space-y-2">
        {sideBarRoutes.map((item) => {
          const isActive = pathname === item.path;
          return (
            <Link
              key={item.path}
              href={item.path}
              className={`flex items-center gap-4 relative  p-3 transition-colors  hover:text-[#FF9C00] hover:font-semibold text-base group ${isActive
                  ? "font-semibold text-[#FF9C00]"
                  : "text-[#7F7F7F] font-normal"
                }`}
            >
              {(isActive || !isActive) && (
                <div
                  className={`absolute right-0 top-0 h-full w-2.5 rounded-l-xl transition-all duration-200 ${isActive ? "bg-[#FF9C00]" : "group-hover:bg-[#FF9C00]"
                    }`}
                ></div>
              )}
              <span
                className={`transition-transform duration-200 ${isActive
                    ? "scale-112 text-[#FF9C00]"
                    : "group-hover:scale-112"
                  }`}
              >
                {item.icon}
              </span>
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <Button
        className="w-[90%] bg-[#E9E9E9]  text-[#D94848] font-normal hover:font-medium hover:bg-[#afafaf] py-6  text-base"
        onClick={handleLogout}
      >
        Log Out
      </Button>
    </div>
  );
};

export default Sidebar;
