import { TimeRecordInterface } from "@/app/types/timeSheet/TimeRecord.interface";

export const getStatusColor = (status: TimeRecordInterface["status"]) => {
  switch (status) {
    case "On Time":
      return "text-[#58DD58]";
    case "Late In":
      return "text-[#DD5858]";
    case "Absent":
      return "text-black";
    case "Left Early":
      return "text-[#DDBE58]";
    case "Early Time":
      return "text-[#58DD58]";
    default:
      return "text-gray-500";
  }
};

