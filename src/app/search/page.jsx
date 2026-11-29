"use client";

import { useRouter } from "next/navigation";
import { supabaseClient } from "../../../lib/supabase";
import { useEffect, useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

const search = () => {
  const supabase = supabaseClient();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [users, setUsers] = useState([]);
 

  

  const handleQuery = (e) => {
    setQuery(e.target.value);
  };

  const searchProfile = async () => {
    const response = await supabase
      .from("profiles")
      .select("*")
      .ilike("username", `%${query}%`);
      console.log(response)
      setUsers(response.data);
      
     
  };
  useEffect(() => {
    if (query === "")  return;
    else{
         searchProfile();
        
    }
     
    
  }, [query]);
  
  console.log(users, "users")

  const handlePro = (userId)=>{
  //  const userId = users.map((user)=>{ user.id})

    router.push(`/profile/${userId}`);
  }
  
  return (
    <div className="flex min-h-screen flex-col items-center bg-neutral-50 px-4 py-8">
      <div className="w-full max-w-[470px]">
        <h1 className="mb-4 text-xl font-semibold text-neutral-900">Search</h1>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
          <Input
            placeholder="search"
            type="text"
            value={query}
            onChange={(e) => handleQuery(e)}
            className="h-10 rounded-lg border-neutral-300 bg-neutral-100 pl-9 text-sm placeholder:text-neutral-500 focus-visible:ring-1 focus-visible:ring-neutral-400"
          />
        </div>

        <div className="mt-4 flex flex-col">
          {users.map((user)=>{
            return(
                <div key={user.id}>
                  <Button
                    variant="ghost"
                    onClick={()=>handlePro(user.id)}
                    className="flex h-auto w-full items-center justify-start gap-3 rounded-lg px-3 py-2 hover:bg-neutral-100"
                  >
                    <Avatar className="h-11 w-11 ring-2 ring-pink-500 ring-offset-2">
                      <AvatarImage src={user.profileImage} />
                      <AvatarFallback className="bg-neutral-200 text-xs font-semibold uppercase text-neutral-700">
                        {user.username.slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>

                    <div className="text-sm font-semibold text-neutral-900">{user.username} </div>
                    {/* <div className="textcolor-0">{user.id}</div> */}
                   
                  </Button>
                </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
export default search;