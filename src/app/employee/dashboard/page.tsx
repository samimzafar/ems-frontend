
import React from "react";
import ProfileTopCard from "@/components/ProfileComponents/ProfileTopCard";
import MySalaryCards from "@/components/ProfileComponents/MySalaryCards";
import SalaryHistory from "@/components/ProfileComponents/SalaryHistory";
import ProfileDocuments from "@/components/ProfileComponents/ProfileDocuments";
import ProfileInfo from "@/components/ProfileComponents/ProfileInfo";

const ProfilePage = () => {
  return <div className="flex flex-col gap-7 w-full h-[85vh] overflow-y-auto pb-4 scrollbar-hide">
    <ProfileTopCard />
    <ProfileInfo />
    <MySalaryCards />
    <SalaryHistory />
    <ProfileDocuments />
  </div>;
};

export default ProfilePage;
