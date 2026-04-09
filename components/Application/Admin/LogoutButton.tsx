"use client";

import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import showToast from "@/lib/showToast";
import { WEBSITE_LOGIN } from "@/routes/WebsiteRoute";
import { logout } from "@/store/reducer/authReducer";
import axios from "axios";
import { useRouter } from "next/navigation"; // ✅ fixed
import { AiOutlineLogout } from "react-icons/ai";
import { useDispatch } from "react-redux";

export default function LogoutButton() {
  const dispatch = useDispatch();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      const { data } = await axios.post("/api/auth/logout");

      if (!data.success) {
        throw new Error(data.message);
      }

      dispatch(logout(null));
      showToast("success", data.message);

      router.push(WEBSITE_LOGIN);
    } catch (error: any) {
      showToast("error", error?.message || "Logout failed");
    }
  };

  return (
    <DropdownMenuItem
      onClick={handleLogout}
      className="cursor-pointer flex items-center gap-2"
    >
      <AiOutlineLogout color="red" />
      <span>Logout</span>
    </DropdownMenuItem>
  );
}
