import React, { use, useEffect, useState } from "react";
import axios from "axios";
import { Card } from "@/components/ui/card";

export default function EmailVerfication({ params }) {
  const { token } = use(params);
  const [isVerified, setIsVerified] = useState(false);
  useEffect(() => {
    const verify = async () => {
      const { data: verificationResponse } = await axios.post(
        "/api/auth/verify-email",
        { token }
      );
      if (verificationResponse.success) {
        setIsVerified(true);
      }
    };
    verify();
  }, [token]);

  return <Card className="w-400"></Card>;
}
