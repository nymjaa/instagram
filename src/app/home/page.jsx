"use client";

import { useState, useEffect } from "react";
import { supabaseClient } from "../../../lib/supabase";
import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card } from "@/components/ui/card";
import { Heart, MessageCircle, Send, Bookmark } from "lucide-react";
import { compareAsc, format, formatDistanceToNowStrict } from "date-fns";


const home = () => {
  const supabase = supabaseClient();
  const router = useRouter();

  const [info, setInfo] = useState([]);

  useEffect(() => {
    getPost();
  }, []);

  const getPost = async () => {
    const response = await supabase.from("posts").select("*, profiles(profileImage, username)");
    setInfo(response.data);
    console.log(response.data)
};
console.log(info, "zsd");

const goComment=(postId)=>{
  router.push(`/comments/${postId}`)
}
  if(info.length === 0) return 'empty'
  return (
    <div className="flex min-h-screen flex-col items-center gap-6 bg-neutral-50 px-4 py-8">
      {info.map((post ) => {
        return (
          <Card
            key={ post.id}
            className="w-full max-w-[470px] gap-0 overflow-hidden rounded-none border border-neutral-300 bg-white p-0 shadow-none"
          >
            <div className="flex items-center gap-3 px-3 py-3">
             
                  <Avatar className="h-8 w-8 ring-2 ring-pink-500 ring-offset-2">
                    <AvatarImage src={post.profiles.profileImage}/>
                    <AvatarFallback className="bg-neutral-200 text-xs font-semibold uppercase text-neutral-700">{post.profiles.username.slice(0,2)}</AvatarFallback>
                  </Avatar>
                  <div className="text-sm font-semibold text-neutral-900">{post.profiles.username}</div>
                  <div className="text-sm text-neutral-500">• {formatDistanceToNowStrict(post.created_at, {addSuffix: true})} </div>
               
            </div>
            <img
              src={post.url}
              alt={post.caption}
              className="aspect-square w-full border-y border-neutral-200 bg-neutral-100 object-cover"
            />
            <div className="flex items-center gap-4 px-3 pt-3">
              <Heart className="h-6 w-6 cursor-pointer text-neutral-900 hover:text-neutral-500" />
              <MessageCircle onClick={()=>goComment(post.id)}  className="h-6 w-6 cursor-pointer text-neutral-900 hover:text-neutral-500" />
              <Send className="h-6 w-6 cursor-pointer text-neutral-900 hover:text-neutral-500" />
              <Bookmark className="ml-auto h-6 w-6 cursor-pointer text-neutral-900 hover:text-neutral-500" />
            </div>
            <div className="px-3 pb-4 pt-2 text-sm text-neutral-900">
              <span className="mr-1 font-semibold">{post.profiles.username}</span>
              {post.caption}
            </div>
          </Card>
          
        );
      },)}
    </div>
  );
};
export default home;