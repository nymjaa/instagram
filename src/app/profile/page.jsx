// "use client";

// import { useRouter } from "next/navigation";
// import { supabaseClient } from "../../../lib/supabase";
// import { useEffect, useState } from "react";


// const profile = ()=>{
//     const supabase = supabaseClient();
//     const router = useRouter();

    
//     const [userInfo, setUserInfo] = useState([]);
//     const [currentUserId, setCurrentUserId]= useState();
    

    
//     const getCurrentUserId =async ()=>{
//         const response = await supabase.auth.getUser()
//         setCurrentUserId(response.data.user.id)
     
//     }
   
//  console.log(currentUserId, "das")
//     const GetUserInfo = async () =>{
//         const response = await supabase.from("profiles").select("*").eq("id", currentUserId);
//         setUserInfo(response.data)

//     }
//     useEffect(()=>{
//         GetUserInfo();
//         getCurrentUserId();

//     }, []);
//     console.log(userInfo)
//     const handleBio=()=>{
        
//     }
//     return(
//         <div>
//             <input placeholder="bio" name="bio" onClick={handleBio}/>
//             <input  type="file" name="image"/>
//         </div>
//     )
  

// };
// export default profile;