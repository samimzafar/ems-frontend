"use client";
import React from "react";
import {
  attendanceHeader,
  attendanceStats,
  summaryCards,
} from "@/data/AttendanceData";

const AttendanceRecord = () => {
  return (
    <div className="flex flex-col gap-4">
      <header className="md:text-[20px] text-[12px] font-medium text-center">
        ATTENDANCE RECORD
      </header>
      <div className="flex flex-col space-y-6 bg-white rounded-lg px-4 pt-2 pb-6 border border-[#E6E6E6]">
        <div className="flex justify-between items-center">
          <div className="flex gap-4 items-center">
            <h2 className="md:text-[60px] text-[18px]  font-semibold">
              {attendanceHeader.activePercentage}%
            </h2>
            <p className="md:text-sm text-[10px] font-normal text-[#6F6F6F] mt-3 pr-1">
              Active
              <br /> Attendance
            </p>
          </div>
          <p className="px-2 py-1 bg-[#FFEDD1] text-[#FF9C00] md:text-sm text-[10px] h-fit rounded-sm mt-6">
            {attendanceHeader.fullWorkDays} Full work days
          </p>
        </div>
        <div className="flex justify-between w-full gap-1 md:-mt-4">
          {attendanceStats
            .filter((stat) => stat.value > 2)
            .map((stat) => {
              const showText = stat.value >= 10;
              return (
                <div
                  key={stat.label}
                  style={{ width: stat.width }}
                  className={`flex flex-col  ${
                    showText ? "md:space-y-1" : "justify-center md:-mt-1"
                  }`}
                >
                  {showText && (
                    <div className="md:h-[20px] flex md:px-2">
                      <span className="md:text-xs text-[10px]">
                        {stat.label}
                      </span>
                    </div>
                  )}

                  <div
                    className="h-[10px] w-full rounded-full"
                    style={{ backgroundColor: stat.color }}
                  ></div>
                  {showText && (
                    <div className="h-[24px] flex px-2">
                      <span className="font-semibold md:text-[14px] text-[10px]">
                        {stat.value}%
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
        </div>

        <div className="flex md:justify-between justify-around md:gap-4 gap-2 overflow-hidde">
          {summaryCards.map((card) => (
            <div
              key={card.label}
              className="flex flex-col bg-[#FCFCFC border border-[#EDEDED] md:px-8 px-10 md:py-8 py-3 md:pt-8 md:pb-4 rounded-lg items-center gap-4 md:w-[12vw] w-[27vw]"
            >
              <div
                className="rounded-full p-3"
                style={{ backgroundColor: card.bg }}
              >
                {card.icon}
              </div>
              <span className="md:text-[32px] text-[12px] font-semibold">
                {card.value}
              </span>
              <span className="md:text-base text-[6px] text-[#6F6F6F] font-normal -mt-4">
                {card.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AttendanceRecord;
