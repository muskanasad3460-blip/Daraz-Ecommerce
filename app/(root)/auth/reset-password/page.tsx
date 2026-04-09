// "use client";

// import React, { useState } from "react";
// import Image from "next/image";
// import axios from "axios";

// import Logo from "@/public/assests/images/logo-black.png";

// import { Card, CardContent } from "@/components/ui/card";
// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/form";
// import { Input } from "@/components/ui/input";
// import { useForm } from "react-hook-form";
// import { z } from "zod";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { zSchema } from "@/lib/zodSchema";
// import ButtonLoading from "@/components/Application/ButtonLoading";
// import { FaRegEyeSlash } from "react-icons/fa";
// import { FaRegEye } from "react-icons/fa6";
// import Link from "next/link";
// import {
//   WEBSITE_LOGIN,
//   WEBSITE_REGISTER,
//   WEBSITE_RESETPASSWORD,
// } from "@/routes/WebsiteRoute";
// import showToast from "@/lib/showToast";
// import OTPVerification from "@/components/Application/OTPVerification";
// import { useDispatch } from "react-redux";
// import { login } from "@/store/reducer/authReducer";

// export default function ResetPassword() {
//   const [emailVerificationLoading, setEmailVerificationLoading] =
//     useState(false);
//   const [otpVerificationLoading, setIsOtpVerificationLoading] = useState(false);
//     const [otpEmail, setOtpEmail] = useState<string | null>(null);

//   useState(false);
//   const formSchema = zSchema.pick({
//     email: true,
//   });

//   const form = useForm({
//     resolver: zodResolver(formSchema),
//     defaultValues: {
//       email: "",
//     },
//   });

//   const handleEmailVerification = async (values) => {};

//     const handleOtpVerification = async (values: {
//       otp: string;
//       email: string;
//     }) => {
//       try {
//         setIsOtpVerificationLoading(true);

//         const { data: otpResponse } = await axios.post(
//           "/api/auth/verify-otp",
//           values
//         );

//         if (!otpResponse.success) {
//           throw new Error(otpResponse.message);
//         }

//         setOtpEmail(null);
//         showToast("success", otpResponse.message);
//         dispatch(login(otpResponse.data));
//       } catch (error: any) {
//         showToast("error", error.message);
//       } finally {
//         setIsOtpVerificationLoading(false);
//       }
//     };
//   return (
//     <div>
//       {" "}
//       <Card className="max-w-md mx-auto mt-10 p-6">
//         <CardContent>
//           <div className="flex justify-center mb-4">
//             <Image src={Logo} width={150} height={150} alt="logo" />
//           </div>

//           {!otpEmail ? (
//             <>
//               <div className="text-center mb-6">
//                 <h1 className="text-3xl font-bold">Log In to Account</h1>
//                 <p className="text-gray-500">
//                   Login into your account by filling out the form below
//                 </p>
//               </div>

//               <Form {...form}>
//                 <form onSubmit={form.handleSubmit(handleEmailVerification)}>
//                   <div className="mb-4">
//                     <FormField
//                       control={form.control}
//                       name="email"
//                       render={({ field }) => (
//                         <FormItem>
//                           <FormLabel>Email</FormLabel>
//                           <FormControl>
//                             <Input
//                               type="email"
//                               placeholder="example@gmail.com"
//                               {...field}
//                             />
//                           </FormControl>
//                           <FormMessage name="email" /> {/* ✅ FIX */}
//                         </FormItem>
//                       )}
//                     />
//                   </div>

//                   <div className="mb-3">
//                     <ButtonLoading
//                       loading={emailVerificationLoading}
//                       type="send otp"
//                       text="Login"
//                       className="w-full bg-purple-500 cursor-pointer" // ✅ FIX
//                     />
//                   </div>

//                   <div className="text-center">
//                     <div className="flex justify-center items-center gap-1">
//                       <Link
//                         href={WEBSITE_LOGIN}
//                         className="text-purple-500 underline"
//                       >
//                         Back to Login!
//                       </Link>
//                     </div>
//                   </div>
//                 </form>
//               </Form>
//             </>
//           ) : (
//             <OTPVerification
//               email={otpEmail}
//               onSubmit={handleOtpVerification}
//               loading={otpVerificationLoading}
//             />
//           )}
//         </CardContent>
//       </Card>
//     </div>
//   );
// }

"use client";

import React, { useState } from "react";
import Image from "next/image";
import axios from "axios";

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
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { zSchema } from "@/lib/zodSchema";
import ButtonLoading from "@/components/Application/ButtonLoading";
import Link from "next/link";
import { WEBSITE_LOGIN } from "@/routes/WebsiteRoute";
import showToast from "@/lib/showToast";
import OTPVerification from "@/components/Application/OTPVerification";
import { useDispatch } from "react-redux";
import { login } from "@/store/reducer/authReducer";
import UpdatePassword from "@/components/Application/UpdatePassword";

export default function ResetPassword() {
  const dispatch = useDispatch(); // ✅ FIX

  const [emailVerificationLoading, setEmailVerificationLoading] =
    useState(false);
  const [otpVerificationLoading, setIsOtpVerificationLoading] = useState(false);
  const [otpEmail, setOtpEmail] = useState<string | null>(null);
  const [isOtpVerified, setIsOtpVerified] = useState(false);

  const formSchema = zSchema.pick({
    email: true,
  });

  type FormValues = z.infer<typeof formSchema>;

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  // ✅ FIX: implement function
  const handleEmailVerification = async (values: FormValues) => {
    try {
      setEmailVerificationLoading(true);

      const { data: sendotpResponse } = await axios.post(
        "/api/auth/reset-password/send-otp",
        values
      );

      if (!sendotpResponse.success) {
        throw new Error(sendotpResponse.message);
      }

      setOtpEmail(values.email);
      showToast("success", sendotpResponse.message);
    } catch (error: any) {
      showToast("error", error.message);
    } finally {
      setEmailVerificationLoading(false);
    }
  };

  const handleOtpVerification = async (values: {
    otp: string;
    email: string;
  }) => {
    try {
      setIsOtpVerificationLoading(true);

      const { data: otpResponse } = await axios.post(
        "/api/auth/reset-password/verify-otp",
        values
      );

      if (!otpResponse.success) {
        throw new Error(otpResponse.message);
      }

      showToast("success", otpResponse.message);
      setIsOtpVerified(true);
    } catch (error: any) {
      showToast("error", error.message);
    } finally {
      setIsOtpVerificationLoading(false);
    }
  };

  return (
    <Card className="max-w-md mx-auto mt-10 p-6">
      <CardContent>
        <div className="flex justify-center mb-4">
          <Image src={Logo} width={150} height={150} alt="logo" />
        </div>

        {!otpEmail ? (
          <>
            <div className="text-center mb-6">
              <h1 className="text-3xl font-bold">Reset Password</h1>
              <p className="text-gray-500">Enter your email to receive OTP</p>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(handleEmailVerification)}>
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

                <div className="mb-3">
                  <ButtonLoading
                    loading={emailVerificationLoading}
                    type="submit" // ✅ FIX
                    text="Send OTP"
                    className="w-full bg-purple-500 cursor-pointer"
                  />
                </div>

                <div className="text-center">
                  <Link
                    href={WEBSITE_LOGIN}
                    className="text-purple-500 underline"
                  >
                    Back to Login!
                  </Link>
                </div>
              </form>
            </Form>
          </>
        ) : (
          <>
            {!isOtpVerified ? (
              <OTPVerification
                email={otpEmail}
                onSubmit={handleOtpVerification}
                loading={otpVerificationLoading}
              />
            ) : (
              <UpdatePassword email={otpEmail} />
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
