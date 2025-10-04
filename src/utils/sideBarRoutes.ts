import {
  CalendarClock,
  CircleUserRound,
  Clock,
  FileClock,
  FileMinus,
  FileWarning,
} from "lucide-react";
import React from "react";

interface Route {
  name: string;
  path: string;
  icon: React.ReactNode;
}
export const sideBarRoutes: Route[] = [
  {
    name: "Profile",
    path: "/employee/dashboard",
    icon: React.createElement(CircleUserRound, { size: 22 ,strokeWidth: 1.5}),
  },
  {
    name: "Clock In",
    path: "/employee/dashboard/clock-in",
    icon: React.createElement(Clock, { size: 22,strokeWidth: 1.5 }),
  },
  {
    name: "Time Sheet",
    path: "/employee/dashboard/time-sheet",
    icon: React.createElement(FileClock, { size: 22 ,strokeWidth: 1.5 }),
  },
  {
    name: "Alert",
    path: "/employee/dashboard/alert",
    icon: React.createElement(FileWarning, { size: 22 ,strokeWidth: 1.5 }),
  },
  {
    name: "Time Table",
    path: "/employee/dashboard/time-table",
    icon: React.createElement(CalendarClock, { size: 22 ,strokeWidth: 1.5 }),
  },
  {
    name: "Applications",
    path: "/employee/dashboard/applications",
    icon: React.createElement(FileMinus, { size: 22 ,strokeWidth: 1.5 }),
  },
];
