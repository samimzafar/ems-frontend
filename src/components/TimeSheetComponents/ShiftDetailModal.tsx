"use client";
import React, { useEffect, useRef } from "react";
import {  Dot, X } from "lucide-react";
import Image from "next/image";
import ShiftSummary from "./ShiftSummary";

const ShiftDetailModal = ({
  onClose,
  isOpen,
}: {
  onClose: () => void;
  isOpen: boolean;
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div 
    className="absolute inset-0 flex justify-center items-center mt-10 z-50">
      <div
      ref={modalRef} 
      className="relative shadow-2xl rounded-lg bg-white p-4  flex flex-col gap-5">
        <div className="flex justify-between items-center">
          <div className="flex items-center text-center gap-2 justify-center">
            <h4 className="md:text-base text-[14px]  font-medium">June 14, 25</h4>
            <Dot size={30} color="#D9D9D9" />
            <h4 className="text-[#58DD58] font-medium text-base">ON TIME</h4>
          </div>
          <button onClick={onClose} className="cursor-pointer">
            <X size={32} color="#141B34" strokeWidth={1} />
          </button>
        </div>

        <div className="flex justify-between gap-4">
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-2gap-4">
              <div className="flex bg-white px-3 py-2 gap-4 rounded-lg flex-1  border-[1px] border-[#E8E8E8]">
                <Image src="/clock.png" alt="clock" width={55} height={55} />

                <div className="flex flex-col gap-2">
                  <header className="text-[#848484]">Time</header>
                  <p className="font-medium text-xl">
                    <span>10</span>
                    <span> : </span> <span>09</span>
                    <span> am </span>
                  </p>
                </div>
              </div>

              <div className="flex bg-white px-3 py-2 gap-4 rounded-lg flex-1 border-[1px] border-[#E8E8E8] ">
                <Image src="/calendar.png" alt="clock" width={55} height={55} />
                <div className="flex flex-col gap-2">
                  <header className="text-[#848484]">Date</header>
                  <p className="font-medium md:text-xl text-[12px]">
                    <span>14</span>
                    <span> April </span> <span>25</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white border border-[#E8E8E8] rounded-lg p-4 flex flex-col gap-3 w-full font-semibold text-2xl">
              <div className="flex items-center gap-2">
                <p>7 h</p>
                <Dot
                  size={35}
                  strokeWidth={4}
                  color="#D9D9D9"
                  className="m-0"
                />
                <p>36 m</p>
                <span className="font-normal md:text-sm text-[10px] text-[#6F6F6F] mt-2">
                  Total hour
                </span>
              </div>

              <div className="flex justify-between md:text-base text-[10px] font-normal px-3 text-[#6F6F6F]">
                <span>Work Active</span>
                <span>Break</span>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex w-full h-[10px] gap-[2px]">
                  <div className="bg-[#56C447] h-full w-[70%] rounded-full"></div>
                  <div className="bg-[#C4AB47] h-full w-[30%] rounded-full"></div>
                </div>

                <div className="flex justify-between mt-1 font-semibold md:text-base text-[10px] items-center px-3">
                  <div className="flex">
                    <span className="">5 h</span>
                    <Dot strokeWidth={5} color="#D9D9D9" />
                    <span>18 m</span>
                  </div>

                  <div className="flex">
                    <span>2h</span>
                    <Dot strokeWidth={5} color="#D9D9D9" />
                    <span>18 m</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4 bg-white rounded-lg border-[1px] border-[#E8E8E8] px-4 py-4">
              <header className="font-medium md:text-[18px] text-[14px]">MORNING SHIFT</header>
              <div className="flex">
                <div className="flex gap-4  flex-1 ">
                  <Image
                    src="/clock-in.png"
                    alt="clock"
                    width={55}
                    height={55}
                  />
                  <div className="flex flex-col gap-1">
                    <header className="text-[#848484]">Date</header>
                    <p className="font-medium md:text-xl text-sm">
                      <span>14</span>
                      <span> April </span> <span>25</span>
                    </p>
                  </div>
                </div>

                <div className="flex  gap-4 flex-1">
                  <Image
                    src="/clock-out.png"
                    alt="clock"
                    width={55}
                    height={55}
                  />
                  <div className="flex flex-col gap-1">
                    <header className="text-[#848484]">Date</header>
                    <p className="font-medium md:text-xl text-sm">
                      <span>14</span>
                      <span> April </span> <span>25</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <ShiftSummary />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShiftDetailModal;
