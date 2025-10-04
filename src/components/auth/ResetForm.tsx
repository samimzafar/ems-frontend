"use client";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import useResetForm from "@/app/hooks/useResetForm";
import { authValidation } from "@/utils/authValidation";
import { PasswordInput } from "../ui/password-input";
import { useRouter } from "next/navigation";

interface ResetFormProps {
  onComplete: () => void;
}

const ResetForm = ({ onComplete }: ResetFormProps) => {
  const { form, onSubmit, isSubmitting } = useResetForm();
  const router = useRouter();
  const handleSubmit = async (data: {
    password: string;
    confirmPassword: string;
  }) => {
    await onSubmit(data);
    router.push("/employee/dashboard");
    // onComplete();
  };

  return (
    <>
      <div className="bg-white px-10 py-10 rounded-[18px] shadow-2xl flex flex-col gap-12">
        <div className="flex flex-col gap-8 text-center">
          <h1 className="text-[14px] md:text-base text-[#000000] font-normal">Create a new password</h1>
          <p className="text-[#7B7B7B] text-[12px] md:text-base text-start font-normal">
            Enter a strong password you haven’t used <br className="hidden md:block"/> before.
          </p>
        </div>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-4"
          >
            <FormField
              control={form.control}
              name="password"
              rules={authValidation.password}
              render={({ field, fieldState }) => (
                <FormItem>
                  <FormControl>
                    <PasswordInput
                      {...field}
                      className="text-[14px] md:text-base"
                      id="password"
                      placeholder="Password"
                      error={fieldState.error?.message}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="confirmPassword"
              rules={authValidation.password}
              render={({ field, fieldState }) => (
                <FormItem>
                  <FormControl>
                    <PasswordInput
                      {...field}
                      className="text-[14px] md:text-base"
                      id="confirmPassword"
                      placeholder="Confirm Password"
                      error={fieldState.error?.message}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <Button
              type="submit"
              className="w-full bg-[#E9A852]  text-white font-normal hover:bg-[#ffb450] py-7 text-[14px] md:text-base mt-3"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Saving..." : "Save"}
            </Button>
          </form>
        </Form>
      </div>
    </>
  );
};

export default ResetForm;
