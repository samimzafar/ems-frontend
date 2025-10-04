"use client";
import TimeCard from "@/components/ClockInComponents/TimeCard";
import ClockIn from "@/components/ClockInComponents/ClockIn";
import React, { useState } from "react";
import ClockOut from "@/components/ClockInComponents/ClockOut";

const ClockInPage = () => {
  const [step, setStep] = useState<"start" | "in-progress" | "summary">(
    "start"
  );

  return (
    <>
      {step === "start" ? (
        <ClockIn onStart={() => setStep("in-progress")} />
      ) : step === "in-progress" ? (
        <TimeCard onStop={() => setStep("summary")} />
      ) : (
        <ClockOut onStart={() => setStep("in-progress")} />
      )}
    </>
  );
};

export default ClockInPage;
