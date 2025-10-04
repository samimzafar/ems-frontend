import { Calendar1, ChevronRight, Clock3, ClockArrowDown, ClockArrowUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

interface ClockInProps {
  onStart: () => void;
}

const ClockIn: React.FC<ClockInProps> = ({ onStart }) => {
  return (
    <div className="flex h-[85vh] w-full items-center justify-center">
      <div className="flex gap-4">

        <button className="cursor-pointer w-[235px]  rounded-full md:flex items-center justify-center hidden" onClick={onStart} style={{ background: "linear-gradient(120deg,#F5BA6C 0%, #DE9638 100%)" }} >
          <Image src="/play.png" alt="play" width={62} height={67}/>
        </button>


        <div className="flex flex-col w-[400px] md:gap-4 gap-12 items-center">


          <div className="flex gap-4 flex-col md:flex-row">

            <div className="flex bg-white px-3 py-2 gap-4 rounded-lg flex-1  w-[220px]  border-[1px] border-[#E8E8E8]">
              <div className="rounded-full bg-[#F1F1F1] h-[47px] w-[47px] flex items-center justify-center">
                <Clock3 size={24} strokeWidth={1.5} />
              </div>
              <div className="flex flex-col gap-0.5">
                <header className="text-[#848484] text-[13px]">Time</header>
                <p className="font-medium text-[18px]">
                  <span>10</span>
                  <span> : </span> <span>09</span>
                  <span> am </span>
                </p>
              </div>
            </div>

            <div className="flex bg-white px-3 py-2 gap-4 rounded-lg flex-1 md:w-fit w-[220px] border-[1px] border-[#E8E8E8]">
              <div className="rounded-full bg-[#F1F1F1] h-[47px] w-[47px] flex items-center justify-center">
                <Calendar1 size={24} strokeWidth={1.5} />
              </div>
              <div className="flex flex-col gap-0.5">
                <header className="text-[#848484] text-[13px]">Date</header>
                <p className="font-medium text-[18px]">
                  <span>14</span>
                  <span> April </span> <span>25</span>
                </p>
              </div>
            </div>


          </div>


          <button className="cursor-pointer w-[232px] h-[232px] rounded-full flex items-center justify-center md:hidden" onClick={onStart} style={{ background: "linear-gradient(120deg,#F5BA6C 0%, #DE9638 100%)" }} >
            <Image src="/play.png" alt="play" width={62} height={67} />
          </button>


          <div className="flex flex-col gap-4 bg-white rounded-lg  border-[1px] border-[#E8E8E8] px-4 py-4 md:w-full w-[220px]">
            <header className="font-medium text-sm">MORNING SHIFT</header>
            <div className="flex justify-between flex-col md:flex-row gap-4 md:gap-0">
              <div className="flex gap-4  flex-1">
                <div className="rounded-full bg-[#F1F1F1] h-[47px] w-[47px] flex items-center justify-center">
                  <ClockArrowDown size={24} strokeWidth={1.5} />
                </div>
                <div className="flex flex-col gap-0.5">
                  <header className="text-[#848484] text-[13px]">Clock in</header>
                  <p className="font-medium text-[18px]">
                    <span>09</span>
                    <span> : </span> <span>00</span>
                    <span> am </span>
                  </p>
                </div>
              </div>

              <div className="flex  gap-4 flex-1">

                <div className="rounded-full bg-[#F1F1F1] h-[47px] w-[47px] flex items-center justify-center">

                  <ClockArrowUp size={24} strokeWidth={1.5} />
                </div>
                <div className="flex flex-col gap-0.5">
                  <header className="text-[#848484] text-[13px]">Clock out</header>
                  <p className="font-medium text-[18px]">
                    <span>05</span>
                    <span> : </span> <span>00</span>
                    <span> pm </span>
                  </p>
                </div>
              </div>

            </div>
            <Link
              href="/employee/dashboard/time-table"
              className="flex text-[#848484] text-sm font-normal gap-1 cursor-pointer hover:text-[#5f5f5f] hover:font-medium"
            >
              <p>View Timetable</p>
              <ChevronRight size={22} />
            </Link>
          </div>

        </div>



      </div>
    </div>
  );
};

export default ClockIn;
