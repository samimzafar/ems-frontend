import { AttendanceHeaderInterface, AttendanceStatInterface, SummaryCardInterface } from "@/app/types/timeSheet/Attendance.interface";
import { UserRoundCheck, UserRoundMinus, UserRoundX } from "lucide-react";


export const attendanceHeader: AttendanceHeaderInterface = {
  activePercentage: 66,
  fullWorkDays: 40,
};

export const attendanceStats: AttendanceStatInterface[] = [
  { label: "Present", value: 66, color: "#56C447", width: "66%" },
  { label: "Leave", value: 23, color: "#C4AB47", width: "23%" },
  { label: "Absent", value: 11, color: "#C44747", width: "11%" },
];

export const summaryCards: SummaryCardInterface[] = [
  {
    label: "Attendance",
    value: 250,
    icon: <UserRoundCheck size={28} color="white" />,
    bg: "#56C447",
  },
  {
    label: "Leave",
    value: 20,
    icon: <UserRoundMinus size={28} color="white" />,
    bg: "#C4AB47",
  },
  {
    label: "Absent",
    value: 10,
    icon: <UserRoundX size={28} color="white" />,
    bg: "#C44747",
  },
];
