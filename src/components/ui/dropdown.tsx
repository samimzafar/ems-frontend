import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface DropdownProps {
  options: { label: string; value: string }[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  icon?: LucideIcon;
}

const Dropdown: React.FC<DropdownProps> = ({
  options,
  value,
  onChange,
  placeholder = "Application Type",
  error,
  icon: Icon,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative md:w-[24vw] w-full" ref={dropdownRef}>
      <div
        className={cn(
          "flex items-center justify-between border border-[#E8E8E8] rounded-[10px] h-14 px-4 md:text-[22px] text-[18px] text-[#000000] cursor-pointer",
          error && "border-red-500"
        )}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-4">
          {Icon && <Icon className="h-7 w-7 text-[#5C5C5C]" />}
          <span className={value ? "text-[#000]" : "text-[#5C5C5C]"}>
            {value
              ? options.find((opt) => opt.value === value)?.label
              : placeholder}
          </span>
        </div>
        <ChevronDown
          className={cn(
            "w-6 h-6 text-[#5C5C5C] transition-transform duration-300",
            isOpen && "rotate-180"
          )}
        />
      </div>
      {isOpen && (
        <div className="absolute z-10 mt-2 w-full bg-white border border-[#E8E8E8] rounded-[10px] shadow-lg">
          {options.map((opt, idx) => (
            <div
              key={opt.value}
              className={cn(
                "px-4 py-3 text-[16px] md:text-[20px] text-[#000000] cursor-pointer hover:bg-[#f2f2f2]",
                idx !== options.length - 1 && "border-b border-[#E8E8E8]"
              )}
              onClick={() => {
                onChange(opt.value);
                setIsOpen(false);
              }}
            >
              {opt.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dropdown;
