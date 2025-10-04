"use client";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import useOtpForm from "@/app/hooks/useOtpForm";
import { useState, useEffect } from "react";
import { CheckCircle, RotateCw, ChevronLeft } from "lucide-react";
import { authValidation } from "@/utils/authValidation";
import Link from "next/link";

interface OtpFormProps {
  email: string;
  onSuccess: () => void;
  setShowVerificationSuccess: (value: boolean) => void;
  onBack: () => void;
}

const OtpForm = ({
  email,
  onSuccess,
  setShowVerificationSuccess,
  onBack,
}: OtpFormProps) => {
  const { form, onSubmit, isSubmitting } = useOtpForm();
  const [verificationSuccess, setVerificationSuccess] = useState(false);
  const [resendSuccess, setResendSuccess] = useState(false);
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleSubmit = async (data: { otp: string }) => {
    const success = await onSubmit(data);
    if (success) {
      setVerificationSuccess(true);
      setShowVerificationSuccess(true);
      setTimeout(() => {
        onSuccess();
        setShowVerificationSuccess(false);
      }, 1500);
    }
  };

  const handleResendOtp = () => {
    setCountdown(60);
    setResendSuccess(true);
    form.reset();
  };

  return (
    <>
      <div className="bg-white p-8 rounded-[18px] shadow-2xl flex flex-col gap-7">
        <div className="flex flex-col gap-5 text-center">
          <div className="flex items-center justify-between relative">
            <Button
              onClick={onBack}
              className="text-black hover:text-[#1a1f2f] transition-colors absolute -left-5"
            >
              <ChevronLeft size={30} strokeWidth={2} />
            </Button>
            <h1 className="md:text-base text-[14px] font-normal text-[#000000] flex-1 text-center">
              OTP Code Verification
            </h1>
          </div>
        </div>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-8"
          >
            <div className="md:text-base text-[13px] font-normal text-[#7B7B7B]">
              A verification code has been sent to your email. <br />
              <span className="text-black font-medium">{email}</span>
            </div>
            {resendSuccess && (
              <div className="bg-green-100 text-green-700 p-3 rounded-lg flex items-center gap-2 text-base font-normal">
                <CheckCircle className="h-3.5 w-3.5" />
                New OTP code has been sent to your email
              </div>
            )}

            <FormField
              control={form.control}
              name="otp"
              rules={authValidation.otp}
              render={({ field, fieldState }) => (
                <FormItem>
                  <FormControl>
                    <Input
                      {...field}
                      id="otp"
                      type="text"
                      placeholder="Enter 6-digit OTP"
                      maxLength={6}
                      className="text-center tracking-widest h-15 text-[14px] md:text-base"
                      error={fieldState.error?.message}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <Button
              type="submit"
              className="w-full bg-[#E9A852] hover:bg-[#ffb450] font-normal text-white py-7 text-[14px] md:text-base"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Verifying..." : "Verify"}
            </Button>
            <div className=" text-[#7B7B7B] font-medium -mt-5">
              {countdown > 0 ? (
                <div className="flex items-center justify-center gap-1">
                  <RotateCw className="h-4 w-4 animate-spin" />
                  <span>
                    Request new code in {Math.floor(countdown / 60)}:
                    {String(countdown % 60).padStart(2, "0")}
                  </span>
                </div>
              ) : (
                <div className="text-xs font-normal mt-1">
                  Didn't receive the code?{"  "}
                  <button
                    type="button"
                    className="text-black hover:text-[#E9A852] font-medium underline cursor-pointer text-[14px] md:text-base"
                    onClick={handleResendOtp}
                  >
                    Click 'Resend'.
                  </button>
                </div>
              )}
            </div>
          </form>
        </Form>
      </div>
    </>
  );
};

export default OtpForm;
