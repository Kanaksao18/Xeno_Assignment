"use client";

import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Activity, CheckCircle2, Eye, MailCheck, MousePointerClick, Send, ShoppingBag, XCircle } from "lucide-react";
import { getAnalytics, getAnalyticsInsights } from "@/services/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const colors = ["#8b5cf6", "#06b6d4", "#22c55e", "#f59e0b", "#ef4444"];

export default function AnalyticsPage() {
  const [mounted, setMounted] = useState(false);
  const { data } = useQuery({
    queryKey: ["analytics"],
    queryFn: getAnalytics,
  });
  const { data: insights } = useQuery({
    queryKey: ["analytics-insights"],
    queryFn: getAnalyticsInsights,
  });

  const metrics = [
    { label: "Sent", value: data?.sent ?? 0, icon: Send },
    { label: "Delivered", value: data?.delivered ?? 0, icon: CheckCircle2 },
    { label: "Opened", value: data?.opened ?? 0, icon: MailCheck },
    { label: "Read", value: data?.read ?? 0, icon: Eye },
    { label: "Clicked", value: data?.clicked ?? 0, icon: MousePointerClick },
    { label: "Converted", value: data?.converted ?? 0, icon: ShoppingBag },
    { label: "Failed", value: data?.failed ?? 0, icon: XCircle },
  ];

  const chartData = metrics.map((metric) => ({
    name: metric.label,
    value: metric.value,
  }));

  const lineData = [
    { name: "Mon", delivered: Math.round((data?.delivered ?? 0) * 0.2), clicked: Math.round((data?.clicked ?? 0) * 0.1) },
    { name: "Tue", delivered: Math.round((data?.delivered ?? 0) * 0.36), clicked: Math.round((data?.clicked ?? 0) * 0.22) },
    { name: "Wed", delivered: Math.round((data?.delivered ?? 0) * 0.58), clicked: Math.round((data?.clicked ?? 0) * 0.44) },
    { name: "Thu", delivered: Math.round((data?.delivered ?? 0) * 0.76), clicked: Math.round((data?.clicked ?? 0) * 0.68) },
    { name: "Fri", delivered: data?.delivered ?? 0, clicked: data?.clicked ?? 0 },
  ];

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold">Campaign Analytics</h1>
        <p className="mt-2 text-muted-foreground">
          Delivery performance, engagement funnel, and AI next steps.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <Card key={metric.label} className="border-white/10 bg-card/50">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Icon className="h-4 w-4" />
                  {metric.label}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-semibold">
                  {metric.value.toLocaleString()}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <Card className="border-white/10 bg-card/50 xl:col-span-2">
          <CardHeader>
            <CardTitle>Funnel</CardTitle>
          </CardHeader>
          <CardContent className="h-80">
            {mounted && (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                  <XAxis dataKey="name" stroke="#a1a1aa" />
                  <YAxis stroke="#a1a1aa" />
                  <Tooltip contentStyle={{ background: "#121212", border: "1px solid rgba(255,255,255,0.1)" }} />
                  <Bar dataKey="value" radius={[8, 8, 0, 0]} fill="#8b5cf6" />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card className="border-white/10 bg-card/50">
          <CardHeader>
            <CardTitle>Channel Mix</CardTitle>
          </CardHeader>
          <CardContent className="h-80">
            {mounted && (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={chartData.slice(1)} dataKey="value" nameKey="name" innerRadius={60} outerRadius={100}>
                    {chartData.slice(1).map((entry, index) => (
                      <Cell key={entry.name} fill={colors[index]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: "#121212", border: "1px solid rgba(255,255,255,0.1)" }} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <Card className="border-white/10 bg-card/50 xl:col-span-2">
          <CardHeader>
            <CardTitle>Engagement Trend</CardTitle>
          </CardHeader>
          <CardContent className="h-72">
            {mounted && (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={lineData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                  <XAxis dataKey="name" stroke="#a1a1aa" />
                  <YAxis stroke="#a1a1aa" />
                  <Tooltip contentStyle={{ background: "#121212", border: "1px solid rgba(255,255,255,0.1)" }} />
                  <Area type="monotone" dataKey="delivered" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.18} />
                  <Area type="monotone" dataKey="clicked" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.22} />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card className="border-white/10 bg-card/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-violet-400" />
              AI Insights
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground">
            <p>
              Best performing channel:{" "}
              <span className="text-foreground">
                {insights?.bestPerformingChannel ?? "--"}
              </span>
            </p>
            <p>
              Suggested next campaign:{" "}
              <span className="text-foreground">
                {insights?.suggestedNextCampaign ?? "--"}
              </span>
            </p>
            <div className="space-y-2">
              {(insights?.recommendations ?? []).map((item) => (
                <p key={item} className="rounded-xl border border-white/10 p-3">
                  {item}
                </p>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
