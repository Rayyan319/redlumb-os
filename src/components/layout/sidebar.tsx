"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  {
    name: "Dashboard",
    href: "/dashboard",
  },
  {
    name: "Companies",
    href: "/company",
  },
  {
    name: "Tasks",
    href: "/tasks",
  },
  {
    name: "Chat",
    href: "/chat",
  },
  {
    name: "Calendar",
    href: "/calendar",
  },
  {
    name: "Reports",
    href: "/reports",
  },
  {
    name: "Settings",
    href: "/settings",
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-72 flex-col border-r border-neutral-800 bg-[#111111]">

      {/* Logo */}
      <div className="border-b border-neutral-800 p-8">
        <h1 className="text-3xl font-black tracking-wider text-[#FF4336]">
          REDLUMB
        </h1>

        <p className="mt-2 text-xs uppercase tracking-[0.25em] text-neutral-500">
          Operating System
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 p-5">
        {menuItems.map((item) => {
          const active = pathname === item.href;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`block rounded-lg px-4 py-3 transition ${
                active
                  ? "bg-[#FF4336] font-semibold text-white"
                  : "text-neutral-400 hover:bg-neutral-800 hover:text-white"
              }`}
            >
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-neutral-800 p-5">
        <p className="text-sm text-neutral-500">
          REDLUMB OS
        </p>

        <p className="mt-1 text-xs text-neutral-600">
          Prototype v0.1
        </p>
      </div>

    </aside>
  );
}