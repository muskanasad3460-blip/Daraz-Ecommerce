"use client";

import React, { useState } from "react";
import Image from "next/image";
import axios from "axios";

import Logo from "@/public/assests/images/logo-black.png";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { zSchema } from "@/lib/zodSchema";
import ButtonLoading from "@/components/Application/ButtonLoading";
import { FaRegEyeSlash } from "react-icons/fa";
import { FaRegEye } from "react-icons/fa6";
import Link from "next/link";
import { WEBSITE_REGISTER } from "@/routes/WebsiteRoute";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [isTypePassword, setIsTypePassword] = useState(true);
  const formSchema = zSchema
    .pick({
      email: true,
    })
    .extend({
      password: z.string().min(3, "Password field is required"),
    });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const handleLoginSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      setLoading(true);

      const { data } = await axios.post("/api/auth/login", values);

      if (!data.success) {
        throw new Error(data.message);
      }

      alert("Login successful ✅");
    } catch (error: any) {
      alert(error?.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="max-w-md mx-auto mt-10 p-6">
      <CardContent>
        <div className="flex justify-center mb-4">
          <Image src={Logo} width={150} height={150} alt="logo" />
        </div>

        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold">Log In to Account</h1>
          <p className="text-gray-500">
            Login into your account by filling out the form below
          </p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleLoginSubmit)}>
            <div className="mb-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }: { field: any }) => (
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

            <div className="mb-4">
              <FormField
                control={form.control}
                name="password"
                render={({ field }: { field: any }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type={isTypePassword ? "password" : "text"}
                          placeholder="************"
                          className="pr-6"
                          {...field}
                        />
                        <button
                          className="absolute top-1/2 right-2 cursor-pointer "
                          type="button"
                          onClick={() => setIsTypePassword(!isTypePassword)}
                        >
                          {isTypePassword ? <FaRegEyeSlash /> : <FaRegEye />}
                        </button>
                      </div>
                    </FormControl>
                    <FormMessage name="password" />
                  </FormItem>
                )}
              />
            </div>
            <div className="mb-3">
              <ButtonLoading
                loading={loading}
                type="submit"
                text="login"
                className="w-full bg-purple-500 pointer-cursor"
              />
            </div>
            <div className="text-center">
              <div className="flex justify-center items-center gap-1">
                <p>Dont have account?</p>
                <Link
                  href={WEBSITE_REGISTER}
                  className="text-purple-500 underline"
                >
                  Create account!
                </Link>
              </div>
              <div className="mt-3">
                <Link href="" className="text-purple-500 underline ">
                  Forgot Password?
                </Link>
              </div>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
