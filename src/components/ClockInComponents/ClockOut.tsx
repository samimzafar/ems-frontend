import Image from "next/image";
import React from "react";
import ClockOutShiftSummary from "./ClockOutShiftSummary";
import { Clock3, ClockArrowDown, ClockArrowUp } from "lucide-react";

interface ClockOutProps {
  onStart: () => void;
}
const ClockOut: React.FC<ClockOutProps> = ({ onStart }) => {
  return (
    <div className="flex h-[85vh] w-full  items-center justify-center">
      <div className="flex gap-4 md:flex-row flex-col">
        <div className="flex flex-col gap-4 items-center">
          <div className="flex bg-white ml-3 px-3 py-2 gap-4 rounded-lg w-[235px] border-[1px] border-[#E8E8E8]">
            <div className="rounded-full bg-[#F1F1F1] h-[47px] w-[47px] flex items-center justify-center">
                  <Clock3 size={24} strokeWidth={1.5} />
                </div>
            <div className="flex flex-col gap-0.5">
              <header className="text-[#848484] md:text-[13px] text-[11px]">Active Hours</header>
              <p className="font-medium md:text-[18px] text-[14px] text-[#FF9C00]">
                6<span> h </span>
                <span className="relative top-[1px] text-[#FFE3B6] text-xl leading-none mr-2">
                  &bull;
                </span>
                30
                <span> m </span>
              </p>
            </div>
          </div>
            <button className="cursor-pointer md:w-full md:h-full w-[232px] h-[232px] rounded-full flex items-center justify-center" onClick={onStart} style={{ background: "linear-gradient(120deg,#F5BA6C 0%, #DE9638 100%)" }} >
                      <Image src="/play.png" alt="play" width={62} height={67} />
                    </button>
        </div>
        <div className="flex flex-col w-[400px] gap-4">
          <div className="flex gap-4">

            <div className="flex bg-white px-3 py-2 gap-4 rounded-lg flex-1 border-[1px] border-[#E8E8E8]">
                <div className="rounded-full bg-[#F1F1F1] h-[47px] w-[47px] flex items-center justify-center">
                  <ClockArrowDown size={24} strokeWidth={1.5} />
                </div>
                <div className="flex flex-col gap-0.5">
                  <header className="text-[#848484] text-[13px]">Clock in</header>
                  <p className="font-medium md:text-[18px] text-[14px]">
                    <span>09</span>
                    <span> : </span> <span>00</span>
                    <span> am </span>
                  </p>
              </div>
            </div>

            <div className="flex bg-white px-3 py-2 gap-4 rounded-lg flex-1 border-[1px] border-[#E8E8E8]">
                              <div className="rounded-full bg-[#F1F1F1] h-[47px] w-[47px] flex items-center justify-center">
                                <ClockArrowUp size={24} strokeWidth={1.5} />
                              </div>
                              <div className="flex flex-col gap-0.5">
                                <header className="text-[#848484] text-[13px]">Clock out</header>
                                <p className="font-medium md:text-[18px] text-[14px]">
                                  <span>05</span>
                                  <span> : </span> <span>00</span>
                                  <span> pm </span>
                                </p>
                              </div>
            </div>


          </div>
          <ClockOutShiftSummary />
        </div>
      </div>
    </div>
  );
};

export default ClockOut;
