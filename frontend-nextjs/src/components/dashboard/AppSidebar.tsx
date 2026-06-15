// src/components/dashboard/AppSidebar.tsx

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Megaphone,
  Users,
  BarChart3,
  Home,
  Sparkles,
  ChevronRight,
} from "lucide-react";

const items = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Campaigns",
    href: "/campaigns",
    icon: Megaphone,
  },
  {
    title: "Segments",
    href: "/segments",
    icon: Users,
  },
  {
    title: "Analytics",
    href: "/analytics",
    icon: BarChart3,
  },
];

export default function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-72 flex-col border-r border-white/10 bg-card/40 backdrop-blur-xl">
      
      {/* Logo */}
      <div className="border-b border-white/10 p-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-600">
            <Sparkles className="h-5 w-5 text-white" />
          </div>

          <div>
            <h2 className="text-xl font-bold">
              ReachAI
            </h2>

            <p className="text-xs text-muted-foreground">
              AI-Native CRM
            </p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <div className="flex-1 p-4">
        <p className="mb-4 px-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Navigation
        </p>

        <div className="space-y-2">
          {items.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group flex items-center justify-between rounded-xl px-4 py-3 transition-all ${
                  active
                    ? "bg-violet-600 text-white shadow-lg"
                    : "hover:bg-white/5"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="h-5 w-5" />
                  <span>{item.title}</span>
                </div>

                <ChevronRight
                  className={`h-4 w-4 transition ${
                    active
                      ? "opacity-100"
                      : "opacity-0 group-hover:opacity-100"
                  }`}
                />
              </Link>
            );
          })}
        </div>

        {/* Quick Action */}
        <div className="mt-8 rounded-2xl border border-violet-500/20 bg-violet-500/10 p-4">
          <p className="font-medium">
            AI Campaign Agent
          </p>

          <p className="mt-1 text-sm text-muted-foreground">
            Generate high-converting campaigns in seconds.
          </p>

          <Link
            href="/campaigns"
            className="mt-3 inline-flex text-sm font-medium text-violet-400"
          >
            Create Campaign →
          </Link>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-white/10 p-4">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-xl px-4 py-3 text-muted-foreground transition hover:bg-white/5 hover:text-foreground"
        >
          <Home className="h-5 w-5" />
          Back to Website
        </Link>

        <div className="mt-4 rounded-xl border border-white/10 p-3">
          <p className="text-sm font-medium">
            Demo Workspace
          </p>

          <p className="text-xs text-muted-foreground">
            Xeno Assignment Build
          </p>
        </div>
      </div>
    </aside>
  );
}