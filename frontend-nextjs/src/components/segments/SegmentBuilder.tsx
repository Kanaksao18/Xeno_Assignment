"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";

import {
  Sparkles,
  Brain,
  Users,
  MapPin,
  IndianRupee,
  Clock,
  Wand2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

import {
  generateSegment,
  SegmentGeneration,
} from "@/services/api";

const examples = [
  "Customers who spent more than ₹5000 and haven't ordered in 60 days",
  "VIP customers from Mumbai",
  "Customers inactive for 90 days",
  "High spenders who purchased in last 30 days",
];

export default function SegmentBuilder() {
  const [prompt, setPrompt] = useState(
    "Customers who spent more than ₹5000 and haven't ordered in 60 days"
  );

  const mutation = useMutation<
    SegmentGeneration,
    Error,
    string
  >({
    mutationFn: generateSegment,
  });

  const segment = mutation.data;

  return (
    <div className="mx-auto max-w-6xl">

      <div className="rounded-3xl border border-white/10 bg-card/50 p-8 backdrop-blur-xl">

        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-cyan-500/10 p-3">
            <Brain className="h-6 w-6 text-cyan-400" />
          </div>

          <div>
            <h1 className="text-4xl font-bold">
              AI Segment Builder
            </h1>

            <p className="text-muted-foreground">
              Transform natural language into customer audiences.
            </p>
          </div>
        </div>

        {/* AI Badge */}
        <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300">
          <Sparkles className="h-4 w-4" />
          AI Audience Intelligence Engine
        </div>

        {/* Input */}
        <div className="mt-8">
          <label className="text-sm font-medium">
            Describe your audience
          </label>

          <Textarea
            value={prompt}
            onChange={(e) =>
              setPrompt(e.target.value)
            }
            className="mt-2 min-h-[180px] resize-none rounded-2xl bg-background/50"
            placeholder="Customers who spent more than ₹5000 and haven't ordered in 60 days"
          />
        </div>

        {/* Examples */}
        <div className="mt-4 flex flex-wrap gap-2">
          {examples.map((example) => (
            <button
              key={example}
              onClick={() => setPrompt(example)}
              className="rounded-full border border-white/10 px-3 py-1 text-sm text-muted-foreground transition hover:bg-white/5 hover:text-foreground"
            >
              {example}
            </button>
          ))}
        </div>

        {/* Generate Button */}
        <div className="mt-8 flex justify-center">
          <div className="relative">

            <div className="absolute inset-0 rounded-2xl bg-cyan-500/30 blur-2xl" />

            <Button
              size="lg"
              onClick={() =>
                mutation.mutate(prompt)
              }
              disabled={
                mutation.isPending ||
                prompt.trim().length === 0
              }
              className="
                relative
                min-w-[280px]
                gap-2
                rounded-2xl
                bg-gradient-to-r
                from-cyan-500
                via-violet-600
                to-purple-600
                px-8
                py-6
                text-base
                font-semibold
                shadow-lg
                shadow-cyan-500/30
                transition-all
                duration-300
                hover:scale-105
              "
            >
              {mutation.isPending ? (
                <>
                  <Sparkles className="h-5 w-5 animate-spin" />
                  AI Parsing...
                </>
              ) : (
                <>
                  <Wand2 className="h-5 w-5" />
                  Generate AI Segment
                </>
              )}
            </Button>

          </div>
        </div>

        {/* Error */}
        {mutation.isError && (
          <div className="mt-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
            Could not generate segment.
            Ensure crm-service is running on
            localhost:8080.
          </div>
        )}

        {/* Result */}
        {segment && (
          <div className="mt-10 rounded-3xl border border-white/10 bg-background/30 p-8">

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-cyan-500/10 p-3">
                <Brain className="h-5 w-5 text-cyan-400" />
              </div>

              <div>
                <h2 className="text-2xl font-semibold">
                  AI Segment Analysis
                </h2>

                <p className="text-sm text-muted-foreground">
                  Natural language translated into audience rules
                </p>
              </div>
            </div>

            {/* KPI Cards */}
            <div className="mt-8 grid gap-4 md:grid-cols-4">

              <div className="rounded-2xl border border-white/10 p-5">
                <IndianRupee className="mb-3 h-6 w-6 text-emerald-400" />

                <p className="text-sm text-muted-foreground">
                  Minimum Spend
                </p>

                <h3 className="mt-2 text-2xl font-bold">
                  ₹{segment.minSpend || 0}
                </h3>
              </div>

              <div className="rounded-2xl border border-white/10 p-5">
                <Clock className="mb-3 h-6 w-6 text-orange-400" />

                <p className="text-sm text-muted-foreground">
                  Inactive Days
                </p>

                <h3 className="mt-2 text-2xl font-bold">
                  {segment.inactiveDays || 0}
                </h3>
              </div>

              <div className="rounded-2xl border border-white/10 p-5">
                <MapPin className="mb-3 h-6 w-6 text-cyan-400" />

                <p className="text-sm text-muted-foreground">
                  City
                </p>

                <h3 className="mt-2 text-2xl font-bold">
                  {segment.city || "Any"}
                </h3>
              </div>

              <div className="rounded-2xl border border-white/10 p-5">
                <Users className="mb-3 h-6 w-6 text-violet-400" />

                <p className="text-sm text-muted-foreground">
                  AI Confidence
                </p>

                <h3 className="mt-2 text-2xl font-bold">
                  95%
                </h3>
              </div>

            </div>

            {/* Segment Name */}
            <div className="mt-8">
              <p className="font-semibold">
                Segment Name
              </p>

              <Badge className="mt-3">
                {segment.segmentName}
              </Badge>
            </div>

            {/* Rules Summary */}
            <div className="mt-8 rounded-2xl border border-white/10 p-5">
              <h3 className="font-semibold">
                Parsed Audience Rules
              </h3>

              <ul className="mt-4 space-y-2 text-muted-foreground">
                <li>
                  • Minimum Spend: ₹
                  {segment.minSpend || 0}
                </li>

                <li>
                  • Inactive for{" "}
                  {segment.inactiveDays || 0} days
                </li>

                <li>
                  • City:{" "}
                  {segment.city || "Any Location"}
                </li>
              </ul>
            </div>

            {/* Reasoning */}
            <div className="mt-8 rounded-2xl border border-white/10 p-5">
              <h3 className="font-semibold">
                AI Reasoning
              </h3>

              <p className="mt-3 leading-7 text-muted-foreground">
                {segment.reasoning}
              </p>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}