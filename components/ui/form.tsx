"use client";

import * as React from "react";
import { Controller, FormProvider, useFormContext } from "react-hook-form";
import * as LabelPrimitive from "@radix-ui/react-label";

// ✅ Wrapper
export const Form = FormProvider;

// ✅ Field
export const FormField = Controller;

// ✅ Item
export const FormItem = ({ children }: { children: React.ReactNode }) => {
  return <div className="space-y-2">{children}</div>;
};

// ✅ Label
export const FormLabel = (props: any) => {
  return <LabelPrimitive.Root className="text-sm font-medium" {...props} />;
};

// ✅ Control
export const FormControl = ({ children }: { children: React.ReactNode }) => {
  return <div>{children}</div>;
};

// ✅ ERROR MESSAGE (IMPORTANT 🔥)
export const FormMessage = ({ name }: { name: string }) => {
  const {
    formState: { errors },
  } = useFormContext();

  const error = errors[name as keyof typeof errors];

  if (!error) return null;

  return <p className="text-sm text-red-500">{(error as any).message}</p>;
};
