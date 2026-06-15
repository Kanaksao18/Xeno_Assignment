"use client";

import { useQuery } from "@tanstack/react-query";
import {
  Users,
  Send,
  TrendingUp,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

import { getAnalytics } from "@/services/api";

export default function DashboardStats() {
  const { data, isLoading } = useQuery({
    queryKey: ["analytics"],
    queryFn: getAnalytics,
  });

  const sent = data?.sent ?? 0;
  const delivered = data?.delivered ?? 0;
  const opened = data?.opened ?? 0;
  const clicked = data?.clicked ?? 0;
  const failed = data?.failed ?? 0;

  const openRate =
    delivered > 0
      ? Math.round((opened / delivered) * 100)
      : 0;

  const aiScore =
    delivered > 0
      ? Math.min(
          100,
          Math.round(
            ((opened + clicked) /
              delivered) *
              100
          )
        )
      : 0;

  const stats = [
    {
      title: "Customers Reached",
      value: sent.toLocaleString(),
      icon: Users,
      trend: "+12%",
    },
    {
      title: "Delivered",
      value: delivered.toLocaleString(),
      icon: Send,
      trend: "+8%",
    },
    {
      title: "Open Rate",
      value: `${openRate}%`,
      icon: TrendingUp,
      trend: "+5%",
    },
    {
      title: "AI Score",
      value: `${aiScore}%`,
      icon: Sparkles,
      trend: "Excellent",
    },
  ];

  if (isLoading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="h-36 animate-pulse rounded-2xl border border-white/10 bg-card/50"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
  key={stat.title}
  className="group rounded-3xl border border-white/10 bg-card/50 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/30"
>
  <div className="flex items-center justify-between">
    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10">
      <Icon className="h-6 w-6 text-violet-400" />
    </div>

    <div className="flex items-center gap-1 text-xs text-emerald-400">
      <ArrowUpRight className="h-3 w-3" />
      {stat.trend}
    </div>
  </div>

  <p className="mt-5 text-sm text-muted-foreground">
    {stat.title}
  </p>

  <h3 className="mt-2 text-3xl font-bold tracking-tight">
    {stat.value}
  </h3>
</div>
        );
      })}
    </div>
  );
}