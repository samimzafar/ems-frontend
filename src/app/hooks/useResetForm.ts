"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";

type ResetFormValues = {
  password: string;
  confirmPassword: string;
};

const useResetForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const form = useForm<ResetFormValues>({
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
    mode: "onChange"
  });

  const onSubmit = async (data: ResetFormValues) => {
    setIsSubmitting(true);
    try {
      if (data.password !== data.confirmPassword) {
        form.setError("confirmPassword", { message: "Passwords don't match" });
        return;
      }
      console.log("Resetting password:", data.password);
      await new Promise((resolve) => setTimeout(resolve, 1000));
    } finally {
      setIsSubmitting(false);
    }
  };
  return { form, onSubmit, isSubmitting };
};

export default useResetForm;