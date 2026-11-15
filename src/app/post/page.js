"use client";

import { useState } from "react";
import { supabaseClient } from "../../../lib/supabase";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useRouter } from "next/navigation";

const post = () => {
  const [file, setFile] = useState(null);
  const [caption, setCaption] = useState("");
  const [imageUrl, setImageUrl] = useState(null);
  const supabase = supabaseClient();
  const router = useRouter();
 
  const handleFile = async (e) => {
    setFile(e.target.file);

    const response = await supabase.storage
      .from("insta")
      .upload(`images/${e.target.files[0].name}`, e.target.files[0]);

    const {data} = await supabase.storage
      .from("insta")
      .getPublicUrl(`images/${e.target.files[0].name}`);

   

    setImageUrl(data.publicUrl);
  };

  const handleCaption = (e) => setCaption(e.target.value);

  const handlePost = async () => {
    const posttt = await supabase.from("posts").insert({
      caption: caption,
      url: imageUrl,


    });
   router.push(`/home`)


  };
  

  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-50 px-4 py-8">
      <Card className="w-full max-w-[420px] overflow-hidden rounded-xl border border-neutral-300 bg-white shadow-none">
        <div className="border-b border-neutral-300 py-3 text-center text-sm font-semibold text-neutral-900">
          Create new post
        </div>

        <CardContent className="flex flex-col gap-4 p-4">
          <div className="flex flex-col gap-4">
            <Input
              type="file"
              onChange={(e) => handleFile(e)}
              className="cursor-pointer rounded-sm border-neutral-300 bg-neutral-50 text-xs file:mr-3 file:rounded-md file:border-0 file:bg-[#0095f6] file:px-3 file:text-xs file:font-semibold file:text-white"
            />

            <div className="flex aspect-square w-full items-center justify-center overflow-hidden rounded-sm border border-neutral-200 bg-neutral-100">
              <img
                src={imageUrl}
                alt="Uploaded"
                width={300}
                className="h-full w-full object-cover"
              />
            </div>

            <Textarea
              onChange={(e) => handleCaption(e)}
              placeholder="Write a caption..."
              className="min-h-[90px] resize-none rounded-sm border-neutral-300 bg-neutral-50 text-sm placeholder:text-neutral-500 focus-visible:ring-1 focus-visible:ring-neutral-400"
            />

            <Button
              onClick={handlePost}
              className="h-9 w-full rounded-lg bg-[#0095f6] text-sm font-semibold text-white hover:bg-[#1877f2]"
            >
              Post
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
export default post;