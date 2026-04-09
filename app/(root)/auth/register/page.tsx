"use client";

import React, { useState } from "react";
import Image from "next/image";
import axios from "axios";
import Link from "next/link";

import Logo from "@/public/assests/images/logo-black.png";

import { Card, CardContent } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import ButtonLoading from "@/components/Application/ButtonLoading";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { zSchema } from "@/lib/zodSchema";
import { FaRegEyeSlash } from "react-icons/fa";
import { FaRegEye } from "react-icons/fa6";

import { WEBSITE_LOGIN } from "@/routes/WebsiteRoute";
import showToast from "@/lib/showToast";

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // ✅ Zod Schema
  const formSchema = zSchema
    .pick({
      name: true,
      email: true,
      password: true,
    })
    .extend({
      confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: "Passwords must match",
      path: ["confirmPassword"],
    });

  // ✅ Form Setup
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  // ✅ Submit Handler
  const handleRegisterSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      setLoading(true);

      const { data: registerResponse } = await axios.post(
        "/api/auth/register",
        values
      );

      if (!registerResponse.success) {
        throw new Error(registerResponse.message);
      }
      form.reset();
      showToast("success", registerResponse.message);

      // if (!data.success) {
      //   throw new Error(data.message);
      // }

      // form.reset();
      // alert(data.message);
    } catch (error: any) {
      showToast("error", error.message);
      // const message =
      //   error?.response?.data?.message ||
      //   error.message ||
      //   "Something went wrong";
      // alert(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="max-w-md mx-auto mt-10 p-6">
      <CardContent>
        {/* Logo */}
        <div className="flex justify-center mb-4">
          <Image src={Logo} width={150} height={150} alt="logo" />
        </div>

        {/* Heading */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold">Create Account</h1>
          <p className="text-gray-500">
            Fill the form below to create a new account
          </p>
        </div>

        {/* Form */}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleRegisterSubmit)}>
            {/* Name */}
            <div className="mb-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input
                        type="text"
                        placeholder="Enter your name"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage name="name" />
                  </FormItem>
                )}
              />
            </div>

            {/* Email */}
            <div className="mb-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="example@gmail.com"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage name="email" />
                  </FormItem>
                )}
              />
            </div>

            {/* Password */}
            <div className="mb-4">
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type={showPassword ? "text" : "password"}
                          placeholder="************"
                          className="pr-10"
                          {...field}
                        />
                        <button
                          type="button"
                          className="absolute top-1/2 right-2 -translate-y-1/2"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <FaRegEye /> : <FaRegEyeSlash />}
                        </button>
                      </div>
                    </FormControl>
                    <FormMessage name="password" />
                  </FormItem>
                )}
              />
            </div>

            {/* Confirm Password */}
            <div className="mb-4">
              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Confirm Password</FormLabel>
                    <FormControl>
                      <Input
                        type={showPassword ? "text" : "password"}
                        placeholder="************"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage name="confirmpassword" />
                  </FormItem>
                )}
              />
            </div>

            {/* Submit */}
            <div className="mb-3">
              <ButtonLoading
                loading={loading}
                type="submit"
                text="Create Account"
                className="w-full bg-purple-500"
              />
            </div>

            {/* Login Link */}
            <div className="text-center">
              <p>
                Already have an account?{" "}
                <Link
                  href={WEBSITE_LOGIN}
                  className="text-purple-500 underline"
                >
                  Login
                </Link>
              </p>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
