"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
type ForgotFormValues = {
  email: string;
};

const useForgotForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const form = useForm<ForgotFormValues>({
    defaultValues: {
      email: "",
    },
    mode: "onChange",
  });
  const onSubmit = async (data: ForgotFormValues) => {
    setIsSubmitting(true);
    try {
      console.log("Sending OTP to:", data.email);
      await new Promise((resolve) => setTimeout(resolve, 1000));
    } catch (error) {
      form.setError("root", {
        message: "Failed to send OTP. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  return { form, onSubmit, isSubmitting };
};
export default useForgotForm;
