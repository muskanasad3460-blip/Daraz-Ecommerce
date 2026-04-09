// // import React from "react";

// // import {
// //   Sidebar,
// //   SidebarContent,
// //   SidebarFooter,
// //   SidebarGroup,
// //   SidebarGroupContent,
// //   SidebarGroupLabel,
// //   SidebarHeader,
// //   SidebarMenu,
// //   SidebarMenuButton,
// //   SidebarMenuItem,
// //   SidebarMenuSub,
// //   SidebarMenuSubButton,
// //   SidebarMenuSubItem,
// // } from "@/components/ui/sidebar";
// // import LogoBlack from "@/public/assests/images/logo-black.png";
// // import LogoWhite from "@/public/assests/images/logo-white.png";
// // import { LuChevronRight } from "react-icons/lu";
// // import { IoMdClose } from "react-icons/io";
// // import Image from "next/image";
// // import { Button } from "@/components/ui/button";
// // import { adminAppSidebarMenu } from "@/lib/adminSidebarMenu";
// // import { Collapsible } from "radix-ui";
// // import {
// //   CollapsibleContent,
// //   CollapsibleTrigger,
// // } from "@/components/ui/collapsible";
// // import Link from "next/link";

// // export default function AppSidebar() {
// //   return (
// //     <Sidebar>
// //       <SidebarHeader className="border-b h-14 p-0">
// //         <div className="flex justify-between items-center px-4">
// //           <Image
// //             src={LogoBlack}
// //             height={50}
// //             width={LogoBlack.width}
// //             className="block dark:hidden w-auto h-50"
// //             alt="logo dark"
// //           />
// //           <Image
// //             src={LogoWhite}
// //             height={50}
// //             width={LogoWhite.width}
// //             className="hidden dark:block w-auto h-50"
// //             alt="logo white"
// //           />
// //           <Button type="button" size="icon" className="">
// //             <IoMdClose />
// //           </Button>
// //         </div>
// //       </SidebarHeader>
// //       <SidebarContent className="p-3">
// //         <SidebarMenu>
// //           {adminAppSidebarMenu.map((menu, index) => (
// //             <Collapsible key={index} className="group//collapsible">
// //               <SidebarMenuItem>
// //                 <CollapsibleTrigger asChild>
// //                   <SidebarMenuButton
// //                     asChild
// //                     className="font-semibold px-2 py-5"
// //                   >
// //                     <Link href={menu?.url}>
// //                       <menu.icon />
// //                       {menu.title}

// //                       {menu.submenu && menu.submenu.length > 0 && (
// //                         <LuChevronRight className="m1-auto transition-transform duration-200 group-data=[state=open]/collapsible:rotate-90" />
// //                       )}
// //                     </Link>
// //                   </SidebarMenuButton>
// //                 </CollapsibleTrigger>

// //                 {menu.submenu && menu.submenu.length > 0 && (
// //                   <CollapsibleContent>
// //                     <SidebarMenuSub>
// //                       {menu.submenu.map((submenuItem, submenuIndex) => (
// //                         <SidebarMenuSubItem key={submenuIndex}>
// //                           <SidebarMenuSubButton className="px-2 py-5" asChild>
// //                             <Link href={submenuItem.url}>
// //                               {submenuItem.title}
// //                             </Link>
// //                           </SidebarMenuSubButton>
// //                         </SidebarMenuSubItem>
// //                       ))}
// //                     </SidebarMenuSub>
// //                   </CollapsibleContent>
// //                 )}
// //               </SidebarMenuItem>
// //             </Collapsible>
// //           ))}
// //         </SidebarMenu>

// //         <SidebarGroup />
// //         <SidebarGroup />
// //       </SidebarContent>
// //       <SidebarFooter />
// //     </Sidebar>
// //   );
// // }

// // // "use client";

// // // import React from "react";
// // // import Image from "next/image";
// // // import Link from "next/link";

// // // import {
// // //   Sidebar,
// // //   SidebarContent,
// // //   SidebarFooter,
// // //   SidebarGroup,
// // //   SidebarHeader,
// // //   SidebarMenu,
// // //   SidebarMenuButton,
// // //   SidebarMenuItem,
// // //   SidebarMenuSub,
// // //   SidebarMenuSubButton,
// // //   SidebarMenuSubItem,
// // // } from "@/components/ui/sidebar";

// // // import LogoBlack from "@/public/assests/images/logo-black.png";
// // // import LogoWhite from "@/public/assests/images/logo-white.png";

// // // import { LuChevronRight } from "react-icons/lu";
// // // import { IoMdClose } from "react-icons/io";
// // // import { Button } from "@/components/ui/button";

// // // import { adminAppSidebarMenu } from "@/lib/adminSidebarMenu";
// // // import * as Collapsible from "@radix-ui/react-collapsible";

// // // export default function AppSidebar() {
// // //   return (
// // //     <Sidebar>
// // //       {/* HEADER */}
// // //       <SidebarHeader className="border-b h-14 p-0">
// // //         <div className="flex justify-between items-center px-4">
// // //           <Image
// // //             src={LogoBlack}
// // //             height={50}
// // //             width={LogoBlack.width}
// // //             className="block dark:hidden w-auto h-12"
// // //             alt="logo dark"
// // //           />
// // //           <Image
// // //             src={LogoWhite}
// // //             height={50}
// // //             width={LogoWhite.width}
// // //             className="hidden dark:block w-auto h-12"
// // //             alt="logo white"
// // //           />
// // //           <Button type="button" size="icon">
// // //             <IoMdClose />
// // //           </Button>
// // //         </div>
// // //       </SidebarHeader>

// // //       {/* CONTENT */}
// // //       <SidebarContent className="p-3">
// // //         <SidebarMenu>
// // //           {adminAppSidebarMenu.map((menu, index) => {
// // //             const hasSubmenu = menu.submenu && menu.submenu.length > 0;

// // //             return (
// // //               <Collapsible.Root key={index} className="group/collapsible">
// // //                 <SidebarMenuItem>
// // //                   {/* MAIN MENU */}
// // //                   <Collapsible.Trigger asChild>
// // //                     <SidebarMenuButton
// // //                       asChild
// // //                       className="font-semibold px-2 py-5"
// // //                     >
// // //                       <Link href={menu.url || "#"}>
// // //                         <menu.icon className="mr-2" />
// // //                         {menu.title}

// // //                         {hasSubmenu && (
// // //                           <LuChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
// // //                         )}
// // //                       </Link>
// // //                     </SidebarMenuButton>
// // //                   </Collapsible.Trigger>

// // //                   {/* SUBMENU */}
// // //                   {hasSubmenu && (
// // //                     <Collapsible.Content>
// // //                       <SidebarMenuSub>
// // //                         {menu.submenu!.map((submenuItem, submenuIndex) => (
// // //                           <SidebarMenuSubItem key={submenuIndex}>
// // //                             <SidebarMenuSubButton asChild className="px-2 py-5">
// // //                               <Link href={submenuItem.url}>
// // //                                 {submenuItem.title}
// // //                               </Link>
// // //                             </SidebarMenuSubButton>
// // //                           </SidebarMenuSubItem>
// // //                         ))}
// // //                       </SidebarMenuSub>
// // //                     </Collapsible.Content>
// // //                   )}
// // //                 </SidebarMenuItem>
// // //               </Collapsible.Root>
// // //             );
// // //           })}
// // //         </SidebarMenu>

// // //         {/* EXTRA GROUPS */}
// // //         <SidebarGroup />
// // //         <SidebarGroup />
// // //       </SidebarContent>

// // //       {/* FOOTER */}
// // //       <SidebarFooter />
// // //     </Sidebar>
// // //   );
// // // }

// "use client";

// import React from "react";
// import Image from "next/image";
// import Link from "next/link";

// import {
//   Sidebar,
//   SidebarContent,
//   SidebarFooter,
//   SidebarGroup,
//   SidebarHeader,
//   SidebarMenu,
//   SidebarMenuButton,
//   SidebarMenuItem,
//   SidebarMenuSub,
//   SidebarMenuSubButton,
//   SidebarMenuSubItem,
//   useSidebar,
// } from "@/components/ui/sidebar";

// import {
//   Collapsible,
//   CollapsibleContent,
//   CollapsibleTrigger,
// } from "@/components/ui/collapsible";

// import LogoBlack from "@/public/assests/images/logo-black.png";
// import LogoWhite from "@/public/assests/images/logo-white.png";

// import { LuChevronRight } from "react-icons/lu";
// import { IoMdClose } from "react-icons/io";
// import { Button } from "@/components/ui/button";

// import { adminAppSidebarMenu } from "@/lib/adminSidebarMenu";

// export default function AppSidebar() {
//   const toggleSidebar = useSidebar();
//   return (
//     <Sidebar className="z-50">
//       {/* HEADER */}
//       <SidebarHeader className="border-b h-14 p-0">
//         <div className="flex justify-between items-center px-4">
//           <Image
//             src={LogoBlack}
//             height={50}
//             width={LogoBlack.width}
//             className="block dark:hidden w-auto h-12"
//             alt="logo dark"
//           />
//           <Image
//             src={LogoWhite}
//             height={50}
//             width={LogoWhite.width}
//             className="hidden dark:block w-auto h-12"
//             alt="logo white"
//           />
//           <Button
//             type="button"
//             size="icon"
//             className="bg-purple-500 md:hiddem"
//             onClick={() => toggleSidebar}
//           >
//             <IoMdClose />
//           </Button>
//         </div>
//       </SidebarHeader>

//       {/* CONTENT */}
//       <SidebarContent className="p-3">
//         <SidebarMenu>
//           {adminAppSidebarMenu.map((menu, index) => {
//             const hasSubmenu = menu.submenu && menu.submenu.length > 0;

//             return (
//               <Collapsible key={index} className="group/collapsible">
//                 <SidebarMenuItem>
//                   {/* MAIN MENU */}
//                   <CollapsibleTrigger asChild>
//                     <SidebarMenuButton
//                       asChild
//                       className="font-semibold px-2 py-5"
//                     >
//                       <Link href={menu.url || "#"}>
//                         <menu.icon className="mr-2" />
//                         {menu.title}

//                         {hasSubmenu && (
//                           <LuChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
//                         )}
//                       </Link>
//                     </SidebarMenuButton>
//                   </CollapsibleTrigger>

//                   {/* SUBMENU */}
//                   {hasSubmenu && (
//                     <CollapsibleContent>
//                       <SidebarMenuSub>
//                         {menu.submenu.map((submenuItem, submenuIndex) => (
//                           <SidebarMenuSubItem key={submenuIndex}>
//                             <SidebarMenuSubButton asChild className="px-2 py-5">
//                               <Link href={submenuItem.url}>
//                                 {submenuItem.title}
//                               </Link>
//                             </SidebarMenuSubButton>
//                           </SidebarMenuSubItem>
//                         ))}
//                       </SidebarMenuSub>
//                     </CollapsibleContent>
//                   )}
//                 </SidebarMenuItem>
//               </Collapsible>
//             );
//           })}
//         </SidebarMenu>

//         <SidebarGroup />
//         <SidebarGroup />
//       </SidebarContent>

//       {/* FOOTER */}
//       <SidebarFooter />
//     </Sidebar>
//   );
// }

"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from "@/components/ui/sidebar";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

import { Button } from "@/components/ui/button";
import { LuChevronRight } from "react-icons/lu";
import { IoMdClose } from "react-icons/io";

import LogoBlack from "@/public/assests/images/logo-black.png";
import LogoWhite from "@/public/assests/images/logo-white.png";

import { adminAppSidebarMenu } from "@/lib/adminSidebarMenu";

export default function AppSidebar() {
  const pathname = usePathname();
  const { setOpen } = useSidebar();

  const closeSidebar = () => setOpen(false);

  return (
    <Sidebar className="z-50">
      {/* HEADER */}
      <SidebarHeader className="h-14 border-b p-0">
        <div className="flex items-center justify-between px-4">
          <Image
            src={LogoBlack}
            alt="logo"
            className="h-12 w-auto block dark:hidden"
          />
          <Image
            src={LogoWhite}
            alt="logo"
            className="h-12 w-auto hidden dark:block"
          />

          <Button
            size="icon"
            className="md:hidden bg-purple-500"
            onClick={closeSidebar}
          >
            <IoMdClose />
          </Button>
        </div>
      </SidebarHeader>

      {/* CONTENT */}
      <SidebarContent className="p-3 space-y-2">
        <SidebarMenu>
          {adminAppSidebarMenu.map((menu, index) => {
            const hasSubmenu = !!menu.submenu?.length;
            const isActive = pathname === menu.url;

            return (
              <Collapsible key={index} className="group/collapsible">
                <SidebarMenuItem className="relative">
                  {/* MAIN ITEM */}
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton
                      className={`flex items-center gap-2 px-3 py-2 rounded-md transition ${
                        isActive
                          ? "bg-purple-100 text-purple-600"
                          : "hover:bg-muted"
                      }`}
                    >
                      <menu.icon />
                      <span>{menu.title}</span>

                      {hasSubmenu && (
                        <LuChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                      )}
                    </SidebarMenuButton>
                  </CollapsibleTrigger>

                  {/* LINK (ONLY IF NO SUBMENU) */}
                  {!hasSubmenu && (
                    <Link
                      href={menu.url || "#"}
                      onClick={closeSidebar}
                      className="absolute inset-0"
                    />
                  )}

                  {/* SUBMENU */}
                  {hasSubmenu && (
                    <CollapsibleContent>
                      <SidebarMenuSub>
                        {menu.submenu?.map((sub, i) => {
                          const isSubActive = pathname === sub.url;

                          return (
                            <SidebarMenuSubItem key={i}>
                              <SidebarMenuSubButton
                                asChild
                                className={`px-3 py-2 rounded-md ${
                                  isSubActive
                                    ? "bg-purple-100 text-purple-600"
                                    : "hover:bg-muted"
                                }`}
                              >
                                <Link href={sub.url} onClick={closeSidebar}>
                                  {sub.title}
                                </Link>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          );
                        })}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  )}
                </SidebarMenuItem>
              </Collapsible>
            );
          })}
        </SidebarMenu>

        <SidebarGroup />
        <SidebarGroup />
      </SidebarContent>

      {/* FOOTER */}
      <SidebarFooter />
    </Sidebar>
  );
}
