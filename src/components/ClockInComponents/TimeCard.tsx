"use client";
import { TimeCardProps } from "@/app/types/clock-in/TimeCardProps";
import { Clock3, Clock4 } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useState } from "react";

const TimeCard: React.FC<TimeCardProps> = ({ onStop }) => {
  const [isPaused, setIsPaused] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const SHIFT_DURATION = 1 * 60;
  const progressPercentage = (elapsedTime / SHIFT_DURATION) * 100;
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (!isPaused) {
      timer = setInterval(() => {
        setElapsedTime((prev) => {
          if (prev >= SHIFT_DURATION) {
            clearInterval(timer);
            return SHIFT_DURATION;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isPaused]);

  const handlePlay = () => setIsPaused(false);
  const handlePause = () => setIsPaused(true);
  const handleStop = () => {
    onStop();
    setElapsedTime(0);
    setIsPaused(true);
  };

  const getTimeComponents = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return [hrs, mins, secs].map((unit) => String(unit).padStart(2, "0"));
  };
  const [h, m, s] = getTimeComponents(elapsedTime);
  return (
    <div className="flex h-[85vh] w-full  items-center justify-center">
      <div className="flex md:flex-row flex-col md:gap-6 gap-2">
        <div className="flex md:flex-col flex-row justify-center gap-4">
          {isPaused ? (
            <button className="cursor-pointer" onClick={handlePlay} >
              <Image
                src="/playbtngreen.png"
                alt="play"
                width={120}
                height={120}
                className="w-[80px] md:w-[120]"
              />
            </button>
          ) : (
            <button className=" cursor-pointer" onClick={handlePause}>
              <Image src="/pausebtn.png" alt="pause" width={120} height={120} className="w-[80px] md:w-[120]" />
            </button>
          )}

          <button className="cursor-pointer" onClick={handleStop}>
            <Image src="/stopbtn.png" alt="stop" width={120} height={120} className="w-[80px] md:w-[120]" />
          </button>
        </div>

        <div className="flex flex-col  w-[380px]  md:w-[420px] gap-4">
          <div className="flex gap-4">
            <div className="flex bg-white px-3 py-2 gap-4 rounded-lg flex-1 border-[1px] border-[#E8E8E8] ">
              <div className="rounded-full bg-[#F1F1F1] h-[47px] w-[47px] flex items-center justify-center">
                <Clock3 size={24} strokeWidth={1.5} />
              </div>
              <div className="flex flex-col gap-0.5">
                <header className="text-[#848484] text-[13px]">Clock in</header>
                <p className="font-medium md:text-[18px] text-[14px]">
                  <span>10</span>
                  <span> : </span> <span>09</span>
                  <span> am </span>
                </p>
              </div>
            </div>

            <div className="flex bg-white px-3 py-2 gap-4 rounded-lg flex-1 border-[1px] border-[#E8E8E8] ">
              <div className="rounded-full bg-[#F1F1F1] h-[47px] w-[47px] flex items-center justify-center">
                <Clock4 size={24} strokeWidth={1.5} />
              </div>
              <div className="flex flex-col gap-0.5 ">
                <header className="text-[#848484] text-[13px]">Off Time</header>
                <p className="font-medium md:text-[18px] text-[14px]">
                  <span>05</span>
                  <span> : </span> <span>00</span>
                  <span> pm </span>
                </p>
              </div>
            </div>
          </div>


          <div className="relative">
            <div className="flex flex-col gap-4 bg-[#F2F2F2] rounded-2xl overflow-hidden md:px-4 px-2 md:py-6 py-3 border-[13px] border-[#ffffff] ">
              <header className="font-medium text-base text-center text-[#848484]">
                Timer
              </header>

              <div className="text-5xl font-medium flex items-center align-middle justify-center md:gap-3.5">
                <div className="flex gap-1.5">
                  <span className="py-2 text-center rounded-md shadow-lg w-10  md:text-[48px] text-[35px]">
                    {h[0]}
                  </span>
                  <span className="bg-white py-2 text-center rounded-md shadow-lg w-10 md:text-[48px] text-[35px]">
                    {h[1]}
                  </span>
                </div>

                <span className="text-[#CBCBCB] text-5xl">:</span>

                <div className="flex gap-1.5">
                  <span className="bg-white py-2 text-center rounded-md shadow-lg w-10  md:text-[48px] text-[35px]">
                    {m[0]}
                  </span>
                  <span className="bg-white py-2 text-center rounded-md shadow-lg w-10 md:text-[48px] text-[35px] ">
                    {m[1]}
                  </span>
                </div>
                <span className="text-[#CBCBCB] text-5xl">:</span>
                <div className="flex gap-1.5">
                  <span className="text-[#CBCBCB] bg-white py-2 text-center rounded-md shadow-lg w-10  md:text-[48px] text-[35px]">
                    {s[0]}
                  </span>
                  <span className="text-[#CBCBCB] bg-white py-2 text-center rounded-md shadow-lg w-10  md:text-[48px] text-[35px]">
                    {s[1]}
                  </span>
                </div>
              </div>
            </div>

            <div className="absolute inset-0 rounded-2xl overflow-hidden "
              style={{
                border: '14px solid transparent',
                borderImage: `conic-gradient(from -0.25turn, #FFA500 ${progressPercentage}%, transparent ${progressPercentage}%) 1`,
                mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              }}

            />
          </div>

        </div>
      </div>
    </div>
  );
};

export default TimeCard;


