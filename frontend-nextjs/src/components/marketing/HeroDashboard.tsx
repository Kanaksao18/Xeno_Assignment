// src/components/marketing/HeroDashboard.tsx

import {
  Users,
  Send,
  TrendingUp,
  Sparkles,
} from "lucide-react";

export default function HeroDashboard() {
  return (
    <div className="mx-auto mt-16 max-w-5xl">
      <div className="rounded-3xl border border-white/10 bg-card/50 backdrop-blur-xl p-6 shadow-2xl">

        <div className="grid gap-4 md:grid-cols-4">

          <div className="rounded-2xl border p-4">
            <Users className="mb-3 h-6 w-6" />
            <p className="text-sm text-muted-foreground">
              Customers
            </p>
            <h3 className="text-2xl font-bold">
              12,548
            </h3>
          </div>

          <div className="rounded-2xl border p-4">
            <Send className="mb-3 h-6 w-6" />
            <p className="text-sm text-muted-foreground">
              Campaigns
            </p>
            <h3 className="text-2xl font-bold">
              48
            </h3>
          </div>

          <div className="rounded-2xl border p-4">
            <TrendingUp className="mb-3 h-6 w-6" />
            <p className="text-sm text-muted-foreground">
              Open Rate
            </p>
            <h3 className="text-2xl font-bold">
              74%
            </h3>
          </div>

          <div className="rounded-2xl border p-4">
            <Sparkles className="mb-3 h-6 w-6" />
            <p className="text-sm text-muted-foreground">
              AI Score
            </p>
            <h3 className="text-2xl font-bold">
              96%
            </h3>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border p-5">
          <p className="text-sm text-muted-foreground">
            AI Campaign Agent
          </p>

          <div className="mt-4 rounded-xl bg-muted/50 p-4">
            Bring back customers who haven't purchased
            in 60 days and spent over ₹5000.
          </div>

          <div className="mt-4 rounded-xl border border-violet-500/20 bg-violet-500/10 p-4">
            <p className="font-semibold">
              Suggested Audience
            </p>

            <p className="mt-2 text-muted-foreground">
              1,245 inactive high-value customers
            </p>

            <p className="mt-4 font-semibold">
              Suggested Message
            </p>

            <p className="mt-2 text-muted-foreground">
              Hey {"{name}"}, we miss you! Enjoy
              20% OFF your next order.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}