import React from "react";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
  TableCell,
} from "@/components/ui/table";
import { salaryHistory } from "@/data/SalaryHistory";

const SalaryHistory = () => {
  return (
    <div className="flex flex-col gap-2">
      <header className="md:text-base text-[12px] font-medium">
        SALARY HISTORY
      </header>
      <div className="rounded-[10px] border border-[#D9D9D9] overflow-hidden max-h-[420px] overflow-y-auto scrollbar-hide">
        <div className="md:overflow-visible overflow-x-auto">
          <Table className="w-full table-fixed md:min-w-full min-w-[700px]">
            <TableHeader>
              <TableRow className="bg-[#F7F7F7] hover:bg-gray-50 text-[#8E8E8E] text-[15px] font-normal">
                <TableHead className="pl-7 md:text-base text-[10px] md:w-auto w-[100px]">
                  Date
                </TableHead>
                <TableHead className="md:text-base text-[10px] md:w-auto w-[120px]">
                  Gross Salary
                </TableHead>
                <TableHead className="md:text-base text-[10px] pl-1 md:w-auto w-[100px]">
                  Overtime
                </TableHead>
                <TableHead className="md:text-base text-[10px] pl-1 md:w-auto w-[110px]">
                  Deductions
                </TableHead>
                <TableHead className="md:text-base text-[10px] md:w-auto w-[100px]">
                  Total Hours
                </TableHead>
                <TableHead className="pr-10 text-right md:text-base text-[10px] md:w-auto w-[100px]">
                  Net Paid
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {salaryHistory.map((record, index) => (
                <TableRow
                  key={index}
                  className={`${
                    index % 2 === 0 ? "bg-white" : "bg-[#F7F7F7]"
                  } hover:bg-gray-100 text-sm font-medium`}
                >
                  <TableCell className="pl-7 md:text-base text-[8px] whitespace-nowrap">
                    {record.date}
                  </TableCell>
                  <TableCell className="md:text-base text-[8px] whitespace-nowrap">
                    {record.grossSalary}
                  </TableCell>
                  <TableCell className="md:text-base text-[8px] whitespace-nowrap">
                    {record.overtime}
                  </TableCell>
                  <TableCell className="md:text-base text-[8px] whitespace-nowrap">
                    {record.deductions}
                  </TableCell>
                  <TableCell className="md:text-base text-[8px] whitespace-nowrap">
                    {record.totalHour}
                  </TableCell>
                  <TableCell className="md:text-base text-[8px] text-right pr-10">
                    <span className="md:text-base text-[8px] text-base font-medium text-[#FF9C00] whitespace-nowrap">
                      {record.netPaid}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default SalaryHistory;
