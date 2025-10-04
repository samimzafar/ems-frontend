import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { timeRecords } from "@/data/TimeRecords";
import { getStatusColor } from "@/methods/getStatusColor";

const TimeSheetTable = ({ onDetailClick }: { onDetailClick: () => void }) => {
  return (
    <>
      <div className="rounded-[9px] border border-[#D9D9D9] overflow-hidden max-h-[420px] overflow-y-auto scrollbar-hide">
        <div className="md:overflow-visible overflow-x-auto">
          <Table className="w-full table-fixed md:min-w-full min-w-[700px]">
            <TableHeader>
              <TableRow className="bg-[#F7F7F7] hover:bg-gray-50 text-[#8E8E8E] text-sm font-normal">
                <TableHead className="pl-7 text-[10px] md:w-auto w-[100px]">
                  Date
                </TableHead>
                <TableHead className="text-[10px] md:w-auto w-[90px]">
                  Clock In
                </TableHead>
                <TableHead className="text-[10px] md:w-auto w-[90px]">
                  Clock Out
                </TableHead>
                <TableHead className="text-[10px] md:w-auto w-[90px]">
                  Total Hour
                </TableHead>
                <TableHead className="text-[10px] md:w-auto w-[90px]">
                  Shift Hour
                </TableHead>
                <TableHead className="text-[10px] md:w-auto w-[80px]">
                  Status
                </TableHead>
                <TableHead className="pr-8 text-right text-[10px] md:w-auto w-[100px]">
                  View Detail
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {timeRecords.map((record, index) => (
                <TableRow
                  key={index}
                  className={`${
                    index % 2 === 0 ? "bg-white" : "bg-[#F7F7F7]"
                  } hover:bg-gray-100 text-sm font-medium`}
                >
                  <TableCell className="pl-7 md:text-base text-[10px] whitespace-nowrap">
                    {record.date}
                  </TableCell>
                  <TableCell className="md:text-base text-[10px] whitespace-nowrap">
                    {record.clockIn}
                  </TableCell>
                  <TableCell className="md:text-base text-[10px] whitespace-nowrap">
                    {record.clockOut}
                  </TableCell>
                  <TableCell className="md:text-base text-[10px] whitespace-nowrap">
                    {record.totalHour}
                  </TableCell>
                  <TableCell className="md:text-base text-[10px] whitespace-nowrap">
                    {record.shiftHour}
                  </TableCell>
                  <TableCell className="md:text-base text-[10px]">
                    <span
                      className={`${getStatusColor(
                        record.status
                      )} md:text-sm text-[10px] font-medium whitespace-nowrap`}
                    >
                      {record.status}
                    </span>
                  </TableCell>
                  <TableCell className="pr-10 text-right">
                    <button
                      onClick={onDetailClick}
                      className="bg-white text-black md:text-[14px] text-[10px] md:px-3 px-1 py-1 rounded-[6px] border border-[#D9D9D9] hover:bg-[#F7F7F7] cursor-pointer whitespace-nowrap"
                    >
                      Detail
                    </button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </>
  );
};

export default TimeSheetTable;
