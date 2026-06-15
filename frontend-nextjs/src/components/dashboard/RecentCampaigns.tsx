"use client";

import { useQuery } from "@tanstack/react-query";
import { getRecentCampaigns } from "@/services/api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Megaphone,
  Plus,
  Clock,
} from "lucide-react";
import Link from "next/link";

export default function RecentCampaigns() {
  const {
    data: campaigns = [],
    isLoading,
  } = useQuery({
    queryKey: ["recent-campaigns"],
    queryFn: getRecentCampaigns,
  });

  const getStatusVariant = (status: string) => {
    switch (status?.toUpperCase()) {
      case "ACTIVE":
      case "RUNNING":
        return "default";

      case "COMPLETED":
        return "secondary";

      case "FAILED":
        return "destructive";

      default:
        return "outline";
    }
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-card/50 p-6 backdrop-blur-xl">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold">
            Recent Campaigns
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            {campaigns.length} campaigns tracked
          </p>
        </div>

        <Button asChild>
          <Link href="/campaigns">
            <Plus className="mr-2 h-4 w-4" />
            New Campaign
          </Link>
        </Button>
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="mt-6 space-y-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-16 animate-pulse rounded-xl bg-white/5"
            />
          ))}
        </div>
      )}

      {/* Table */}
      {!isLoading && campaigns.length > 0 && (
        <div className="mt-6 overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10 text-left text-sm text-muted-foreground">
                <th className="pb-4">Campaign</th>
                <th className="pb-4">Channel</th>
                <th className="pb-4">Status</th>
                <th className="pb-4">Created</th>
              </tr>
            </thead>

            <tbody>
              {campaigns.map((campaign: any) => (
                <tr
                  key={campaign.id}
                  className="border-b border-white/5 transition hover:bg-white/[0.02]"
                >
                  <td className="py-4 font-medium">
                    {campaign.name}
                  </td>

                  <td className="text-muted-foreground">
                    {campaign.channel}
                  </td>

                  <td>
                    <Badge
                      variant={getStatusVariant(
                        campaign.status
                      )}
                    >
                      {campaign.status}
                    </Badge>
                  </td>

                  <td className="text-sm text-muted-foreground">
                    {campaign.createdAt
                      ? new Date(
                          campaign.createdAt
                        ).toLocaleDateString()
                      : "--"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Empty State */}
      {!isLoading && campaigns.length === 0 && (
        <div className="mt-10 flex flex-col items-center justify-center text-center">
          <div className="rounded-2xl bg-violet-500/10 p-4">
            <Megaphone className="h-8 w-8 text-violet-400" />
          </div>

          <h3 className="mt-4 text-lg font-medium">
            No campaigns yet
          </h3>

          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            Create your first AI-powered campaign and
            start engaging customers.
          </p>

          <Button asChild className="mt-5">
            <Link href="/campaigns">
              <Plus className="mr-2 h-4 w-4" />
              Create Campaign
            </Link>
          </Button>
        </div>
      )}

      {/* Footer */}
      {!isLoading && campaigns.length > 0 && (
        <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="h-4 w-4" />
          Updated in real-time from CRM service
        </div>
      )}
    </div>
  );
}