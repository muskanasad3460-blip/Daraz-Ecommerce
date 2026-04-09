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
//   USER_DASHBOARD,
//   WEBSITE_REGISTER,
//   WEBSITE_RESETPASSWORD,
// } from "@/routes/WebsiteRoute";
// import showToast from "@/lib/showToast";
// import OTPVerification from "@/components/Application/OTPVerification";
// import { useDispatch } from "react-redux";
// import { login } from "@/store/reducer/authReducer";
// import { useSearchParams, useRouter } from "next/navigation";
// import { ADMIN_DASHBOARD } from "@/routes/AdminPanelRoute";

// export default function LoginPage() {
//   const dispatch = useDispatch();
//   const searchParams = useSearchParams();
//   const router = useRouter();

//   const [loading, setLoading] = useState(false);
//   const [otpVerificationLoading, setIsOtpVerificationLoading] = useState(false);
//   const [isTypePassword, setIsTypePassword] = useState(true);
//   const [otpEmail, setOtpEmail] = useState<string | null>(null);

//   const formSchema = zSchema.pick({ email: true }).extend({
//     password: z.string().min(3, "Password field is required"),
//   });

//   type FormValues = z.infer<typeof formSchema>;

//   const form = useForm<FormValues>({
//     resolver: zodResolver(formSchema),
//     defaultValues: {
//       email: "",
//       password: "",
//     },
//   });

//   const handleLoginSubmit = async (values: FormValues) => {
//     try {
//       setLoading(true);

//       const { data } = await axios.post("/api/auth/login", values);

//       if (!data.success) throw new Error(data.message);

//       setOtpEmail(values.email);
//       form.reset();
//       showToast("success", data.message);
//     } catch (error: unknown) {
//       const message =
//         error instanceof Error ? error.message : "Something went wrong";
//       showToast("error", message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleOtpVerification = async (values: {
//     otp: string;
//     email: string;
//   }) => {
//     try {
//       setIsOtpVerificationLoading(true);

//       const { data } = await axios.post("/api/auth/verify-otp", values);

//       if (!data.success) throw new Error(data.message);

//       setOtpEmail(null);
//       showToast("success", data.message);
//       dispatch(login(data.data));

//       const callback = searchParams.get("callback");

//       if (callback) {
//         router.push(callback);
//       } else {
//         data.data.role === "admin"
//           ? router.push(ADMIN_DASHBOARD)
//           : router.push(USER_DASHBOARD);
//       }
//     } catch (error: unknown) {
//       const message =
//         error instanceof Error ? error.message : "Something went wrong";
//       showToast("error", message);
//     } finally {
//       setIsOtpVerificationLoading(false);
//     }
//   };

//   return (
//     <Card className="max-w-md mx-auto mt-10 p-6">
//       <CardContent>
//         <div className="flex justify-center mb-4">
//           <Image src={Logo} width={150} height={150} alt="logo" />
//         </div>

//         {!otpEmail ? (
//           <>
//             <div className="text-center mb-6">
//               <h1 className="text-3xl font-bold">Log In to Account</h1>
//               <p className="text-gray-500">
//                 Login into your account by filling out the form below
//               </p>
//             </div>

//             <Form {...form}>
//               <form onSubmit={form.handleSubmit(handleLoginSubmit)}>
//                 <div className="mb-4">
//                   <FormField
//                     control={form.control}
//                     name="email"
//                     render={({ field }) => (
//                       <FormItem>
//                         <FormLabel>Email</FormLabel>
//                         <FormControl>
//                           <Input
//                             type="email"
//                             placeholder="example@gmail.com"
//                             {...field}
//                           />
//                         </FormControl>
//                         <FormMessage name="email" />
//                       </FormItem>
//                     )}
//                   />
//                 </div>

//                 <div className="mb-4">
//                   <FormField
//                     control={form.control}
//                     name="password"
//                     render={({ field }) => (
//                       <FormItem>
//                         <FormLabel>Password</FormLabel>
//                         <FormControl>
//                           <div className="relative">
//                             <Input
//                               type={isTypePassword ? "password" : "text"}
//                               placeholder="************"
//                               className="pr-6"
//                               {...field}
//                             />
//                             <button
//                               type="button"
//                               onClick={() => setIsTypePassword(!isTypePassword)}
//                               className="absolute top-1/2 -translate-y-1/2 right-2"
//                             >
//                               {isTypePassword ? (
//                                 <FaRegEyeSlash />
//                               ) : (
//                                 <FaRegEye />
//                               )}
//                             </button>
//                           </div>
//                         </FormControl>
//                         <FormMessage name="password" />
//                       </FormItem>
//                     )}
//                   />
//                 </div>

//                 <ButtonLoading
//                   loading={loading}
//                   type="submit"
//                   text="Login"
//                   className="w-full bg-purple-500"
//                 />

//                 <div className="text-center mt-4">
//                   <p>
//                     Dont have account?{" "}
//                     <Link
//                       href={WEBSITE_REGISTER}
//                       className="text-purple-500 underline"
//                     >
//                       Create account!
//                     </Link>
//                   </p>

//                   <div className="mt-2">
//                     <Link
//                       href={WEBSITE_RESETPASSWORD}
//                       className="text-purple-500 underline"
//                     >
//                       Forgot Password?
//                     </Link>
//                   </div>
//                 </div>
//               </form>
//             </Form>
//           </>
//         ) : (
//           <OTPVerification
//             email={otpEmail}
//             onSubmit={handleOtpVerification}
//             loading={otpVerificationLoading}
//           />
//         )}
//       </CardContent>
//     </Card>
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
import { FaRegEyeSlash, FaRegEye } from "react-icons/fa";
import Link from "next/link";

import {
  USER_DASHBOARD,
  WEBSITE_REGISTER,
  WEBSITE_RESETPASSWORD,
} from "@/routes/WebsiteRoute";

import showToast from "@/lib/showToast";
import OTPVerification from "@/components/Application/OTPVerification";

import { useDispatch } from "react-redux";
import { login } from "@/store/reducer/authReducer";
import { useSearchParams, useRouter } from "next/navigation";
import { ADMIN_DASHBOARD } from "@/routes/AdminPanelRoute";

export default function LoginPage() {
  const dispatch = useDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();

  const [loading, setLoading] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(true);
  const [otpEmail, setOtpEmail] = useState<string | null>(null);

  const formSchema = zSchema.pick({ email: true }).extend({
    password: z.string().min(3, "Password is required"),
  });

  type FormValues = z.infer<typeof formSchema>;

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { email: "", password: "" },
  });

  const handleLogin = async (values: FormValues) => {
    try {
      setLoading(true);

      const { data } = await axios.post("/api/auth/login", values);

      if (!data.success) throw new Error(data.message);

      setOtpEmail(values.email);
      form.reset();
      showToast("success", data.message);
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        showToast("error", error.response?.data?.message || "Login failed");
      } else {
        showToast("error", "Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleOTP = async (values: { otp: string; email: string }) => {
    try {
      setOtpLoading(true);

      const { data } = await axios.post("/api/auth/verify-otp", values);

      if (!data.success) throw new Error(data.message);

      dispatch(login(data.data));
      showToast("success", data.message);

      const callback = searchParams.get("callback");

      if (callback) router.push(callback);
      else {
        data.data.role === "admin"
          ? router.push(ADMIN_DASHBOARD)
          : router.push(USER_DASHBOARD);
      }
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        showToast("error", error.response?.data?.message || "OTP failed");
      } else {
        showToast("error", "Something went wrong");
      }
    } finally {
      setOtpLoading(false);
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
            <h1 className="text-2xl font-bold text-center mb-4">Login</h1>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(handleLogin)}>
                {/* Email */}
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input {...field} type="email" />
                      </FormControl>
                      <FormMessage name="email" />
                    </FormItem>
                  )}
                />

                {/* Password */}
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            {...field}
                            type={showPassword ? "password" : "text"}
                          />
                          <button
                            type="button"
                            className="absolute right-2 top-1/2 -translate-y-1/2"
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
                          </button>
                        </div>
                      </FormControl>
                      <FormMessage name="password" />
                    </FormItem>
                  )}
                />

                <ButtonLoading
                  loading={loading}
                  type="submit"
                  text="Login"
                  className="w-full mt-4 bg-purple-500"
                />
              </form>
            </Form>
          </>
        ) : (
          <OTPVerification
            email={otpEmail}
            onSubmit={handleOTP}
            loading={otpLoading}
          />
        )}
      </CardContent>
    </Card>
  );
}
