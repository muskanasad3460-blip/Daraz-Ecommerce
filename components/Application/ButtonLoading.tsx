"use client";

import React from "react";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// ✅ Define props type
type ButtonLoadingProps = {
  type?: "button" | "submit" | "reset";
  text: string;
  loading?: boolean;
  onClick?: () => void;
  className?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const ButtonLoading = ({
  type = "button",
  text,
  loading = false,
  onClick,
  className,
  ...props
}: ButtonLoadingProps) => {
  return (
    <Button
      type={type}
      disabled={loading}
      onClick={onClick}
      className={cn(className)}
      {...props}
    >
      {loading && <Loader2 className="animate-spin mr-2" />}
      {text}
    </Button>
  );
};

export default ButtonLoading;
