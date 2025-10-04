import Image from "next/image";
import React from "react";

const ShiftSummary = () => {
  return (
    <div className="flex flex-col gap-1 bg-white rounded-lg border-[1px] border-[#E8E8E8] h-full">
      <header className="font-medium md:text-[18px] text-[14px] px-4 pt-4">
        SHIFT SUMMARY
      </header>
      <div className="flex flex-col">
        <div className="flex bg-white gap-4 flex-1 items-center px-4 py-2">
          <Image src="/playbtn.png" alt="clock" width={32} height={32} />
          <p className="text-[#848484]">Start</p>
          <div className="flex justify-end w-full pr-[128px]">
            <p className="text-right w-[80px]">10:00 am</p>
          </div>
        </div>

        <div className="flex bg-[#F5F5F5] gap-4 flex-1 items-center px-4 py-2">
          <Image src="/pausebtn.png" alt="clock" width={32} height={32} />
          <p className="text-[#848484]">Break</p>
          <div className="flex justify-end w-full gap-12">
            <p className="text-right w-[80px]">11:00 am</p>
            <p className="text-right w-[80px]">12:00 pm</p>
          </div>
        </div>

        <div className="flex bg-white gap-4 flex-1 items-center px-4 py-2">
          <Image src="/playbtngreen.png" alt="clock" width={32} height={32} />
          <p className="text-[#848484]">Resume</p>
          <div className="flex justify-end w-full gap-12">
            <p className="text-right w-[80px]">12:00 am</p>
            <p className="text-right w-[80px]">02:00 pm</p>
          </div>
        </div>

        <div className="flex bg-[#F5F5F5] gap-4 flex-1 items-center px-4 py-2">
          <Image src="/stopbtn.png" alt="clock" width={32} height={32} />
          <p className="text-[#848484]">Stop</p>
          <div className="flex justify-end w-full pr-[128px]">
            <p className="text-right w-[80px]">05:30 pm</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShiftSummary;
