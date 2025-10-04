"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
type OtpFormValues = {
  otp: string;
};

const useOtpForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const form = useForm<OtpFormValues>({
    defaultValues: {
      otp: "",
    },
    mode: "onChange"
  });
  const onSubmit = async (data: OtpFormValues): Promise<boolean> => {
    setIsSubmitting(true);
    try {
      console.log("Verifying OTP:", data.otp);
      await new Promise(resolve => setTimeout(resolve, 1000));
      return true;
    } catch (error) {
      form.setError("root", {
        message: "Verification failed. Please try again."
      });
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };
  return { form, onSubmit, isSubmitting };
};
export default useOtpForm;