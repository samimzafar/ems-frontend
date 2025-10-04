import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const ClockOutShiftSummary = () => {
  return (
    <div className="flex flex-col gap-1 bg-white rounded-lg border-[1px] border-[#E8E8E8] ">
      <header className="font-medium text-xs px-4 pt-4">
        SHIFT SUMMARY
      </header>
      <div className="flex flex-col">
        <div className="flex bg-white gap-4 flex-1 items-center px-4 py-2 text-[13px]">
          <Image src="/playbtn.png" alt="clock" width={24} height={24} />
          <p className="text-[#848484]">Start</p>
          <div className="flex justify-end w-full pr-[128px]">
            <p className="text-right w-[80px]">10:00 am</p>
          </div>
        </div>

        <div className="flex bg-[#F5F5F5] gap-4 flex-1 items-center px-4 py-2 text-[13px]">
          <Image src="/pausebtn.png" alt="clock" width={24} height={24} />
          <p className="text-[#848484]">Break</p>
          <div className="flex justify-end w-full gap-12">
            <p className="text-right w-[80px]">11:00 am</p>
            <p className="text-right w-[80px]">02:00 pm</p>
          </div>
        </div>

        <div className="flex bg-white gap-4 flex-1 items-center px-4 py-2 text-[13px]">
          <Image src="/playbtngreen.png" alt="clock" width={24} height={24} />
          <p className="text-[#848484]">Resume</p>
          <div className="flex justify-end w-full gap-12">
            <p className="text-right w-[80px]">12:00 am</p>
            <p className="text-right w-[80px]">04:00 pm</p>
          </div>
        </div>

        <div className="flex bg-[#F5F5F5] gap-4 flex-1 items-center px-4 py-2 text-[13px]">
          <Image src="/stopbtn.png" alt="clock" width={24} height={24} />
          <p className="text-[#848484]">Stop</p>
          <div className="flex justify-end w-full pr-[128px]">
            <p className="text-right w-[80px]">05:30 pm</p>
          </div>
        </div>

        <Link
          href="/employee/dashboard/time-sheet"
          className="flex rounded-lg bg-white gap-2 flex-1 items-center px-6 py-3.5 text-[#848484] text-sm  hover:text-[#5f5f5f] hover:font-medium"
        >
          <p>See more</p>
          <ChevronRight size={24} strokeWidth={2}/>
        </Link>
      </div>
    </div>
  );
};

export default ClockOutShiftSummary;
