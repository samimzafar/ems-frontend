"use client"
import React, { useRef, useEffect, useState } from "react";
import { X, NotebookPen } from "lucide-react";
import { getApplicationStatusColor } from "@/methods/getApplicationStatusColor";
import { ApplicationModalProps } from "@/app/types/applications/ApplicationModalProps.interface";
import CancelConfirmationModal from "./CancelConfirmationModal";


const ApplicationModal: React.FC<ApplicationModalProps> = ({
  isOpen,
  onClose,
  title,
  date,
  subtitle,
  description,
  status = "Submitted",
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const handleCancelClick = () => {
    setShowConfirmModal(true);
  };

  const handleConfirmCancel = () => {
    setShowConfirmModal(false);
    onClose();
  };


  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node) &&
        !showConfirmModal
      ) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const statusClass = getApplicationStatusColor(status);
  return (
    <div className="absolute inset-0 flex items-center justify-center z-50">
      {!showConfirmModal && (<div className="relative shadow-2xl rounded-lg">
        <button
          onClick={onClose}
          className="absolute -top-9 -right-0 cursor-pointer"
        >
          <X size={24} />
        </button>
        <div
          ref={modalRef}
          className="bg-white rounded-xl max-w-[600px] w-full"
        >
          <div className="p-8">
            <div className="flex flex-col gap-6">
              <div className="flex justify-between">
                <header className="text-[18px] md:text-2xl font-semibold">{title}</header>
                <h3 className="text-[16px] md:text-[20px]">{date}</h3>
              </div>
              <div className="flex gap-4">
                <NotebookPen size={26} />
                <h3 className="text-[16px] md:text-[20px]">{subtitle}</h3>
              </div>
              <p className="text-[#848484] text-[14px] md:text-[18px]">{description}</p>
              <div className="flex justify-between items-center text-base font-normal">
                <p>
                  Status: <span
                    className={`text-base text-[14px] md:text-[16px]  font-normal ${statusClass}`}>{status}</span>
                </p>
                <button
                  disabled={status !== "Submitted"}
                  onClick={handleCancelClick}
                  className={`text-[#848484] text-[14px] border border-[#E8E8E8] rounded-md py-4 px-6 ${status === "Submitted" ? "hover:bg-[#E8E8E8] cursor-pointer" : "opacity-50 cursor-not-allowed"}`}>
                  Cancel Application
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>)}
      <CancelConfirmationModal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        onConfirm={handleConfirmCancel}
      />

    </div>

  );
};

export default ApplicationModal;
