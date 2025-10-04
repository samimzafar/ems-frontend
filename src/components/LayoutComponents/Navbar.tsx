import Image from "next/image";
import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Menu } from "lucide-react";

const Navbar = ({ toggleSidebar }: { toggleSidebar: () => void }) => {
  return (
    <div className="navbar-container flex items-center justify-between px-4 py-2 rounded-b-xl bg-white">
      <Menu className="md:hidden" onClick={toggleSidebar}/>
      <div className="md:flex gap-23 items-center hidden">
        <Image
          src="/LetsoutsourceBlackLogo.png"
          width={120}
          height={50}
          alt="logo"
        />
        <p className="text-xl font-normal">
          Hello <span className="font-semibold">Hasnain!</span>
        </p>
      </div>

      <div className="flex gap-5 items-center">
        <div className="flex flex-col text-end">
          <span className="font-medium text-[18px]">Hasnain</span>
          <p className="text-sm text-[#848484]">Hasnain@gmail.com</p>
        </div>

        <Avatar className="w-[50px] h-[50px]">
          <AvatarImage src="https://github.com/michael.png" />
          <AvatarFallback className="bg-[#EBEBEB] rounded-full flex items-center justify-center w-[50px] h-[50px]">
            <Image src="/user.png" height={30} width={30} alt="user" />
          </AvatarFallback>
        </Avatar>
      </div>
    </div>
  );
};

export default Navbar;
