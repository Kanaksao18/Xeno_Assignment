"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50">
      <div className="mx-auto max-w-7xl px-6 pt-4">
        <nav className="flex h-16 items-center justify-between rounded-2xl border border-white/10 bg-black/30 px-6 backdrop-blur-xl">

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-r from-violet-500 to-cyan-500">
              <Sparkles className="h-5 w-5 text-white" />
            </div>

            <span className="text-xl font-bold">
              ReachAI
            </span>
          </Link>

          {/* Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#features"
              className="text-sm text-muted-foreground transition hover:text-white"
            >
              Features
            </a>

            <a
              href="#how"
              className="text-sm text-muted-foreground transition hover:text-white"
            >
              How It Works
            </a>

            <a
              href="#pricing"
              className="text-sm text-muted-foreground transition hover:text-white"
            >
              Pricing
            </a>
          </div>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              className="hidden md:flex"
            >
              Login
            </Button>

            <Button className="bg-gradient-to-r from-violet-600 to-cyan-600 hover:opacity-90">
              Get Started
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}