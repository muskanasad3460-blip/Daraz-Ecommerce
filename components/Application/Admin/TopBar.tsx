// "use client";
// import React from "react";
// import ThemeSwitch from "./ThemeSwitch";
// import { RiMenu4Fill } from "react-icons/ri";
// import UserDropdown from "./UserDropdown";
// import { Button } from "@/components/ui/button";
// import { useSidebar } from "@/components/ui/sidebar";

// export default function TopBar() {
//   const { toggleSidebar } = useSidebar();
//   return (
//     <div className="fixed border h-14 w-full top-0 left-0 z-30 md:ps-72 md:pe-8 px-8 flex justify-baseline items-center bg-white dark:bg-card gap-180">
//       <div>search component</div>
//       <div className="flex items-center gap2">
//         <ThemeSwitch />
//         <UserDropdown />
//         <Button
//           onClick={toggleSidebar}
//           type="button"
//           className="ms-2 md:hidden bg-purple-600"
//           size="icon"
//         >
//           <RiMenu4Fill />
//         </Button>
//       </div>
//     </div>
//   );
// }

"use client";

import React from "react";
import ThemeSwitch from "./ThemeSwitch";
import { RiMenu4Fill } from "react-icons/ri";
import UserDropdown from "./UserDropdown";
import { Button } from "@/components/ui/button";
import { useSidebar } from "@/components/ui/sidebar";

export default function TopBar() {
  const { toggleSidebar } = useSidebar();

  return (
    <div className="fixed border h-14 w-full top-0 left-0 z-30 md:ps-72 md:pe-8 px-8 flex justify-between items-center bg-white dark:bg-card">
      {/* LEFT */}
      <div>search component</div>

      {/* RIGHT */}
      <div className="flex items-center gap-2">
        <ThemeSwitch />
        <UserDropdown />

        <Button
          onClick={toggleSidebar}
          type="button"
          className="ms-2 bg-purple-600"
          size="icon"
        >
          <RiMenu4Fill />
        </Button>
      </div>
    </div>
  );
}
