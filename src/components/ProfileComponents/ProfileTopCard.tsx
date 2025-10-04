import React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Dot } from "lucide-react";
import Image from "next/image";

const ProfileTopCard = () => {
  return (
    <div className='flex flex-col gap-2'>
      <header className="text-base font-medium">PROFILE</header>
      <div className="bg-white rounded-[10px] border-[1.2px] border-[#E6E6E6] p-6 flex flex-col md:flex-row gap-6 items-center ">
        <Avatar className="w-25 h-25 border-3 border-[#ECECEC] ">
          <AvatarImage src="https://github.com/michael.png" />
          <AvatarFallback className="bg-[#EBEBEB] rounded-full flex items-center justify-center w-32 h-32">
            <Image src="/user.png" height={100} width={100} alt="user" />
          </AvatarFallback>
        </Avatar>
        <div className="flex flex-col gap-2">
          <h4 className="font-semibold md:text-3xl text-[20px] text-center md:text-left">Hasnain Zafar</h4>
          <div className="flex items-center gap-2 text-sm font-normal">
            <p className=" text-[#464646] bg-[#F2F2F2] p-2 rounded-2xl">
              hasnainpak3@gmail.com
            </p>
            <Dot color="#D9D9D9" size={20} strokeWidth={6} />
            <p className="text-[#848484]">Employee id</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfileTopCard