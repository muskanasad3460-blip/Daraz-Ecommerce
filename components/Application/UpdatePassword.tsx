"use client";

import React, { useState } from "react";
import axios from "axios";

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

import showToast from "@/lib/showToast";
import { useRouter } from "next/navigation";
import { WEBSITE_LOGIN } from "@/routes/WebsiteRoute";

type Props = {
  email: string;
};

export default function UpdatePassword({ email }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const formSchema = zSchema
    .pick({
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

  type FormValues = z.infer<typeof formSchema>;

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: email,
      password: "",
      confirmPassword: "",
    },
  });

  const handlePasswordUpdate = async (values: FormValues) => {
    try {
      setLoading(true);

      const { data } = await axios.post(
        "/api/auth/reset-password/update-password",
        values
      );

      if (!data.success) {
        throw new Error(data.message);
      }

      form.reset();
      showToast("success", data.message);
      router.push(WEBSITE_LOGIN);
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : "Something went wrong";
      showToast("error", message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="max-w-md mx-auto mt-10 p-6">
      <CardContent>
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold">Update Password</h1>
          <p className="text-gray-500">Create new password by filling form</p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handlePasswordUpdate)}>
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
                    <FormMessage name="confirmPassword" />
                  </FormItem>
                )}
              />
            </div>

            <ButtonLoading
              loading={loading}
              type="submit"
              text="Update Password"
              className="w-full bg-purple-500"
            />
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
