"use client";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import useForgotForm from "@/app/hooks/useForgotForm";
import { authValidation } from "@/utils/authValidation";
import { Mail, X } from "lucide-react";

interface ForgotFormProps {
  onSuccess: (email: string) => void;
  onClose?: () => void;
}

const ForgotForm = ({ onSuccess, onClose }: ForgotFormProps) => {
  const { form, onSubmit, isSubmitting } = useForgotForm();

  const handleSubmit = async (data: { email: string }) => {
    await onSubmit(data);
    onSuccess(data.email);
  };
  return (
    <>
      <div className="bg-white rounded-[18px] p-8 shadow-2xl flex flex-col gap-10">
       
        <div className="flex flex-col gap-6 text-center">
          <div className="flex items-center justify-between relative">
            <h1 className="md:text-base text-[12px] text-[#000000] flex-1 text-center">
              OTP Verification
            </h1>
            <Button
              onClick={onClose}
              className="text-black hover:text-[#7B7B7B] transition-colors absolute -right-4 cursor-pointer"
            >
              <X size={30} strokeWidth={1}/>
            </Button>
          </div>
          <p className="text-[#7B7B7B] md:text-base text-[12px]">
            Enter your email to receive a verification code.
          </p>
        </div>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="flex flex-col gap-8"
          >
            <FormField
              control={form.control}
              name="email"
              rules={authValidation.email}
              render={({ field, fieldState }) => (
                <FormItem>
                  <FormControl>
                    <Input
                      {...field}
                      className="text-[14px] md:text-base"
                      id="email"
                      type="email"
                      placeholder="E-Mail"
                      icon={Mail}
                      error={fieldState.error?.message}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <Button
              type="submit"
              className="w-full bg-[#E9A852] hover:bg-[#ffb450] font-normal text-white py-7 md:text-base text-[14px]"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending..." : "Send OTP"}
            </Button>
          </form>
        </Form>
      </div>
    </>
  );
};

export default ForgotForm;
