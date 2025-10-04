"use client";
import AttendanceRecord from "@/components/TimeSheetComponents/AttendanceRecord";
import ShiftDetailModal from "@/components/TimeSheetComponents/ShiftDetailModal";
import TimeSheetTable from "@/components/TimeSheetComponents/TimeSheetTable";
import TrackedHours from "@/components/TimeSheetComponents/TrackedHours";
import { timeFilters } from "@/data/TimeFilters";
import React, { useState } from "react";

const TimesheetPage = () => {
  const [showDetail, setShowDetail] = useState(false);
  const [filter, setFilter] = useState("month");

  return (
    <div
      className={`w-full relative h-[85vh] ${
        showDetail ? "overflow-hidden" : "overflow-y-scroll"
      } scrollbar-hide`}
    >
      <div className={showDetail ? "blur-[4px]" : ""}>
        <h2 className="font-medium md:text-[16px] text-[14px] mb-3">
          TIME RECORD TABLE
        </h2>
        <TimeSheetTable onDetailClick={() => setShowDetail(true)} />
      </div>
      <div className="flex flex-col gap-6 mt-6">
        <div className="flex gap-2 justify-center md:justify-start">
          {timeFilters.map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`px-4 py-2 text-base font-normal rounded-lg ${
                filter === item
                  ? "bg-[#FF9C00] text-white"
                  : "bg-white text-black border border-[#E6E6E6]"
              }`}
            >
              {item.toUpperCase()}
            </button>
          ))}
        </div>
        <div className="flex w-full gap-4 md:flex-row flex-col items-center">
          <div className="w-full md:w-1/2">
            <AttendanceRecord />
          </div>
          <div className="w-full w-1/2">
            <TrackedHours />
          </div>
        </div>
      </div>
      {showDetail && (
        <ShiftDetailModal isOpen={true} onClose={() => setShowDetail(false)} />
      )}
    </div>
  );
};

export default TimesheetPage;
