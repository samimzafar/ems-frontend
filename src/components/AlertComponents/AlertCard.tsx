import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Image from "next/image";
import { AlertCardProps } from "@/app/types/alert/AlertCardProps.interface";

const AlertCard = ({ alert }: AlertCardProps) => {
  return (
    <div className="bg-white w-full p-4 rounded-2xl flex flex-col gap-2 mb-4">
      <div className="flex gap-4 items-center">
        <Avatar className="w-[50px] h-[50px]">
          {alert.user.avatar ? (
            <AvatarImage src={alert.user.avatar} />
          ) : (
            <AvatarFallback className="bg-[#EBEBEB] rounded-full flex items-center justify-center w-[50px] h-[50px]">
              <Image src="/user.png" height={30} width={30} alt="user" />
            </AvatarFallback>
          )}
        </Avatar>
        <div className="flex flex-col">
          <span className="text-[14px] md:text-[16px] text-[#848484]">{alert.user.name}</span>
          <p className="font-medium md:text-[20px] text-[15px]">{alert.title}</p>
        </div>
      </div>

      <p className="md:text-[20px] text-[14px] text-[#848484]">{alert.message}</p>

      <p className="text-[12px] md:text-[16px] text-[#848484]">
        <span>{alert.date}</span>
        <span> – </span>
        {alert.time}
      </p>
    </div>
  );
};

export default AlertCard;
