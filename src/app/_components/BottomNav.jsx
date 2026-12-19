"use client";

import { useEffect, useState } from "react";
import { supabaseClient } from "../../../lib/supabase";
import { Search } from "lucide-react";
import { House } from "@/components/icons/house";
import { Card } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { User } from "@/components/icons/user";

const BottomNav = () => {
  const supabase = supabaseClient();
  const router = useRouter();
  const [currentId, setCurrentId] = useState("");


  useEffect(() => {
    getUserId();
  }, []);

  const getUserId = async () => {
    const response = await supabase.auth.getUser();

    setCurrentId(response.data.user.id);
  };
  const goSearch = () => {
    router.push(`/search`);
  };
  const goHome = () => {
    router.push(`/home`);
  };
const goProfile=()=>{
    router.push(`/profile/${currentId}`);
 
}
console.log(currentId, "id")
  return (
    <div>
      <Card className="fixed inset-x-0 bottom-0 z-50 flex h-auto flex-row items-center justify-center gap-0 rounded-none border-x-0 border-b-0 border-t border-neutral-300 bg-white/95 px-4 py-3 shadow-none backdrop-blur">
        <div className="flex w-full max-w-[470px] items-center justify-around">
          <Search
            onClick={() => goSearch()}
            className="h-6 w-6 cursor-pointer text-neutral-900 transition hover:scale-110 hover:text-neutral-500"
          />
          <House
            onClick={() => goHome()}
            className="h-6 w-6 cursor-pointer text-neutral-900 transition hover:scale-110 hover:text-neutral-500"
          />
          <User
            onClick={()=>goProfile()}
            className="h-6 w-6 cursor-pointer text-neutral-900 transition hover:scale-110 hover:text-neutral-500"
          />
        </div>
      </Card>
    </div>
  );
};
export default BottomNav;