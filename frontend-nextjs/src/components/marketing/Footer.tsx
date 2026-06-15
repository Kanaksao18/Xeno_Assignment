// src/components/marketing/Footer.tsx

import Link from "next/link";
import {  Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background/50 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-6 py-14">

        <div className="grid gap-10 md:grid-cols-4">

          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold">
              ReachAI
            </h3>

            <p className="mt-3 text-sm text-muted-foreground">
              AI-powered CRM platform for customer engagement,
              campaign automation, and analytics.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-semibold">
              Product
            </h4>

            <div className="mt-4 flex flex-col gap-2 text-sm text-muted-foreground">
              <Link href="/dashboard">Dashboard</Link>
              <Link href="/campaigns">Campaigns</Link>
              <Link href="/segments">Segments</Link>
              <Link href="/analytics">Analytics</Link>
            </div>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold">
              Resources
            </h4>

            <div className="mt-4 flex flex-col gap-2 text-sm text-muted-foreground">
              <Link href="/">Documentation</Link>
              <Link href="/">API Reference</Link>
              <Link href="/">Support</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold">
              Connect
            </h4>

            <div className="mt-4 flex gap-4 text-muted-foreground">
      

              <Link href="mailto:hello@reachai.com">
                <Mail className="h-5 w-5 hover:text-foreground transition" />
              </Link>
            </div>
          </div>

        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} ReachAI • Built for Xeno Engineering Assignment • Powered by AI
        </div>

      </div>
    </footer>
  );
}