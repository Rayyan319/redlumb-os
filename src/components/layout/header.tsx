"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type HeaderProps = {
  title: string;
  subtitle?: string;
};

export default function Header({
  title,
  subtitle,
}: HeaderProps) {

  const router = useRouter();

  const [profile, setProfile] = useState<any>(null);


  useEffect(() => {

    async function getUserProfile() {

      const {
        data: { user },
      } = await supabase.auth.getUser();


      if (!user) return;


      const { data, error } = await supabase
        .from("users")
        .select("*")
        .eq("auth_id", user.id)
        .single();


      if (error) {
        console.log("Profile error:", error);
        return;
      }


      setProfile(data);
    }


    getUserProfile();

  }, []);



  const handleLogout = async () => {

    await supabase.auth.signOut();

    router.push("/");

  };



  const initials = profile?.name
    ? profile.name
        .split(" ")
        .map((word:string) => word[0])
        .join("")
    : "U";



  return (
    <header className="flex h-20 items-center justify-between border-b border-neutral-800 bg-[#111111] px-8">

      {/* Left Section */}
      <div>
        <h1 className="text-2xl font-bold text-white">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-1 text-sm text-neutral-400">
            {subtitle}
          </p>
        )}

      </div>



      {/* Right Section */}
      <div className="flex items-center gap-4">


        <button 
          className="rounded-lg border border-neutral-700 px-4 py-2 text-sm text-neutral-300 transition hover:border-[#FF4336] hover:text-white"
        >
          Notifications
        </button>



        <div className="flex items-center gap-3">


          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FF4336] font-bold text-white">
            {initials}
          </div>



          <div className="hidden md:block">

            <p className="font-medium text-white">
              {profile?.full_name || "Loading..."}
            </p>


            <p className="text-sm text-neutral-400">
              {profile?.role || ""}
            </p>

          </div>


        </div>



        <button
          onClick={handleLogout}
          className="rounded-lg bg-[#FF4336] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#E6392D]"
        >
          Logout
        </button>


      </div>

    </header>
  );
}