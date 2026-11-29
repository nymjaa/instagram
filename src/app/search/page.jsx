"use client";

import { useRouter } from "next/navigation";
import { supabaseClient } from "../../../lib/supabase";
import { useEffect, useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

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
      console.log("query working");
    }
     
    
  }, [query]);
  console.log(users, "users")
  return (
    <div>
      <input
        placeholder="search"
        type="text"
        value={query}
        onChange={(e) => handleQuery(e)}
      />
      
      {users.map((user)=>{
        return(
            <div>
                <Avatar className="h-8 w-8 ring-2 ring-pink-500 ring-offset-2">
                <AvatarImage src={user.profileImage} />
                <AvatarFallback className="bg-neutral-200 text-xs font-semibold uppercase text-neutral-700">
                  {user.username.slice(0, 2)}
                </AvatarFallback>
              </Avatar>

                <div>{user.username} </div>
            </div>
            
        );
      })}

    
    </div>
  );
};
export default search;
