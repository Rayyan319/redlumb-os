"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin() {
    setLoading(true);
    setError("");

    // Login with Supabase Auth
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    const user = data.user;

    if (!user) {
      setError("Authentication failed.");
      setLoading(false);
      return;
    }

    console.log("Logged in user:", user.id);

    // Fetch user profile from users table
    const { data: profile, error: profileError } = await supabase
      .from("users")
      .select("*")
      .eq("auth_id", user.id)
      .single();

    console.log("Profile:", profile);
    console.log("Profile Error:", profileError);

    if (profileError || !profile) {
      setError("User profile not found.");
      setLoading(false);
      return;
    }

    // Redirect based on role
    switch (profile.role) {
      case "CEO":
        router.push("/dashboard");
        break;

      case "Manager":
        router.push("/dashboard");
        break;

      case "Employee":
        router.push("/employee");
        break;

      default:
        setError("Invalid user role.");
        setLoading(false);
        return;
    }

    setLoading(false);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#090909] px-6">
      <div className="w-full max-w-md rounded-2xl border border-neutral-800 bg-[#111111] p-10 shadow-2xl">

        <div className="mb-10 text-center">
          <h1 className="text-5xl font-black tracking-wider text-[#FF4336]">
            REDLUMB
          </h1>

          <p className="mt-3 text-sm uppercase tracking-[0.3em] text-neutral-400">
            Internal Operating System
          </p>
        </div>


        <div className="mb-5">
          <label className="mb-2 block text-sm text-neutral-300">
            Company Email
          </label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-3 text-white outline-none focus:border-[#FF4336]"
          />
        </div>


        <div className="mb-6">
          <label className="mb-2 block text-sm text-neutral-300">
            Password
          </label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border border-neutral-700 bg-neutral-900 px-4 py-3 text-white outline-none focus:border-[#FF4336]"
          />
        </div>


        {error && (
          <p className="mb-4 text-sm text-red-500">
            {error}
          </p>
        )}


        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full rounded-lg bg-[#FF4336] py-3 font-semibold text-white transition hover:bg-[#E6392D] disabled:opacity-50"
        >
          {loading ? "Signing In..." : "Sign In"}
        </button>


        <p className="mt-8 text-center text-xs text-neutral-500">
          REDLUMB OS
        </p>

      </div>
    </main>
  );
}