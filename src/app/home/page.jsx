"use client";

import { useState, useEffect } from "react";
import { supabaseClient } from "../../../lib/supabase";
import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Heart, MessageCircle, Send, Bookmark } from "lucide-react";
import { compareAsc, format, formatDistanceToNowStrict } from "date-fns";
import { Search } from 'lucide-react';

const home = () => {
  const supabase = supabaseClient();
  const router = useRouter();

  const [info, setInfo] = useState([]);
  const [currentId, setCurrentId] = useState(null);

  useEffect(() => {
    getPost();
    getUserId();
  }, []);

  const getPost = async () => {
    const response = await supabase
      .from("posts")
      .select(
        "*, profiles(profileImage, username) , comments(count), like(userId)",
      );
    setInfo(response.data);
  };
  const getUserId = async () => {
    const response = await supabase.auth.getUser();
    setCurrentId(response.data.user.id);
  };

  const toggleLike = async (postId, likedUserIds) => {
    // console.log(postId, "onClick");
    // console.log(likedUserIds, "liked");
    const mainUserId = likedUserIds.map((user) => user.userId);
    const isLiked = mainUserId.includes(currentId);
    // console.log(mainUserId, "userId");

    if (isLiked) {
      const response = await supabase
        .from("like")
        .delete()
        .eq("userId", currentId, "postId", postId);
      console.log("delete");
    } else {
      const response = await supabase.from("like").insert({ postId, postId });
      console.log("response");
    }
    getPost(); 
    // ene hesegt zaaval refreshdej bga funktsee dahij duudh ystoi ugu bol idgaa oruulsn oruulaagq ni hadgalagdaaq bga
  };

  const goComment = (postId) => {
    router.push(`/comments/${postId}`);
  };
  const goSearch = ()=>{
    router.push(`/search`)
  }
  if (info.length === 0) return "empty";
  return (
    <div>
      <Card>
        <Search onClick={()=>goSearch()}/>
      </Card>
         <div className="flex min-h-screen flex-col items-center gap-6 bg-neutral-50 px-4 py-8">
      {info.map((post) => {
        return (
        

          <Card
            key={post.id}
            className="w-full max-w-[470px] gap-0 overflow-hidden rounded-none border border-neutral-300 bg-white p-0 shadow-none"
          >
            <div className="flex items-center gap-3 px-3 py-3">
              <Avatar className="h-8 w-8 ring-2 ring-pink-500 ring-offset-2">
                <AvatarImage src={post.profiles.profileImage} />
                <AvatarFallback className="bg-neutral-200 text-xs font-semibold uppercase text-neutral-700">
                  {post.profiles.username.slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              <div className="text-sm font-semibold text-neutral-900">
                {post.profiles.username}
              </div>
              <div className="text-sm text-neutral-500">
                •{" "}
                {formatDistanceToNowStrict(post.created_at, {
                  addSuffix: true,
                })}{" "}
              </div>
            </div>
            <img
              src={post.url}
              alt={post.caption}
              className="aspect-square w-full border-y border-neutral-200 bg-neutral-100 object-cover"
            />
            <div className="flex items-center gap-4 px-3 pt-3">
             
              <Heart
                onClick={() => toggleLike(post.id, post.like)}
                className="h-6 w-6 cursor-pointer text-neutral-900 hover:text-neutral-500 "
                fill={post.like.map((user) => user.userId).includes(currentId) ? 'red' : 'white'}
                strokeWidth={1.75}
              />
              <div>{post.like.length }</div>
              <MessageCircle
                onClick={() => goComment(post.id)}
                className="h-6 w-6 cursor-pointer text-neutral-900 hover:text-neutral-500"
              />
              <div>{post.comments[0].count}</div>
              <Send className="h-6 w-6 cursor-pointer text-neutral-900 hover:text-neutral-500" />
              <Bookmark className="ml-auto h-6 w-6 cursor-pointer text-neutral-900 hover:text-neutral-500" />
            </div>
            <div className="px-3 pb-4 pt-2 text-sm text-neutral-900">
              <span className="mr-1 font-semibold">
                {post.profiles.username}
              </span>
              {post.caption}
            </div>
          </Card>
        );
      })}
    </div>
    </div>
 
  );
};
export default home;
