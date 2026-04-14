// import { Button } from "@/components/ui/button";
// import { CldUploadWidget } from "next-cloudinary";
// import { FiPlus } from "react-icons/fi";
// const UploadMedia = () => {
//   const handleOnError = () => {};
//   return (
//     <CldUploadWidget
//       signatureEndpoint="/api/cloudinary-signature"
//       uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPDATE_PRESET}
//       onError={handleOnError}
//       onQueuesEnd={handleOnQueueEnd}
//       config={{
//         cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
//         apiKey: process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY,
//       }}
//       options={{
//         multiple: isMultiple,
//         sources: ["local", "url", "unsplash", "google_drive"],
//       }}
//     >
//       <Button>
//         <FiPlus />
//         Upload Media
//       </Button>
//     </CldUploadWidget>
//   );
// };

// "use client";

// import React from "react";
// import { Button } from "@/components/ui/button";
// import {
//   CldUploadWidget,
//   CloudinaryUploadWidgetResults,
// } from "next-cloudinary";
// import { FiPlus } from "react-icons/fi";
// import showToast from "@/lib/showToast";
// import axios from "axios";

// /* ✅ Strong typing for Cloudinary file */
// type CloudinaryFile = {
//   uploadInfo?: {
//     asset_id: string;
//     public_id: string;
//     secure_url: string;
//     thumbnail_url?: string;
//   };
// };

// interface UploadMediaProps {
//   isMultiple?: boolean;
//   onUpload?: (files: UploadedFile[]) => void;
// }

// type UploadedFile = {
//   asset_id: string;
//   public_id: string;
//   secure_url: string;
//   thumbnail_url?: string;
// };

// export default function UploadMedia({
//   isMultiple = false,
//   onUpload,
// }: UploadMediaProps) {
//   const handleOnError = (error: unknown) => {
//     console.error("Upload Error:", error);
//   };

//   const handleOnQueueEnd = async (results: CloudinaryUploadWidgetResults) => {
//     const files = (results.info as { files?: CloudinaryFile[] })?.files || [];

//     const uploadedFiles: UploadedFile[] = files
//       .filter((file) => file.uploadInfo)
//       .map((file) => ({
//         asset_id: file.uploadInfo!.asset_id,
//         public_id: file.uploadInfo!.public_id,
//         secure_url: file.uploadInfo!.secure_url,
//         thumbnail_url: file.uploadInfo!.thumbnail_url,
//       }));

//     if (uploadedFiles.length > 0) {
//       console.log("Uploaded Files:", uploadedFiles);
//       try {
//         const { data: mediaUploadResponse } = await axios.post(
//           "/api/media/create",
//           uploadedFiles
//         );
//         if (mediaUploadResponse.success) {
//           throw new Error(mediaUploadResponse.message);
//         }
//         showToast("success", mediaUploadResponse.message);
//       } catch (error: any) {
//         showToast("error", error.message);
//       }
//     }
//   };

//   return (
//     <CldUploadWidget
//       signatureEndpoint="/api/cloudinary-signature"
//       uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPDATE_PRESET}
//       onError={handleOnError}
//       onQueuesEnd={handleOnQueueEnd}
//       options={{
//         multiple: isMultiple,
//         sources: ["local", "url", "unsplash", "google_drive"],
//       }}
//     >
//       {({ open }) => (
//         <Button type="button" onClick={() => open()}>
//           <FiPlus className="mr-2" />
//           Upload Media
//         </Button>
//       )}
//     </CldUploadWidget>
//   );
// }

"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import {
  CldUploadWidget,
  CloudinaryUploadWidgetResults,
} from "next-cloudinary";
import { FiPlus } from "react-icons/fi";
import showToast from "@/lib/showToast";
import axios from "axios";

type CloudinaryFile = {
  uploadInfo?: {
    asset_id: string;
    public_id: string;
    secure_url: string;
    thumbnail_url?: string;
  };
};

type UploadedFile = {
  asset_id: string;
  public_id: string;
  secure_url: string;
  thumbnail_url?: string;
};

export default function UploadMedia({ isMultiple = false, queryClient }) {
  const handleOnError = (error: unknown) => {
    console.error("Upload Error:", error);
    showToast("error", "Upload failed");
  };

  const handleOnQueueEnd = async (results: CloudinaryUploadWidgetResults) => {
    console.log("FULL RESULT:", results); // 🔥 DEBUG

    const files = (results.info as { files?: CloudinaryFile[] })?.files || [];

    const uploadedFiles: UploadedFile[] = files
      .filter((file) => file.uploadInfo)
      .map((file) => ({
        asset_id: file.uploadInfo!.asset_id,
        public_id: file.uploadInfo!.public_id,
        secure_url: file.uploadInfo!.secure_url,
        thumbnail_url: file.uploadInfo!.thumbnail_url,
      }));

    if (uploadedFiles.length === 0) {
      console.warn("No files uploaded");
      return;
    }

    try {
      const { data } = await axios.post("/api/media/create", uploadedFiles);

      // ✅ FIXED CONDITION
      if (!data.success) {
        throw new Error(data.message);
      }
      queryClient.invalidateQueries(["media-data"]);

      showToast("success", data.message);
    } catch (error: any) {
      console.error("API Error:", error);
      showToast("error", error.message);
    }
  };

  return (
    <CldUploadWidget
      // signatureEndpoint="/api/cloudinary-signature"
      uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPDATE_PRESET}
      onError={handleOnError}
      onQueuesEnd={handleOnQueueEnd}
      config={{
        cloud: {
          cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME!,
          // console.log('NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME: ', NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME);
          apiKey: process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY!,
        },
      }}
      options={{
        multiple: isMultiple,
        sources: ["local", "url", "unsplash", "google_drive"],
      }}
    >
      {({ open }) => (
        <Button type="button" onClick={() => open()} className="bg-purple-500">
          <FiPlus className="mr-2" />
          Upload Media
        </Button>
      )}
    </CldUploadWidget>
  );
}
