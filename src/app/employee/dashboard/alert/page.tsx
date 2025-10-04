import AlertCard from "@/components/AlertComponents/AlertCard";
import { alertData } from "@/data/Alert";
import React from "react";

const AlertPage = () => {
  return (
    <div className="w-full md:h-[85vh] overflow-y-scroll scrollbar-hide">
      {alertData.map((alert) => (
        <AlertCard key={alert.id} alert={alert} />
      ))}
    </div>
  );
};

export default AlertPage;
