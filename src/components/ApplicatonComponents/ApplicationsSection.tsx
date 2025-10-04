import React, { useState } from "react";
import ApplicationCard from "@/components/ApplicatonComponents/ApplicationCard";
import { Plus, ChevronLeft, ChevronRight } from "lucide-react";
import { applications } from "@/data/Applications";
import { ApplicationsSectionProps } from "@/app/types/applications/ApplicationSectionProps.interface";

const ApplicationsSection: React.FC<ApplicationsSectionProps> = ({
  onCreate,
  onViewMore,
}) => {
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 2;
  const totalPages = Math.ceil(applications.length / itemsPerPage);

  const currentApps = applications.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  const handlePrev = () => {
    if (currentPage > 0) setCurrentPage((prev) => prev - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages - 1) setCurrentPage((prev) => prev + 1);
  };

  return (
    <div className="">
      <h3 className="text-[14px] md:text-[18px] font-medium">NEW APPLICATION</h3>
      <button
        onClick={onCreate}
        className="bg-[#FF9C00] py-5 px-26 w-fit rounded-lg flex items-center md:gap-2 gap-1 text-[12px] md:text-[18px] text-white font-medium cursor-pointer mb-4"
      >
        <Plus /> Create Application
      </button>

      <h3 className="text-[14px] md:text-[18px] font-medium">APPLICATION HISTORY</h3>
      <div className="relative">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {currentApps.map((app) => (
          <ApplicationCard key={app.id} {...app} onViewMore={onViewMore} />

          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-evenly items-center gap-2 bg-[#FFFFFF] py-2 px-4 rounded-md w-40 mx-auto">
          <button
            onClick={handlePrev}
            disabled={currentPage === 0}
            className={`cursor-pointer ${
              currentPage === 0 ? "opacity-30 cursor-not-allowed" : ""
            }`}
          >
            <ChevronLeft size={21} />
          </button>
          <div className="flex gap-3">
            {Array.from({ length: totalPages }).map((_, index) => (
              <div
                key={index}
                onClick={() => setCurrentPage(index)}
                className={`w-[7px] h-[7px] rounded-full cursor-pointer transition-all ${
                  currentPage === index ? "bg-[#FF9C00]" : "bg-[#D9D9D9]"
                }`}
              />
            ))}
          </div>
          <button
            onClick={handleNext}
            disabled={currentPage === totalPages - 1}
            className={`cursor-pointer ${
              currentPage === totalPages - 1
                ? "opacity-30 cursor-not-allowed"
                : ""
            }`}
          >
            <ChevronRight size={21} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ApplicationsSection;
