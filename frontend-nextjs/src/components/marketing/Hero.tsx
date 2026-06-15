"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import HeroDashboard from "./HeroDashboard";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >

          <div className="inline-flex items-center rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
            ✨ AI-Powered Shopper Marketing Platform
          </div>

          <h1 className="mx-auto mt-8 max-w-5xl text-5xl font-bold tracking-tight md:text-7xl">
            Launch Smarter
            <span className="block bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              Campaigns With AI
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-lg text-muted-foreground md:text-xl">
            ReachAI helps brands find the right audience,
            generate personalized messages, launch campaigns,
            and track performance using AI.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
  <Button
    asChild
    size="lg"
    className="h-12 px-8 text-base"
  >
    <Link href="/dashboard">
      Launch Dashboard
    </Link>
  </Button>

  <Button
    asChild
    size="lg"
    variant="outline"
    className="h-12 px-8 text-base"
  >
    <Link href="/campaigns">
      Try AI Campaigns
    </Link>
  </Button>
</div>
          <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            <span>✓ AI Audience Builder</span>
            <span>✓ Multi-Channel Campaigns</span>
            <span>✓ Real-Time Analytics</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.2,
          }}
        >
          <HeroDashboard />
        </motion.div>

      </div>
    </section>
  );
}