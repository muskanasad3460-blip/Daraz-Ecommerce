import BreadCrumb from "@/components/Application/Admin/BreadCrumb";
import { ADMIN_CATEGORY_SHOW, ADMIN_DASHBOARD } from "@/routes/AdminPanelRoute";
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
import { zSchema } from "@/lib/zodSchema";
import z, { slugify } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import ButtonLoading from "@/components/Application/ButtonLoading";
import { useEffect, useState } from "react";
import showToast from "@/lib/showToast";
import axios from "axios";
const breadcrumbData = [
  { href: ADMIN_DASHBOARD, label: "Home" },
  { href: ADMIN_CATEGORY_SHOW, label: "Category" },
  { href: "", label: "Add Category" },
];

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

const formSchema = zSchema.pick({
  name: true,
  slug: true,
});

type FormValues = z.infer<typeof formSchema>;

const form = useForm<FormValues>({
  resolver: zodResolver(formSchema),
  defaultValues: {
    name: "",
    slug: "",
  },
});
useEffect(() => {
  const name = form.getValues("name");
  if (name) {
    form.setValue("slug", slugify(name).toLowerCase());
  }
}, [form.watch("name")]);
const onSubmit = async () => {
  setLoading(true);
  try {
    const { data: response } = await axios.post("/api/category/create", values);

    if (!response.success) {
      throw new Error(response.message);
    }
    form.reset();
    showToast("success", response.message);
  } catch (error: any) {
    showToast("error", error.message);
  } finally {
    setLoading(false);
  }
};

const [loading, setLoading] = useState(false);

export default function AddCategory() {
  const [loading, setLoading] = useState(false);

  return (
    <div>
      <BreadCrumb breadcrumbData={breadcrumbData} />
      <Card className="py-0 rounded shadow-sm">
        <CardHeader className="flex justify-between items-center">
          <h4 className="text-xl font-semibold">Add Category</h4>
        </CardHeader>

        <CardContent className="pb-5">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              {/* Alt */}
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Enter your name" />
                    </FormControl>
                    <FormMessage name="name" />
                  </FormItem>
                )}
              />

              {/* Title */}
              <FormField
                control={form.control}
                name="slug"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Title</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Enter slug" />
                    </FormControl>
                    <FormMessage name="slug" />
                  </FormItem>
                )}
              />

              {/* Submit */}
              <ButtonLoading
                loading={loading}
                type="submit"
                text="Add Category"
                className="mt-4 bg-purple-500"
              />
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
