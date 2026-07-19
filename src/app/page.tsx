"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function SplashPage() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/login");
    }, 2500);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#090909]">
      <div className="text-center">

        {/* Logo */}
        <h1 className="text-7xl font-black tracking-[0.25em] text-[#FF4336] animate-pulse">
          REDLUMB
        </h1>

        <p className="mt-6 text-lg uppercase tracking-[0.4em] text-neutral-400">
          Operating System
        </p>

        {/* Loading Animation */}
        <div className="mt-12 flex justify-center gap-3">
          <span className="h-3 w-3 animate-bounce rounded-full bg-[#FF4336]" />
          <span
            className="h-3 w-3 animate-bounce rounded-full bg-[#FF4336]"
            style={{ animationDelay: "0.2s" }}
          />
          <span
            className="h-3 w-3 animate-bounce rounded-full bg-[#FF4336]"
            style={{ animationDelay: "0.4s" }}
          />
        </div>

        <p className="mt-10 text-sm text-neutral-500">
          Initializing REDLUMB OS...
        </p>

        <p className="mt-2 text-xs text-neutral-600">
          Prototype v0.1
        </p>

      </div>
    </main>
  );
}