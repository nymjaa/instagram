"use client";

import { useParams, useRouter } from "next/navigation";
import { use, useEffect, useState } from "react";
import { supabaseClient } from "../../../../lib/supabase";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { House } from "@/components/icons/house";
import { Settings } from "@/components/icons/settings";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const Profile = () => {
  const supabase = supabaseClient();
  const router = useRouter();
  const params = useParams();
  const userId = params.userId;

  const [profile, setProfile] = useState([]);
  const [posts, setPosts] = useState([]);
  const [followers, setFollowers] = useState([]);
  const [following, setFollowing] = useState([]);
  const [currentId, setCurrentId] = useState("");
  const [changing, setChanging] = useState({
    bio: "",
    username: "",
    profileImage: "",
  });

  const getInfo = async () => {
    const response = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single();

    // .single() ni object bolj butsaadg
    //tiimees object-yg array-d oroono
    setProfile([response.data]);
    // setChanging(Boolean(response.data.bio && response.data.username && response.data.profileImage)) ;
  };
  console.log(changing, "chan");
  console.log(profile, "profile");
  useEffect(() => {
    getInfo();
    getPosts();
    getFollowers();
    getUserId();
  }, []);

  const getPosts = async () => {
    const response = await supabase
      .from("posts")
      .select("*")
      .eq("userId", userId);
    setPosts(response.data);
  };
  console.log(posts, "post");
  const goPost = (postId) => {
    router.push(`/post/${postId}`);
  };
  const getFollowers = async () => {
    const response = await supabase
      .from("follow")
      .select("followedId , followingId")
      .or(`followingId.eq.${userId}, followedId.eq.${userId}`);
    setFollowing(response.data.filter((f) => f.followingId === userId));
    setFollowers(response.data.filter((f) => f.followedId === userId));
  };

  console.log(followers, "fol");
  const getUserId = async () => {
    const response = await supabase.auth.getUser();

    setCurrentId(response.data.user.id);
  };

  const isFollowing = followers.some(
    (follower) => follower.followingId === currentId,
  );

  console.log(following, "following");
  console.log(followers, "followers");

  // some ni bolhooroo functs dotor haij bga ym maani baihyn bol true butsaadg//

  const handleFollow = async (value) => {
    if (isFollowing) {
      const response = await supabase
        .from("follow")
        .delete()
        .eq("followingId", currentId)
        .eq("followedId", userId);
    } else {
      const response = await supabase.from("follow").insert({
        followedId: userId,
        followingId: currentId,
        accepted: true,
      });
    }
    getFollowers();
  };
  const isMe = currentId === userId;

  const handleChange = async () => {
    const response = await supabase
      .from("profiles")
      .update({ username: changing.username, bio: changing.bio })
      //  {} ened ehleed oorchloh baganaa bicheed dragaar ni oorchlsn punktsee bichne
      .eq("id", userId);
    getInfo();
  };

  return (
    <div className="flex min-h-screen flex-col items-center gap-4 bg-neutral-50 px-4 py-8">
      {profile.map((pro) => {
        return (
          <div key={pro.id} className="w-full max-w-[470px]">
            <Card className="flex w-full flex-row items-start gap-6 rounded-xl border border-neutral-300 bg-white p-6 shadow-none">
              <Avatar className="h-24 w-24 shrink-0 ring-2 ring-pink-500 ring-offset-2">
                <AvatarImage src={pro.profileImage} className="object-cover" />
                <AvatarFallback className="bg-neutral-200 text-xl font-semibold uppercase text-neutral-700">
                  {pro.username.slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              <div className="flex min-w-0 flex-1 flex-col gap-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="truncate text-xl font-semibold text-neutral-900">
                    {pro.username}
                  </div>

                  {isMe ? (
                    <div>
                      <Dialog>
                        <DialogTrigger>Settings</DialogTrigger>
                        <DialogContent>
                          <input
                            onChange={(e) =>
                              setChanging({
                                ...changing,
                                username: e.target.value,
                              })
                            }
                            placeholder="name"
                            type="text"
                            value={changing.username}
                          />
                          <input
                            placeholder="bio"
                            value={changing.bio}
                            type="text"
                            onChange={(e) =>
                              setChanging({ ...changing, bio: e.target.value })
                            }
                          />
                          <input
                            onChange={(e) =>
                              setChanging({
                                ...changing,
                                profileImage: e.target.value,
                              })
                            }
                            type="file"
                          />
                          <button onClick={handleChange}>update</button>
                        </DialogContent>
                      </Dialog>
                    </div>
                  ) : (
                    <Button
                      onClick={handleFollow}
                      className="h-8 rounded-lg bg-[#0095f6] px-5 text-sm font-semibold text-white hover:bg-[#1877f2]"
                    >
                      {isFollowing ? "unfollow" : "follow"}
                    </Button>
                  )}
                </div>
                <div className="flex items-center gap-6 text-sm text-neutral-900">
                  <div>
                    <span className="font-semibold">{posts?.length}</span>{" "}
                    <span className="text-neutral-500">posts</span>
                  </div>
                  <div>
                    <span className="font-semibold">{followers.length}</span>{" "}
                    <span className="text-neutral-500">followers</span>
                  </div>
                  <div>
                    <span className="font-semibold">{following.length}</span>{" "}
                    <span className="text-neutral-500">following</span>
                  </div>
                </div>
                <div className="text-sm text-neutral-600">{pro.bio}</div>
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
          {posts.map((post) => {
            return (
              <div
                key={post.id}
                className="aspect-square overflow-hidden bg-neutral-100"
              >
                <button
                  onClick={() => goPost(post.id)}
                  className="block h-full w-full cursor-pointer"
                >
                  <img
                    src={post.url}
                    className="h-full w-full object-cover transition hover:opacity-90"
                  />
                </button>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
};

export default Profile;
