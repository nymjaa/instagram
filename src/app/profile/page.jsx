"use client";

import { useRouter } from "next/navigation";
import { supabaseClient } from "../../../lib/supabase";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

const profile = ()=>{
    const supabase = supabaseClient();
    const router = useRouter();
    const params = useParams();

    const [userInfo, setUserInfo] = useState([]);
    const [id, setId]= useState();

    useEffect(()=>{
        GetUserInfo();
        getId
       

    }, []);
    const getId = async ()=>{
        const con = await supabase.from("profiles").select();
       console.log(data)

    }
    //  console.log(id, "ad")
 
    const GetUserInfo = async () =>{
        const response = await supabase.from("profiles").select("*");

        setUserInfo(response.data)




        
    }
    const handleBio=()=>{
        
    }
    return(
        <div>
            <input placeholder="bio" name="bio" onClick={handleBio}/>
            <input  type="file" name="image"/>
        </div>
    )
  

};
export default profile;