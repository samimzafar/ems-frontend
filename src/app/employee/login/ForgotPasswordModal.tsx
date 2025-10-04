"use client";
import React, { useState } from "react";
import ForgotForm from "../../../components/auth/ForgotForm";
import OtpForm from "../../../components/auth/OtpForm";
import ResetForm from "../../../components/auth/ResetForm";
interface ForgotPasswordModalProps {
  onClose: () => void;
}
const ForgotPasswordModal: React.FC<ForgotPasswordModalProps> = ({
  onClose,
}) => {
  const [step, setStep] = useState<"email" | "otp" | "reset">("email");
  const [email, setEmail] = useState("");
  const [resetComplete, setResetComplete] = useState(false);
  const [showVerificationSuccess, setShowVerificationSuccess] = useState(false);

  const handleEmailSuccess = (email: string) => {
    setEmail(email);
    setStep("otp");
  };

  const handleOtpSuccess = () => {
    setStep("reset");
  };

  const handleResetComplete = () => {
    setResetComplete(true);
    setTimeout(() => onClose(), 2000);
  };
  const handleBackToEmail = () => {
    setStep("email");
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center">
      {step === "email" && (
        <ForgotForm onSuccess={handleEmailSuccess} onClose={onClose} />
      )}
      {step === "otp" && (
        <OtpForm
          email={email}
          onSuccess={handleOtpSuccess}
          setShowVerificationSuccess={setShowVerificationSuccess}
          onBack={handleBackToEmail}
        />
      )}
      {step === "reset" && <ResetForm onComplete={handleResetComplete} />}
    </div>
  );
};

export default ForgotPasswordModal;
