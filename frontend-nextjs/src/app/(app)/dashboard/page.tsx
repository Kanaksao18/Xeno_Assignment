// src/app/(app)/dashboard/page.tsx

import DashboardStats from "@/components/dashboard/DashboardStats";
import RecentCampaigns from "@/components/dashboard/RecentCampaigns";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold">
          Dashboard
        </h1>

        <p className="mt-2 text-muted-foreground">
          AI-powered shopper marketing overview
        </p>
      </div>

      <DashboardStats />

      <RecentCampaigns />
    </div>
  );
}