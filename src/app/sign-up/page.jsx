"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useState } from "react";
import { supabaseClient } from "../../../lib/supabase";
import { useRouter } from "next/navigation";
import { toast } from "@/components/ui/toast";

const signUp = () => {
  const supabase = supabaseClient();
  const router = useRouter();

  const [userInfo, setUserInfo] = useState([
    {
      email: "",
      password: "",
      username: "",
    },
  ]);

  const handleUserInfo = (event) => {
    if (event.target.name === "email") {
      setUserInfo({ ...userInfo, email: event.target.value });
    }
     if (event.target.name === "password") {
      setUserInfo({ ...userInfo, password: event.target.value });
    } if (event.target.name === "username") {
      setUserInfo({ ...userInfo, username: event.target.value });
    }
  };
  const signup = async () => {
  const response = await supabase.auth.signUp({
      email: userInfo.email,
      password: userInfo.password,
    });
    
      toast.add({
      title: "Welcome",
      description: "user created",
    });
    const userId = response.data.user.id;

    const pro = await supabase.from("profiles").insert({
      id: userId,
      username: userInfo.username,
    });

   
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-neutral-50 px-4 py-8">
      <Card className="w-full max-w-[350px] rounded-none border border-neutral-300 bg-white shadow-none">
        <CardContent className="flex flex-col items-center px-10 pb-8 pt-10">
          <h1
            className="mb-3 text-4xl font-semibold italic tracking-tight text-neutral-900"
            style={{ fontFamily: "'Billabong', 'Brush Script MT', cursive" }}
          >
            Instagram
          </h1>
          <p className="mb-5 text-center text-base font-semibold text-neutral-500">
            Sign up to see photos and videos from your friends.
          </p>

          <div className="flex w-full flex-col gap-2">
            <Input
              className="h-9 rounded-sm border-neutral-300 bg-neutral-50 text-xs placeholder:text-neutral-500 focus-visible:ring-1 focus-visible:ring-neutral-400"
              placeholder="email"
              name="email"
              onChange={(e) => handleUserInfo(e)}
              value={userInfo.email}
            />
            <Input
              className="h-9 rounded-sm border-neutral-300 bg-neutral-50 text-xs placeholder:text-neutral-500 focus-visible:ring-1 focus-visible:ring-neutral-400"
              type="password"
              placeholder="password"
              name="password"
              onChange={(e) => handleUserInfo(e)}
              value={userInfo.password}
            />
            <Input
              className="h-9 rounded-sm border-neutral-300 bg-neutral-50 text-xs placeholder:text-neutral-500 focus-visible:ring-1 focus-visible:ring-neutral-400"
              placeholder="username"
              name="username"
              onChange={(e) => handleUserInfo(e)}
              value={userInfo.username}
            />

            <p className="my-3 text-center text-xs text-neutral-500">
              By signing up, you agree to our Terms, Privacy Policy and Cookies
              Policy.
            </p>

            <Button
              className="h-8 w-full rounded-lg bg-[#0095f6] text-sm font-semibold text-white hover:bg-[#1877f2]"
              onClick={signup}
            >
              Sign up
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="w-full max-w-[350px] rounded-none border border-neutral-300 bg-white shadow-none">
        <CardContent className="flex items-center justify-center gap-1 px-0 py-5">
          <span className="text-sm text-neutral-900">Have an account?</span>
          <Button
            variant="link"
            className="h-auto p-0 text-sm font-semibold text-[#0095f6] hover:no-underline"
            onClick={() => router.push(`/login`)}
          >
            Login
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};
export default signUp;