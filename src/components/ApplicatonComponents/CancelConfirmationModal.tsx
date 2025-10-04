import { CancelConfirmationModalProps } from "@/app/types/applications/CancelConfirmationModalProps";
import React from "react";

const CancelConfirmationModal: React.FC<CancelConfirmationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
}) => {
  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-opacity-30 z-50">
      <div className="bg-white p-8 rounded-xl shadow-lg w-lg text-center space-y-6">
        <h2 className="md:text-2xl text-[20px] font-medium">Are You Sure?</h2>
        <p className="text-[#545353] md:text-lg text-[16px] font-normal">
          Are you sure you want to cancel this application? 
            This action cannot be undone.
        </p>
        <div className="flex justify-center gap-8 mt-7">
          <button
            onClick={onClose}
            className="py-2.5 md:px-12 px-6 w-full rounded-md border md:text-xl text-[15px] font-normal border-[#E8E8E8] hover:bg-gray-100 cursor-pointer"
          >
            Go Back
          </button>
          <button
            onClick={onConfirm}
            className="py-2.5 md:px-12 px-6 w-full rounded-md bg-[#B50000] md:text-base text-[14px] font-normal text-white hover:bg-red-700 border-none cursor-pointer"
          >
            Yes, Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default CancelConfirmationModal;