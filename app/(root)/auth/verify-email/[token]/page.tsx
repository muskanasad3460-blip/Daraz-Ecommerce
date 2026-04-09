"use client";

import React, { use, useEffect, useState } from "react";
import axios from "axios";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { WEBSITE_HOME } from "@/routes/WebsiteRoute";
import { Button } from "@/components/ui/button";
import Link from "next/link";

import verifiedImg from "@/public/assests/images/verified.gif";
import verificationFailedImg from "@/public/assests/images/verification-failed.gif";

type Props = {
  params: Promise<{
    token: string;
  }>;
};

export default function EmailVerification({ params }: Props) {
  // ✅ unwrap params using use()
  const { token } = use(params);

  const [isVerified, setIsVerified] = useState<boolean | null>(null);

  useEffect(() => {
    const verify = async () => {
      try {
        const { data } = await axios.post("/api/auth/verify-email", {
          token,
        });

        setIsVerified(data.success);
      } catch {
        setIsVerified(false);
      }
    };

    if (token) verify();
  }, [token]);

  return (
    <Card className="w-[400px]">
      <CardContent>
        {isVerified === null ? (
          <p className="text-center py-10">Verifying...</p>
        ) : isVerified ? (
          <div>
            <div className="flex justify-center items-center">
              <Image
                src={verifiedImg}
                alt="Success"
                className="h-[100px] w-auto"
              />
            </div>

            <div className="text-center">
              <h1 className="text-2xl font-bold my-5 text-green-500">
                Email Verification Successful!
              </h1>

              <Button asChild>
                <Link href={WEBSITE_HOME}>Continue Shopping</Link>
              </Button>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex justify-center items-center">
              <Image
                src={verificationFailedImg}
                alt="Failed"
                className="h-[100px] w-auto"
              />
            </div>

            <div className="text-center">
              <h1 className="text-2xl font-bold my-5 text-red-500">
                Email Verification Failed!
              </h1>

              <Button asChild>
                <Link href={WEBSITE_HOME}>Go Back</Link>
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
