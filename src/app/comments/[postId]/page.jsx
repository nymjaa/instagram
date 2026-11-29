"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { supabaseClient } from "../../../../lib/supabase";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { compareAsc, format, formatDistanceToNowStrict } from "date-fns";
import { ChevronLeft } from 'lucide-react';
const comments = () => {
  const router = useRouter();
  const supabase = supabaseClient();
  const params = useParams();
  const postId = params.postId;

  const [infos, setInfos] = useState([]);
  const [comment, setComment] = useState("");
  const [caption , setCaption] = useState("");

  const getComment = async () => {
    const response = await supabase
      .from("comments")
      .insert({ comment: comment, postId: postId });
  };
  const getCom = async () => {
    const com = await supabase
      .from("comments")
      .select("*, profiles(profileImage, username)")
      .eq("postId", postId);
       
        setInfos(com.data);

    
  };
  const getCaption = async ()=>{
    const {data, error} = await supabase.from("posts").select("*").eq( "id", postId);
      setCaption(data[0].caption)
  }

  useEffect(() => {
    getCom();
    getCaption();
  }, []);

  const backHome=()=>{
    router.push(`/home`)
  }
  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-50 px-4 py-8">
      <Card className="flex h-[600px] w-full max-w-[470px] flex-col gap-0 overflow-hidden rounded-xl border border-neutral-300 bg-white p-0 shadow-none">
       <div className="relative flex items-center justify-center border-b border-neutral-300 py-3">
  <ChevronLeft
    onClick={(backHome)}
    className="absolute left-3 h-6 w-6 cursor-pointer text-neutral-900 hover:text-neutral-500"
  />
  <span className="text-sm font-semibold text-neutral-900">Comments</span>
</div>
    <div className="border-b border-neutral-200 px-4 py-3 text-sm text-neutral-900">
  {caption}
</div>
       

        <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-4">
          {infos.map((info) => {
            return (
              <div key={info.id} className="flex items-start gap-3">
                <Avatar className="h-8 w-8">
                    <AvatarImage src={info.profiles.profileImage}/>
                    <AvatarFallback className="bg-neutral-200 text-xs font-semibold uppercase text-neutral-700">{info.profiles.username.slice(0,2)}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <div className="text-sm text-neutral-900">
                    <span className="mr-2 font-semibold">{info.profiles.username}</span>
                    <span>{info.comment}</span>
                  </div>
                  <div className="mt-1 text-xs text-neutral-500">{formatDistanceToNowStrict(info.created_at, {addSuffix: true})} </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center gap-2 border-t border-neutral-300 px-3 py-2">
          <Input
            placeholder="write it"
            onChange={(e) => setComment(e.target.value)}
            className="h-9 flex-1 rounded-full border-neutral-300 bg-neutral-50 px-4 text-sm placeholder:text-neutral-500 focus-visible:ring-1 focus-visible:ring-neutral-400"
          />
          <Button
            variant="ghost"
            onClick={getComment}
            className="h-9 px-2 text-sm font-semibold text-[#0095f6] hover:bg-transparent hover:text-[#00376b]"
          >
            submit
          </Button>
        </div>
      </Card>
    </div>
  );
};
export default comments;