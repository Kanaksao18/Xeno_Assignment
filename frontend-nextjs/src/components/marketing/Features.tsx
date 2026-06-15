// src/components/marketing/Features.tsx

import {
  Sparkles,
  Users,
  Send,
  BarChart3,
} from "lucide-react";

const features = [
  {
    title: "AI Audience Builder",
    description:
      "Find customers using natural language.",
    icon: Users,
  },
  {
    title: "AI Campaign Generator",
    description:
      "Generate personalized campaigns instantly.",
    icon: Sparkles,
  },
  {
    title: "Multi Channel Delivery",
    description:
      "WhatsApp, SMS, Email and RCS.",
    icon: Send,
  },
  {
    title: "Analytics",
    description:
      "Track opens, clicks and conversions.",
    icon: BarChart3,
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="py-24"
    >
      <div className="mx-auto max-w-7xl px-6">

        <h2 className="text-center text-4xl font-bold">
          Everything You Need
        </h2>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-2xl border p-6"
              >
                <Icon className="h-10 w-10" />

                <h3 className="mt-4 text-xl font-semibold">
                  {feature.title}
                </h3>

                <p className="mt-2 text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}