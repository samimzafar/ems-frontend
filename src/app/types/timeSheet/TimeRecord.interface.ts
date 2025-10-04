export interface TimeRecordInterface {
  date: string;
  clockIn: string;
  clockOut: string;
  totalHour: string;
  shiftHour: string;
  status: "On Time" | "Late In" | "Absent" | "Left Early" | "Early Time";
}
