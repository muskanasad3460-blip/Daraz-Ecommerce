// import { SidebarProvider } from "@/components/ui/sidebar";
// import React from "react";
// import AppSidebar from "@/components/Application/Admin/AppSidebar";
// import TopBar from "@/components/Application/Admin/TopBar";
// import ThemeProvider from "@/components/Application/Admin/ThemeProvider";
// type Props = {
//   children: React.ReactNode;
// };
// export default function layout({ children }: Props) {
//   return (
//     <ThemeProvider
//       attribute="class"
//       defaultTheme="system"
//       enableSystem
//       disableTransitionOnChange
//     >
//       <SidebarProvider>
//         <AppSidebar />

//         <main className="md:w-[calc(100vw-16rem)]">
//           <div className="pt-70 px-8 min-h-[calc(100vh-40px)] pb-10">
//             <TopBar />

//             {children}
//           </div>

//           <div className="border-t h-10 flex justify-center items-center bg-gray-50 dark:bg-background text-sm">
//             @ Developer Muskan Abid. All Right Reserved
//           </div>
//         </main>
//       </SidebarProvider>
//     </ThemeProvider>
//   );
// }

// "use client";

import React from "react";
import { SidebarProvider } from "@/components/ui/sidebar";

import AppSidebar from "@/components/Application/Admin/AppSidebar";
import TopBar from "@/components/Application/Admin/TopBar";
import ThemeProvider from "@/components/Application/Admin/ThemeProvider";

type Props = {
  children: React.ReactNode;
};

export default function Layout({ children }: Props) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <SidebarProvider>
        <div className="flex">
          <AppSidebar />

          <main className="md:w-[calc(100vw-16rem)]">
            <div className="pt-[70px] px-8 min-h-[calc(100vh-40px)] pb-10">
              <TopBar />
              {children}
            </div>

            <div className="border-t h-10 flex justify-center items-center bg-gray-50 dark:bg-background text-sm">
              @ Developer Muskan Abid. All Right Reserved
            </div>
          </main>
        </div>
      </SidebarProvider>
    </ThemeProvider>
  );
}
