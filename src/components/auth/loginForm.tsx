"use client";
import useLoginForm from "@/app/hooks/useLoginForm";
import { authValidation } from "@/utils/authValidation";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "../ui/password-input";
import { LockKeyhole, Mail } from "lucide-react";
interface LoginFormProps {
  onForgotPasswordClick: () => void;
}
const LoginForm: React.FC<LoginFormProps> = ({ onForgotPasswordClick }) => {
  const { form, onSubmit } = useLoginForm();
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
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
                  icon={LockKeyhole}
                  error={fieldState.error?.message}
                />
              </FormControl>
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="rememberMe"
          render={({ field }) => (
            <FormItem>
              <div className="flex justify-between text-xs -mt-4">
                <label className="flex items-center gap-2 text-gray-600 hover:text-gray-800 cursor-pointer pl-1">
                  <Checkbox
                    variant="classic"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                  <span className="font-roboto">Remember me</span>
                </label>
                <Button
                  type="button"
                  onClick={onForgotPasswordClick}
                  className="text-xs hover:text-[#ffb450]  text-[#1a1f2f] font-roboto cursor-pointer p-0"
                >
                  Forgot password?
                </Button>
              </div>
            </FormItem>
          )}
        />
        <Button
          type="submit"
          className="w-full bg-[#E9A852]  text-white font-normal hover:bg-[#ffb450] py-7 md:text-base text-[14px] -mt-2"
        >
          Sign In
        </Button>
      </form>
    </Form>
  );
};

export default LoginForm;
