"use client";
import useApplicationForm from "@/app/hooks/useApplicationForm";
import { applicationValidation } from "@/utils/applicationValidation";
import { Button } from "@/components/ui/button";
import Dropdown from "@/components/ui/dropdown";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  AppWindow,
  Calendar1,
  ChevronLeft,
  NotebookPen,
  Text,
} from "lucide-react";
import React from "react";
import { Controller } from "react-hook-form";

const ApplicationForm = ({ onBack }: { onBack: () => void }) => {
  const { form, onSubmit } = useApplicationForm();
  return (
    <div className="w-full">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-4 w-full m-o">
            <div className="flex flex-col gap-4 bg-white py-4 px-6 rounded-xl">
              <div className="flex">
                
                <div className="flex-1 flex  items-center justify-between cursor-pointer">
                  <div className="flex gap-1 items-center" onClick={onBack}>
                    <ChevronLeft size={36} strokeWidth={2}/>
                    <h3 className="md:text-[18px] text-[14px] font-medium">BACK</h3>
                  </div>
                  <h3 className="md:text-[18px] text-[14px] font-medium">NEW APPLICATION</h3>
                </div>

                <div className="md:flex-1 md:block hidden"></div>
              </div>
            </div>

            <div className="flex flex-col gap-4 bg-white p-6 rounded-xl">
              <h3 className="md:text-[16px] text-[14px] font-medium">APPLICATION REQUEST</h3>
              <div className="flex flex-col md:flex-row md:justify-between gap-3">
                <Controller
                  control={form.control}
                  name="applicationType"
                  rules={applicationValidation.applicationType}
                  render={({ field, fieldState }) => (
                    <FormItem>
                      <FormControl>
                        <Dropdown
                          value={field.value}
                          onChange={field.onChange}
                          error={fieldState.error?.message}
                          icon={AppWindow}
                          options={[
                            {
                              value: "Leave Application",
                              label: "Leave Application",
                            },
                            {
                              value: "Salary Application",
                              label: "Salary Application",
                            },
                            { value: "Complaint", label: "Complaint" },
                            {
                              value: "Request for Resources",
                              label: "Request for Resources",
                            },
                            {
                              value: "Attendance Application",
                              label: "Attendance Application",
                            },
                          ]}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="applicationSubject"
                  rules={applicationValidation.applicationSubject}
                  render={({ field, fieldState }) => (
                    <FormItem>
                      <FormControl>
                        <Input
                          id="subject"
                          type="text"
                          placeholder="Subject"
                          icon={NotebookPen}
                          className="h-14 md:w-[24vw] w-full "
                          error={fieldState.error?.message}
                          {...field}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="date"
                  rules={applicationValidation.date}
                  render={({ field, fieldState }) => {
                    const inputRef = React.useRef<HTMLInputElement>(null);
                    const handleClick = () => {
                      if (inputRef.current) {
                        inputRef.current.showPicker();
                      }
                    };
                    return (
                      <FormItem>
                        <FormControl>
                          <div onClick={handleClick} className="cursor-pointer">
                            <Input
                              {...field}
                              id="date"
                              type="date"
                              icon={Calendar1}
                              className={`h-14 md:w-[24vw] w-full [&::-webkit-calendar-picker-indicator]:hidden cursor-pointer ${
                                fieldState.error ? "border-red-500" : ""
                              }`}
                              ref={(e) => {
                                field.ref(e);
                                inputRef.current = e;
                              }}
                              defaultValue={
                                new Date().toISOString().split("T")[0]
                              }
                            />
                          </div>
                        </FormControl>
                        {fieldState.error && (
                          <span className="text-red-500 text-sm">
                            {fieldState.error.message}
                          </span>
                        )}
                      </FormItem>
                    );
                  }}
                />
              </div>
              <div className="flex flex-col gap-6">
                <FormField
                  control={form.control}
                  name="description"
                  rules={applicationValidation.description}
                  render={({ field, fieldState }) => (
                    <FormItem>
                      <FormControl>
                        <Input
                          id="description"
                          type="text"
                          placeholder="Description"
                          icon={Text}
                          error={fieldState.error?.message}
                          {...field}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  className="md:w-92 w-full bg-[#FF9C00]  text-white font-normal hover:bg-[#ff9437] py-8 md:text-xl text-lg"
                >
                  Submit
                </Button>
              </div>
            </div>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default ApplicationForm;
