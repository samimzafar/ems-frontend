"use client";
import ForgotPasswordModal from "@/app/employee/login/ForgotPasswordModal";
import LoginForm from "@/components/auth/loginForm";
import Image from "next/image";
import React, { useState } from "react";
const LoginPage = () => {
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  return (
    <>
      <div
        className={`h-screen w-screen flex items-center justify-center bg-slate-100 px-5 bg-login ${
          showForgotPassword ? "filter blur-[12px]" : ""
        }`}
      >
        <div className="max-w-md w-[24rem]">
          <div className="bg-white px-8 py-8 rounded-2xl shadow-2xl flex flex-col gap-6">
            <div className="w-full flex flex-col justify-center items-center mb-1.5">
              <Image
                src="/LetsoutsourceBlackLogo.png"
                width={110}
                height={47}
                alt="logo"
              />
            </div>
            <div className="-mt-6 flex flex-col justify-between gap-2.5">
              <h1 className="text-[33px] font-semibold text-black">Sign In</h1>
              <p className="text-[#686868] text-[13px] font-normal leading-5">
                Access your dashboard and stay connected <br /> with Lets
                outsource.
              </p>
            </div>
            <LoginForm
              onForgotPasswordClick={() => setShowForgotPassword(true)}
            />
          </div>
        </div>
      </div>
      {showForgotPassword && (
        <ForgotPasswordModal onClose={() => setShowForgotPassword(false)} />
      )}
    </>
  );
};
export default LoginPage;
