// "use client";

// import Image from "next/image";
// import React from "react";
// import Link from "next/link";

// import { Checkbox } from "@/components/ui/checkbox";
// import {
//   DropdownMenuTrigger,
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
// } from "@/components/ui/dropdown-menu";

// import { BsThreeDotsVertical } from "react-icons/bs";
// import { MdOutlineEdit } from "react-icons/md";
// import { IoIosLink } from "react-icons/io";
// import { LuTrash } from "react-icons/lu";

// import { ADMIN_MEDIA_EDIT } from "@/routes/AdminPanelRoute";
// import showToast from "@/lib/showToast";

// /* ================= TYPES ================= */

// type MediaType = {
//   _id: string;
//   secure_url: string;
//   alt?: string;
// };

// type Props = {
//   media: MediaType;
//   deleteType: "SD" | "PD";
//   selectedMedia: string[];
//   setSelectedMedia: React.Dispatch<React.SetStateAction<string[]>>;
//   handleDelete: (ids: string[], type: string) => void;
// };

// /* ================= COMPONENT ================= */

// export default function Media({
//   media,
//   handleDelete,
//   deleteType,
//   selectedMedia,
//   setSelectedMedia,
// }: Props) {
//   /* ================= HANDLERS ================= */

//   const handleCheck = () => {
//     setSelectedMedia((prev) =>
//       prev.includes(media._id)
//         ? prev.filter((id) => id !== media._id)
//         : [...prev, media._id]
//     );
//   };

//   const handleCopyLink = async (url: string) => {
//     await navigator.clipboard.writeText(url);
//     showToast("success", "Link copied");
//   };

//   const handleSingleDelete = () => {
//     handleDelete([media._id], deleteType);
//   };

//   /* ================= UI ================= */

//   return (
//     <div className="border border-gray-200 dark:border-gray-800 relative group rounded overflow-hidden">
//       {/* Checkbox */}
//       <div className="absolute top-2 left-2 z-20">
//         <Checkbox
//           checked={selectedMedia.includes(media._id)}
//           onCheckedChange={handleCheck}
//           className="cursor-pointer"
//         />
//       </div>

//       {/* Dropdown */}
//       <div className="absolute top-2 right-2 z-20">
//         <DropdownMenu>
//           <DropdownMenuTrigger>
//             <span className="w-7 h-7 flex items-center justify-center rounded-full bg-black/50 cursor-pointer">
//               <BsThreeDotsVertical color="#fff" />
//             </span>
//           </DropdownMenuTrigger>

//           <DropdownMenuContent align="end">
//             {deleteType === "SD" && (
//               <>
//                 <DropdownMenuItem asChild>
//                   <Link href={ADMIN_MEDIA_EDIT(media._id)}>
//                     <MdOutlineEdit className="mr-2" />
//                     Edit
//                   </Link>
//                 </DropdownMenuItem>

//                 <DropdownMenuItem
//                   onClick={() => handleCopyLink(media.secure_url)}
//                   className="cursor-pointer"
//                 >
//                   <IoIosLink className="mr-2" />
//                   Copy Link
//                 </DropdownMenuItem>
//               </>
//             )}

//             <DropdownMenuItem
//               onClick={() => handleDelete([media._id], deleteType)}
//               className="cursor-pointer"
//             >
//               <LuTrash color="red" className="mr-2" />
//               {deleteType === "SD" ? "Move to Trash" : "Delete Permanently"}
//             </DropdownMenuItem>
//           </DropdownMenuContent>
//         </DropdownMenu>
//       </div>

//       {/* Hover Overlay */}
//       <div className="absolute inset-0 z-10 transition-all duration-150 group-hover:bg-black/30" />

//       {/* Image */}
//       <Image
//         src={media.secure_url}
//         alt={media.alt || "Image"}
//         height={300}
//         width={300}
//         className="object-cover w-full sm:h-[200px] h-[150px]"
//       />
//     </div>
//   );
// }

"use client";

import Image from "next/image";
import React from "react";
import Link from "next/link";

import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenuTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

import { BsThreeDotsVertical } from "react-icons/bs";
import { MdOutlineEdit } from "react-icons/md";
import { IoIosLink } from "react-icons/io";
import { LuTrash } from "react-icons/lu";

import { ADMIN_MEDIA_EDIT } from "@/routes/AdminPanelRoute";
import showToast from "@/lib/showToast";
import { DeleteType } from "@/types/media";

/* ================= TYPES ================= */

type MediaType = {
  _id: string;
  secure_url: string;
  alt?: string;
};

type Props = {
  media: MediaType;
  deleteType: DeleteType; // ✅ FIXED
  selectedMedia: string[];
  setSelectedMedia: React.Dispatch<React.SetStateAction<string[]>>;
  handleDelete: (ids: string[], type: DeleteType) => void; // ✅ FIXED
};

/* ================= COMPONENT ================= */

export default function Media({
  media,
  handleDelete,
  deleteType,
  selectedMedia,
  setSelectedMedia,
}: Props) {
  const handleCheck = () => {
    setSelectedMedia((prev) =>
      prev.includes(media._id)
        ? prev.filter((id) => id !== media._id)
        : [...prev, media._id]
    );
  };

  const handleCopyLink = async (url: string) => {
    await navigator.clipboard.writeText(url);
    showToast("success", "Link copied");
  };

  return (
    <div className="border relative group rounded overflow-hidden">
      {/* Checkbox */}
      <div className="absolute top-2 left-2 z-20">
        <Checkbox
          checked={selectedMedia.includes(media._id)}
          onCheckedChange={handleCheck}
        />
      </div>

      {/* Dropdown */}
      <div className="absolute top-2 right-2 z-20">
        <DropdownMenu>
          <DropdownMenuTrigger>
            <span className="w-7 h-7 flex items-center justify-center rounded-full bg-black/50">
              <BsThreeDotsVertical color="#fff" />
            </span>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end">
            {deleteType === "SD" && (
              <>
                <DropdownMenuItem asChild>
                  <Link href={ADMIN_MEDIA_EDIT(media._id)}>
                    <MdOutlineEdit className="mr-2" />
                    Edit
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem
                  onClick={() => handleCopyLink(media.secure_url)}
                >
                  <IoIosLink className="mr-2" />
                  Copy Link
                </DropdownMenuItem>
              </>
            )}

            <DropdownMenuItem
              onClick={() => handleDelete([media._id], deleteType)}
            >
              <LuTrash color="red" className="mr-2" />
              {deleteType === "SD" ? "Move to Trash" : "Delete Permanently"}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Image */}
      <Image
        src={media.secure_url}
        alt={media.alt || "Image"}
        height={300}
        width={300}
        className="object-cover w-full sm:h-[200px] h-[150px]"
      />
    </div>
  );
}
