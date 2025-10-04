"use client";

import * as React from "react";
import { Button } from "./button";
import { Input, type InputProps } from "./input";
import { cn } from "@/lib/utils";
import { Eye, EyeClosed, LockKeyhole } from "lucide-react";

interface PasswordInputProps extends InputProps {
  error?: string;
}

const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ className, icon = LockKeyhole, disabled, error, ...props }, ref) => {
    const [showPassword, setShowPassword] = React.useState(false);

    return (
      <div className="relative">
        <Input
          type={showPassword ? "text" : "password"}
          className={cn("pr-10", className)}
          icon={icon}
          disabled={disabled}
          ref={ref}
          error={error}
          {...props}
        />
        {!error && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent cursor-pointer"
            onClick={() => setShowPassword(!showPassword)}
            disabled={disabled}
          >
            {showPassword ? (
              <Eye
                className="mr-2 text-[#000000]"
                aria-hidden="true"
                size={24}
                strokeWidth={1}
              />
            ) : (
              <EyeClosed
                className="mr-2 text-[#000000]"
                aria-hidden="true"
                size={24}
                strokeWidth={1}
              />
            )}
            <span className="sr-only">
              {showPassword ? "Hide password" : "Show password"}
            </span>
          </Button>
        )}
      </div>
    );
  }
);
PasswordInput.displayName = "PasswordInput";

export { PasswordInput };
