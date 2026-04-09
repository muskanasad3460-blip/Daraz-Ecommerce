"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Form,
} from "../ui/form";
import ButtonLoading from "./ButtonLoading";
import { z } from "zod";
import { zSchema } from "@/lib/zodSchema";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "../ui/input-otp";
import showToast from "@/lib/showToast";
import axios from "axios";

// ✅ Props Type
type OTPVerificationProps = {
  email: string;
  onSubmit: (values: { otp: string; email: string }) => void;
  loading: boolean;
};

export default function OTPVerification({
  email,
  onSubmit,
  loading,
}: OTPVerificationProps) {
  const [isResendingOTP, setIsResendingOtp] = useState(false);
  // ✅ Schema
  const formSchema = zSchema.pick({
    otp: true,
    email: true,
  });

  // ✅ Form Type from Zod
  type FormValues = z.infer<typeof formSchema>;

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      otp: "",
      email: email,
    },
  });

  const handleOtpVerification = async (values: FormValues) => {
    onSubmit(values);
  };

  const resendOTP = async () => {
    try {
      setIsResendingOtp(true);
      const { data: resendOtpResponse } = await axios.post(
        "/api/auth/resend-otp",
        { email }
      );
      if (!resendOtpResponse.success) {
        throw new Error(resendOtpResponse.message);
      }
      showToast("success", resendOtpResponse.message);
    } catch (error: any) {
      showToast("error", error.message);
    } finally {
      setIsResendingOtp(false);
    }
  };

  return (
    <div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleOtpVerification)}>
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">
              Please complete verification
            </h1>
            <p>Sent OTP to your email</p>
          </div>

          <div className="mb-5 mt-5 flex justify-center">
            <FormField
              control={form.control}
              name="otp"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>One time password (OTP)</FormLabel>
                  <FormControl>
                    <InputOTP maxLength={6} {...field}>
                      <InputOTPGroup>
                        {[0, 1, 2, 3, 4, 5].map((i) => (
                          <InputOTPSlot
                            key={i}
                            index={i}
                            className="text-xl size-10"
                          />
                        ))}
                      </InputOTPGroup>
                    </InputOTP>
                  </FormControl>

                  {/* ✅ Correct usage */}
                  <FormMessage name="email" />
                </FormItem>
              )}
            />
          </div>

          <div className="mb-3">
            <ButtonLoading
              loading={loading}
              type="submit"
              text="Login"
              className="w-full bg-purple-500 cursor-pointer"
            />

            <div className="text-center mt-5">
              {isResendingOTP ? (
                <button
                  type="button"
                  onClick={resendOTP}
                  className="text-blue-500 cursor-pointer hover:underline"
                >
                  OTP Resend
                </button>
              ) : (
                <span className="text-md">Resending.....</span>
              )}
            </div>
          </div>
        </form>
      </Form>
    </div>
  );
}
