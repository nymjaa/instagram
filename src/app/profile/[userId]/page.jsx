"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { supabaseClient } from "../../../../lib/supabase";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const Profile = () => {
  const supabase = supabaseClient();
  const router = useRouter();
  const params = useParams();
  const userId = params.userId;

  const [profile, setProfile] = useState([]);
  const [posts , setPosts] = useState([]);

  const getInfo = async () => {
    const response = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      
    setProfile(response.data);
  };
console.log(profile)
  useEffect(() => {
    getInfo();
    getPosts();
  }, []);

  const getPosts = async ()=>{
    const response = await supabase.from("posts").select("*").eq("userId" , userId);
    setPosts(response.data)
  }
const goPost=(postId)=>{
router.push(`/post/${postId}`)
}


  return (
    <div className="flex min-h-screen flex-col items-center gap-4 bg-neutral-50 px-4 py-8">
      {profile.map((pro) => {
        return (
          <div key={pro.id} className="w-full max-w-[470px]">
            <Card className="flex w-full flex-row items-center gap-6 rounded-xl border border-neutral-300 bg-white p-6 shadow-none">
              <Avatar className="h-24 w-24 shrink-0 ring-2 ring-pink-500 ring-offset-2">
                <AvatarImage src={pro.profileImage} className="object-cover" />
                <AvatarFallback className="bg-neutral-200 text-xl font-semibold uppercase text-neutral-700">
                  {pro.username.slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              <div className="flex min-w-0 flex-col gap-1">
                <div className="truncate text-xl font-semibold text-neutral-900">
                  {pro.username}
                </div>
                <div className="text-sm text-neutral-600">
                  {pro.bio}
                </div>
                <div className="mt-1 text-sm text-neutral-900">
                  <span className="font-semibold">{posts.length}</span>{" "}
                  <span className="text-neutral-500">posts</span>
                </div>
              </div>
             
            </Card>
          </div>
        );
      })}
      <Card className="w-full max-w-[470px] gap-0 overflow-hidden rounded-xl border border-neutral-300 bg-white p-0 shadow-none">
         <div className="border-b border-neutral-300 py-3 text-center text-xs font-semibold uppercase tracking-widest text-neutral-900">
           Posts
         </div>
         <div className="grid grid-cols-3 gap-0.5">
                {posts.map((post)=>{
                    return(
                        <div className="aspect-square overflow-hidden bg-neutral-100">
                            <button onClick={()=>goPost(post.id)}>
                              <img src={post.url} className="h-full w-full object-cover transition hover:opacity-90"/>   
                            </button>
                           

                        </div>
                    )
                })}

              </div>
      </Card>
    </div>
  );
};
export default Profile;