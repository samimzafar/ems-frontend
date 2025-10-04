import * as React from "react";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: LucideIcon;
  className?: string;
  error?: string;
  selectOptions?: { value: string; label: string }[];
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, icon: Icon, error, selectOptions, ...props }, ref) => {
    const inputRef = React.useRef<HTMLInputElement>(null);
    React.useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);
    const isDescription = type === "text" && props.id === "description";

    return (
      <div className="relative">
        {Icon && (
          <div
            className={`absolute left-4 ${
              isDescription ? "top-4" : "top-1/2 transform -translate-y-1/2"
            } text-[#5C5C5C]`}
          >
            <Icon size={22} color="#5C5C5C" className="text-muted-foreground" />
          </div>
        )}
        {isDescription ? (
          <div className="relative">
            <textarea
              className={cn(
                "flex p-3 h-40 w-full rounded-[10px] border border-[#E8E8E8] bg-background md:mtext-[22px] text-[16px] text-[#000000] ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
                "placeholder:text-[#5C5C5C] font-roboto",
                "focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0",
                Icon ? "pl-15" : "",
                error ? "border-red-500 pb-8" : "",
                className
              )}
              ref={ref as React.Ref<HTMLTextAreaElement>}
              {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
            />
            {error && (
              <div className="absolute right-5 top-4 text-red-500 text-xs flex items-center">
                {error}
              </div>
            )}
          </div>
        ) : (
          <>
            <input
              type={type}
              className={cn(
                "flex p-3 w-full  rounded-lg border border-[#E8E8E8] bg-background text-base text-[#000000] ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
                "placeholder:text-[#5C5C5C] font-roboto",
                "focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0",
                Icon ? "pl-13" : "",
                error ? "border-red-500" : "",
                className
              )}
              ref={inputRef}
              {...props}
            />
            {error && (
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-red-500 text-xs">
                {error}
              </div>
            )}
          </>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";

export { Input };
