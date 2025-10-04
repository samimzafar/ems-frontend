import { ApplicationCardProps } from "@/app/types/applications/ApplicationCardProps.interface";

import { getApplicationStatusColor } from "@/methods/getApplicationStatusColor";
import { ChevronRightIcon, NotebookPen } from "lucide-react";

const ApplicationCard: React.FC<ApplicationCardProps> = ({
  title,
  date,
  subtitle,
  status,
  description,
  onViewMore,
}) => {
  const statusClass = getApplicationStatusColor(status);
  return (
    <div className="bg-white md:px-8 md:py-6 px-6 py-4 rounded-xl flex flex-col gap-6">
      <div className="flex justify-between">
        <header className="md:text-2xl text-[14px] font-semibold">{title}</header>
        <span
          className={`md:text-base text-[14px]  font-normal  ${statusClass}`}
        >
          {status}
        </span>
      </div>
      <div className="flex md:gap-4 gap-2">
        <NotebookPen size={26} />
        <h3 className="text[12px] md:text-[20px]">{subtitle}</h3>
      </div>
      <p className="text-[#848484] text-[14px] md:text-[18px] line-clamp-2">{description}</p>
      <div
        onClick={() =>
          onViewMore({ title, date, subtitle, description, status })
        }
        className="flex gap-3 cursor-pointer hover:font-medium"
      >
        <h3 className="text-[#848484] text-[14px] md:text-[18px]">View More</h3>
        <ChevronRightIcon size={26} color="#848484" />
      </div>
    </div>
  );
};

export default ApplicationCard;

