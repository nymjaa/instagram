"use client"

import { useParams, useRouter } from "next/navigation";
import { supabaseClient } from "../../../../lib/supabase";
import { useEffect, useState } from "react";

const post =()=>{
    const router = useRouter();
    const supabase = supabaseClient();
    const params = useParams();
    const postId = params.postId;
    

    const [postInfo, setPostInfo] = useState([]);

    useEffect(()=>{
        getPost();
    }, []);

    const getPost = async ()=>{
        const {data}= await supabase.from("posts").select("*").eq("id", postId);
       setPostInfo(data)

    }
   console.log(postInfo) 
    
    return(
        <div>
            {postInfo.map((post)=>{
                return(
                    <div>
                        <img src={post.url}/>


                    </div>
                )
            })}

            
        </div>
    )
};
export default post;
