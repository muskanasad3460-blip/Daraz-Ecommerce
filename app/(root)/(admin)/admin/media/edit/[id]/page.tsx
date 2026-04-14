// import BreadCrumb from "@/components/Application/Admin/BreadCrumb";
// import ButtonLoading from "@/components/Application/ButtonLoading";
// import { Card, CardContent, CardHeader } from "@/components/ui/card";
// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/form";
// import { Input } from "@/components/ui/input";
// import useFetch from "@/hooks/useFetch";
// import showToast from "@/lib/showToast";
// import { zSchema } from "@/lib/zodSchema";
// import { zodResolver } from "@hookform/resolvers/zod";
// import axios from "axios";
// import Image from "next/image";
// import React, { use, useEffect, useState } from "react";
// import { useForm } from "react-hook-form";
// import z from "zod";

// const breadcrumbData = [
//   {
//     href: "ADMIN_DASHBOARD",
//     label: "Home",
//   },
//   {
//     href: "ADMIN_MEDIA_SHOW",
//     label: "Media",
//   },
//   {
//     href: "",
//     label: "Edit Media",
//   },
// ];

// export default function EditMedia({ params }) {
//   const [loading, setLoading] = useState(false);
//   const formSchema = zSchema.pick({
//     _id: true,
//     alt: true,
//     title: true,
//   });

//   type FormValues = z.infer<typeof formSchema>;

//   const form = useForm<FormValues>({
//     resolver: zodResolver(formSchema),
//     defaultValues: {
//       _id: "",
//       alt: "",
//       title: "",
//     },
//   });

//   useEffect(() => {
//     if (mediaData && mediaData.success) {
//       const data = mediaData.data;
//       form.reset({
//         _id: data._id,
//         alt: data.alt,
//         title: data.title,
//       });
//     }
//   }, [mediaData]);

//   const onSubmit = async (values: FormValues) => {
//     try {
//       setLoading(true);
//       const { data: response } = await axios.post("/api/media/update", values);
//       if (!response.success) {
//         throw new Error(response.message);
//       }
//       showToast("success", response.message);
//     } catch (error: any) {
//       showToast("error", error.message);
//     } finally {
//       setLoading(false);
//     }
//   };
//   const { id } = use(params);
//   const { data: mediaData } = useFetch(`/api/media/get/${id}`);
//   console.log(mediaData);
//   return (
//     <div>
//       <BreadCrumb breadcrumbData={breadcrumbData} />
//       <Card className="py-0 rounded shadow-sm">
//         <CardHeader className="flex justify-between items-center">
//           <h4 className="text-xl font-semibold">Edit Media</h4>
//         </CardHeader>

//         <CardContent className="pb-5">
//           <Form {...form}>
//             <form onSubmit={form.handleSubmit(onSubmit)}>
//               <div>
//                 <Image
//                   src={mediaData?.data?.secure_url || imgPlaceholder}
//                   width={150}
//                   height={150}
//                   alt={mediaData?.atl || "Image"}
//                 />
//               </div>
//               {/* Email */}
//               <FormField
//                 control={form.control}
//                 name="alt"
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>Alt</FormLabel>
//                     <FormControl>
//                       <Input {...field} type="text" placeholder="Enter Alt" />
//                     </FormControl>
//                     <FormMessage name="alt" />
//                   </FormItem>
//                 )}
//               />
//               <FormField
//                 control={form.control}
//                 name="alt"
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>Title</FormLabel>
//                     <FormControl>
//                       <Input
//                         {...field}
//                         type="text"
//                         placeholder="Enter your titlet"
//                       />
//                     </FormControl>
//                     <FormMessage name="title" />
//                   </FormItem>
//                 )}
//               />

//               <ButtonLoading
//                 loading={loading}
//                 type="submit"
//                 text="Update"
//                 className="mt-4 bg-purple-500"
//               />
//             </form>
//           </Form>
//         </CardContent>
//       </Card>
//     </div>
//   );
// }

"use client";

import BreadCrumb from "@/components/Application/Admin/BreadCrumb";
import ButtonLoading from "@/components/Application/ButtonLoading";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import useFetch from "@/hooks/useFetch";
import showToast from "@/lib/showToast";
import { zSchema } from "@/lib/zodSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import imgPlaceholder from "@/public/assests/images/img-placeholder.webp";

// ✅ Breadcrumb
const breadcrumbData = [
  { href: "ADMIN_DASHBOARD", label: "Home" },
  { href: "ADMIN_MEDIA_SHOW", label: "Media" },
  { href: "", label: "Edit Media" },
];

// ✅ Placeholder

// ✅ Types
type Media = {
  _id: string;
  alt: string;
  title: string;
  secure_url: string;
};

type MediaResponse = {
  success: boolean;
  data: Media;
};

export default function EditMedia({ params }: { params: { id: string } }) {
  const [loading, setLoading] = useState(false);

  const formSchema = zSchema.pick({
    _id: true,
    alt: true,
    title: true,
  });

  type FormValues = z.infer<typeof formSchema>;

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      _id: "",
      alt: "",
      title: "",
    },
  });

  const id = params.id;

  // ❗ FIX: cast the response manually
  const { data } = useFetch(`/api/media/get/${id}`);
  const mediaData = data as MediaResponse | null;

  // ✅ Set values
  useEffect(() => {
    if (mediaData?.success) {
      form.reset({
        _id: mediaData.data._id,
        alt: mediaData.data.alt,
        title: mediaData.data.title,
      });
    }
  }, [mediaData, form]);

  // ✅ Submit
  const onSubmit = async (values: FormValues) => {
    try {
      setLoading(true);

      const { data: response } = await axios.post("/api/media/update", values);

      if (!response.success) {
        throw new Error(response.message);
      }

      showToast("success", response.message);
    } catch (error: any) {
      showToast("error", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <BreadCrumb breadcrumbData={breadcrumbData} />

      <Card className="py-0 rounded shadow-sm">
        <CardHeader className="flex justify-between items-center">
          <h4 className="text-xl font-semibold">Edit Media</h4>
        </CardHeader>

        <CardContent className="pb-5">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              {/* Image */}
              <div className="mb-4">
                <Image
                  src={mediaData?.data?.secure_url || imgPlaceholder}
                  width={150}
                  height={150}
                  alt={mediaData?.data?.alt || "Image"}
                />
              </div>

              {/* Alt */}
              <FormField
                control={form.control}
                name="alt"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Alt</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Enter Alt" />
                    </FormControl>
                    <FormMessage name="alt" />
                  </FormItem>
                )}
              />

              {/* Title */}
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Title</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Enter Title" />
                    </FormControl>
                    <FormMessage name="title" />
                  </FormItem>
                )}
              />

              {/* Submit */}
              <ButtonLoading
                loading={loading}
                type="submit"
                text="Update"
                className="mt-4 bg-purple-500"
              />
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
