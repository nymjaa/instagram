
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { supabaseClient } from "../../../lib/supabase";
import { useState } from "react";
import { toast } from "@/components/ui/toast"

const Login = () => {
  const router = useRouter();
  const supabase = supabaseClient();

  const [userInfo, setUserInfo] = useState([
    {
      email: "",
      password: "",
    },
  ]);

  const handleUserInfo = (event) => {
    if (event.target.name === "email") {
      setUserInfo({ ...userInfo, email: event.target.value });
    } else if (event.target.name === "password") {
      setUserInfo({ ...userInfo, password: event.target.value });
    }
  };
  const login = async () => {
    const response = await supabase.auth.signInWithPassword({
      email: userInfo.email,
      password: userInfo.password,
    });
    router.push(`/home`)

    console.log(response, "ddd");
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-neutral-50 px-4 py-8">
      <Card className="w-full max-w-[350px] rounded-none border border-neutral-300 bg-white shadow-none">
        <CardContent className="flex flex-col items-center px-10 pb-8 pt-10">
          <h1
            className="mb-8 text-4xl font-semibold italic tracking-tight text-neutral-900"
            style={{ fontFamily: "'Billabong', 'Brush Script MT', cursive" }}
          >
            Instagram
          </h1>

          <div className="flex w-full flex-col gap-2">
            <Input
              className="h-9 rounded-sm border-neutral-300 bg-neutral-50 text-xs placeholder:text-neutral-500 focus-visible:ring-1 focus-visible:ring-neutral-400"
              placeholder="email"
              onChange={(e) => handleUserInfo(e)}
              name="email"
              value={userInfo.email}
            />
            <Input
              className="h-9 rounded-sm border-neutral-300 bg-neutral-50 text-xs placeholder:text-neutral-500 focus-visible:ring-1 focus-visible:ring-neutral-400"
              type="password"
              placeholder="password"
              onChange={(e) => handleUserInfo(e)}
              value={userInfo.password}
              name="password"
            />

            <Button
              className="mt-3 h-8 w-full rounded-lg bg-[#0095f6] text-sm font-semibold text-white hover:bg-[#1877f2]"
              onClick={login}

            >
              Log in
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="w-full max-w-[350px] rounded-none border border-neutral-300 bg-white shadow-none">
        <CardContent className="flex items-center justify-center gap-1 px-0 py-5">
          <span className="text-sm text-neutral-900">Don't have an account?</span>
          <Button
            variant="link"
            className="h-auto p-0 text-sm font-semibold text-[#0095f6] hover:no-underline"
            onClick={() => router.push(`/sign-up`)}
          >
            Sign up
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};
export default Login;

//hervee profile-d useriin medeelel bhq bol toast medegdeed orhyg horiglo
