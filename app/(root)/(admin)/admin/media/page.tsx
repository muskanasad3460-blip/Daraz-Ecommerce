// import BreadCrumb from "@/components/Application/Admin/BreadCrumb";
// import UploadMedia from "@/components/Application/Admin/UploadMedia";
// import { Card, CardContent, CardHeader } from "@/components/ui/card";
// import { ADMIN_DASHBOARD } from "@/routes/AdminPanelRoute";
// import { useInfiniteQuery } from "@tanstack/react-query";
// import axios from "axios";
// import React, { useState } from "react";

// const breadcrumbData = [
//   { href: ADMIN_DASHBOARD, label: "Home" },
//   { href: "", label: "Media" },
// ];

// export default function MediaPage() {
//   const [deleteType, setDeleteType] = useState("SD");
//   const fetchMedia = async (page: any, deleteType: any) => {
//     const { data: response } = await axios.get(
//       `/api/media?page=${page}&&limit=10&&deleteType=${deleteType}`
//     );
//     console.log(response);
//     return response;
//   };

//   const {
//     data,
//     error,
//     fetchNextPage,
//     hasNextPage,
//     isFetching,
//     isFetchingNextPage,
//     status,
//   } = useInfiniteQuery({
//     queryKey: ["media-data", deleteType],
//     queryFn: async ({ pageParam }) => await fetchMedia(pageParam, deleteType),
//     initialPageParam: 0,
//     getNextPageParam: (lastPage, pages) => {
//       const nextPage = pages.length;
//       return lastPage.hasMore ? nextPage : undefined;
//     },
//   });

//   return (
//     <div>
//       <BreadCrumb breadcrumbData={breadcrumbData} />
//       <Card className="py-0 rounded shadow-sm">
//         <CardHeader className="pt-3 px-3 border-b [.border-b]:pb-2">
//           <div className="flex justify-between items-center">
//             <h4 className="font-semibold text-xl uppercase">Media</h4>
//             <div className="flex items-center gap-5">
//               <UploadMedia />
//             </div>
//           </div>
//         </CardHeader>
//         <CardContent>
//           {status === "pending"}?<div>Loading...</div>: status === 'error'?
//           <div className="text-red-500 text-sm">{error.message}</div>:
//           <div className="grid lg:grid-cols-5 sm:grid-cols-3 grid-cols-2 gap-2 mb-5">
//             {data?.pages?.map((page, index) => (
//               <React.Fragment key={index}>
//                 {page?.mediaData?.map((media: any) => (
//                   <div key={media._id}>{media._id}</div>
//                 ))}
//               </React.Fragment>
//             ))}
//           </div>
//         </CardContent>
//       </Card>

//     </div>
//   );
// }

// "use client";

// import React, { Fragment, useState } from "react";
// import axios, { AxiosError } from "axios";
// import { useInfiniteQuery } from "@tanstack/react-query";

// import BreadCrumb from "@/components/Application/Admin/BreadCrumb";
// import UploadMedia from "@/components/Application/Admin/UploadMedia";
// import { Card, CardContent, CardHeader } from "@/components/ui/card";
// import { ADMIN_DASHBOARD } from "@/routes/AdminPanelRoute";

// type Media = {
//   _id: string;
// };

// type MediaResponse = {
//   mediaData: Media[];
//   hasMore: boolean;
// };

// type ApiError = {
//   message?: string;
// };

// const breadcrumbData = [
//   { href: ADMIN_DASHBOARD, label: "Home" },
//   { href: "", label: "Media" },
// ];

// const fetchMedia = async (
//   page: number,
//   deleteType: string
// ): Promise<MediaResponse> => {
//   const { data } = await axios.get<MediaResponse>(
//     `/api/media?page=${page}&limit=10&deleteType=${deleteType}`
//   );
//   return data;
// };

// export default function MediaPage() {
//   const [deleteType] = useState<string>("SD");

//   const {
//     data,
//     error,
//     status,
//     fetchNextPage,
//     hasNextPage,
//     isFetchingNextPage,
//   } = useInfiniteQuery<MediaResponse, AxiosError<ApiError>>({
//     queryKey: ["media-data", deleteType],
//     queryFn: ({ pageParam = 0 }) => fetchMedia(pageParam as number, deleteType),
//     initialPageParam: 0,
//     getNextPageParam: (lastPage, pages) =>
//       lastPage.hasMore ? pages.length : undefined,
//   });

//   if (status === "pending") {
//     return <div>Loading...</div>;
//   }

//   if (status === "error") {
//     return (
//       <div className="text-red-500 text-sm">
//         {error.response?.data?.message ?? error.message}
//       </div>
//     );
//   }

//   return (
//     <div>
//       <BreadCrumb breadcrumbData={breadcrumbData} />

//       <Card className="py-0 rounded shadow-sm">
//         <CardHeader className="pt-3 px-3 border-b [.border-b]:pb-2">
//           <div className="flex justify-between items-center">
//             <h4 className="font-semibold text-xl uppercase">Media</h4>
//             <UploadMedia />
//           </div>
//         </CardHeader>

//         <CardContent>
//           <div className="grid lg:grid-cols-5 sm:grid-cols-3 grid-cols-2 gap-2 mb-5">
//             {data?.pages.map((page, index) => (
//               <Fragment key={index}>
//                 {page.mediaData.map((media) => (
//                   <div key={media._id}>{media._id}</div>
//                 ))}
//               </Fragment>
//             ))}
//           </div>

//           {hasNextPage && (
//             <div className="flex justify-center">
//               <button
//                 onClick={() => fetchNextPage()}
//                 disabled={isFetchingNextPage}
//                 className="px-4 py-2 bg-black text-white rounded"
//               >
//                 {isFetchingNextPage ? "Loading..." : "Load More"}
//               </button>
//             </div>
//           )}
//         </CardContent>
//       </Card>
//     </div>
//   );
// }
"use client";

import React, { Fragment, useEffect, useState } from "react";
import { useInfiniteQuery, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import BreadCrumb from "@/components/Application/Admin/BreadCrumb";
import UploadMedia from "@/components/Application/Admin/UploadMedia";
import MediaCard from "@/components/Application/Admin/Media";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { api } from "@/lib/api";
import { ADMIN_DASHBOARD, ADMIN_MEDIA_SHOW } from "@/routes/AdminPanelRoute";
import ButtonLoading from "@/components/Application/ButtonLoading";
import useDeleteMutation from "@/hooks/useDeleteMutation";

/* ================= TYPES ================= */

export type DeleteType = "SD" | "PD" | "RSD";

type Media = {
  _id: string;
  secure_url: string;
  alt?: string;
};

type MediaResponse = {
  mediaData: Media[];
  hasMore: boolean;
};

type ApiError = {
  message?: string;
};

/* ================= API ================= */

const fetchMedia = async (
  page: number,
  deleteType: string
): Promise<MediaResponse> => {
  const { data } = await api.get(
    `/media?page=${page}&limit=10&deleteType=${deleteType}`
  );
  return data;
};

/* ================= COMPONENT ================= */

export default function MediaPage() {
  const queryClient = useQueryClient();

  const [deleteType, setDeleteType] = useState<DeleteType>("SD");
  const [selectedMedia, setSelectedMedia] = useState<string[]>([]);
  const [selectAll, setSelectAll] = useState(false);

  const searchParams = useSearchParams();

  const {
    data,
    error,
    status,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery<MediaResponse, AxiosError<ApiError>>({
    queryKey: ["media-data", deleteType],
    queryFn: ({ pageParam = 0 }) => fetchMedia(pageParam as number, deleteType),
    initialPageParam: 0,
    getNextPageParam: (lastPage, pages) =>
      lastPage.hasMore ? pages.length : undefined,
  });

  /* ================= EFFECTS ================= */

  useEffect(() => {
    const trashOf = searchParams.get("trashof");
    setSelectedMedia([]);
    setDeleteType(trashOf ? "PD" : "SD");
  }, [searchParams]);

  useEffect(() => {
    if (!data) return;

    if (selectAll) {
      const ids = data.pages.flatMap((page) =>
        page.mediaData.map((m) => m._id)
      );
      setSelectedMedia(ids);
    } else {
      setSelectedMedia([]);
    }
  }, [selectAll, data]);

  const handleSelectAll = () => {
    setSelectAll((prev) => !prev);
  };

  const deleteMutation = useDeleteMutation("media-data", "/api/media/delete");

  const handleDelete = (ids: string[], type: DeleteType) => {
    let confirmDelete = true;

    if (type === "PD") {
      confirmDelete = confirm("Are you sure to delete?");
    }

    if (confirmDelete) {
      deleteMutation.delete({ ids, deleteType: type });
    }

    setSelectAll(false);
    setSelectedMedia([]);
  };

  /* ================= UI ================= */

  if (status === "pending") return <div>Loading...</div>;

  if (status === "error") {
    return (
      <div className="text-red-500 text-sm">
        {error.response?.data?.message ?? error.message}
      </div>
    );
  }

  return (
    <div>
      <BreadCrumb
        breadcrumbData={[
          { href: ADMIN_DASHBOARD, label: "Home" },
          { href: "", label: "Media" },
        ]}
      />

      <Card>
        <CardHeader className="flex justify-between items-center">
          <h4 className="text-xl font-semibold">
            {deleteType === "SD" ? "Media" : "Trash"}
          </h4>

          {deleteType === "SD" && (
            <UploadMedia queryClient={queryClient} isMultiple={true} />
          )}

          <div>
            {deleteType === "SD" ? (
              <Button variant="destructive" asChild>
                <Link href={`${ADMIN_MEDIA_SHOW}?trashof=media`}>Trash</Link>
              </Button>
            ) : (
              <Button asChild>
                <Link href={ADMIN_MEDIA_SHOW}>Back</Link>
              </Button>
            )}
          </div>
        </CardHeader>

        <CardContent>
          {selectedMedia.length > 0 && (
            <div className="flex justify-between bg-violet-200 p-2 mb-2 rounded">
              <label className="flex gap-2 items-center">
                <Checkbox
                  checked={selectAll}
                  onCheckedChange={handleSelectAll}
                />
                Select All
              </label>

              <div className="flex gap-2">
                {deleteType === "SD" ? (
                  <Button
                    variant="destructive"
                    onClick={() => handleDelete(selectedMedia, "SD")}
                  >
                    Move to Trash
                  </Button>
                ) : (
                  <>
                    <Button onClick={() => handleDelete(selectedMedia, "RSD")}>
                      Restore
                    </Button>

                    <Button
                      variant="destructive"
                      onClick={() => handleDelete(selectedMedia, "PD")}
                    >
                      Delete Permanently
                    </Button>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Grid */}
          {data?.pages.flatMap((p) => p.mediaData).length === 0 && (
            <div>Data not found</div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
            {data?.pages.map((page, i) => (
              <Fragment key={i}>
                {page.mediaData.map((media) => (
                  <MediaCard
                    key={media._id}
                    media={media}
                    deleteType={deleteType}
                    selectedMedia={selectedMedia}
                    setSelectedMedia={setSelectedMedia}
                    handleDelete={handleDelete}
                  />
                ))}
              </Fragment>
            ))}
          </div>

          {hasNextPage && (
            <ButtonLoading
              type="button"
              loading={isFetchingNextPage}
              onClick={() => fetchNextPage()}
              text="Load More"
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
