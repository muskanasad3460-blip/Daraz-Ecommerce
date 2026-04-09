// import React from "react";
// import {
//   Breadcrumb,
//   BreadcrumbEllipsis,
//   BreadcrumbItem,
//   BreadcrumbLink,
//   BreadcrumbList,
//   BreadcrumbPage,
//   BreadcrumbSeparator,
// } from "@/components/ui/breadcrumb";

// export default function BreadCrumb({ breadcrumbData }) {
//   return (
//     <div>
//       <Breadcrumb>
//         <BreadcrumbList>
//           {breadcrumbData.length > 0 &&
//             breadcrumbData.map((data, index) => {
//               return index !== breadcrumbData.length - 1 ? (
//                 <div key={index} className="flex items-center">
//                   <BreadcrumbItem>
//                     <BreadcrumbLink href={data.href}>
//                       {data.label}
//                     </BreadcrumbLink>
//                   </BreadcrumbItem>
//                   <BreadcrumbSeparator className="ms-2 mt-1" />
//                 </div>
//               ) : (
//                 <div>
//                   <BreadcrumbItem>
//                     <BreadcrumbLink href={data.href}>
//                       {data.label}
//                     </BreadcrumbLink>
//                   </BreadcrumbItem>
//                 </div>
//               );
//             })}
//         </BreadcrumbList>
//       </Breadcrumb>
//     </div>
//   );
// }

"use client";

import React from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

// ✅ Type for props
interface BreadcrumbItemType {
  label: string;
  href?: string;
}

interface BreadCrumbProps {
  breadcrumbData: BreadcrumbItemType[];
}

export default function BreadCrumb({ breadcrumbData }: BreadCrumbProps) {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        {breadcrumbData.map((data, index) => {
          const isLast = index === breadcrumbData.length - 1;

          return (
            <React.Fragment key={index}>
              <BreadcrumbItem>
                {isLast ? (
                  <BreadcrumbPage>{data.label}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink href={data.href || "#"}>
                    {data.label}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>

              {!isLast && <BreadcrumbSeparator />}
            </React.Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
