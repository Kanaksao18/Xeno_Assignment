import {
  Users,
  Sparkles,
  Send,
} from "lucide-react";

const steps = [
  {
    title: "Describe Goal",
    description:
      "Tell AI what you want to achieve.",
    icon: Sparkles,
  },
  {
    title: "AI Finds Audience",
    description:
      "Automatically segment customers.",
    icon: Users,
  },
  {
    title: "Launch Campaign",
    description:
      "Generate and send personalized messages.",
    icon: Send,
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how"
      className="py-24"
    >
      <div className="mx-auto max-w-6xl px-6">

        <h2 className="text-center text-4xl font-bold">
          How It Works
        </h2>

        <p className="mt-4 text-center text-muted-foreground">
          Launch campaigns in minutes using AI.
        </p>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="rounded-3xl border border-white/10 bg-card/50 p-8 backdrop-blur-xl"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10">
                  <Icon className="h-7 w-7 text-violet-400" />
                </div>

                <div className="mb-2 text-sm text-violet-400">
                  Step {index + 1}
                </div>

                <h3 className="text-xl font-semibold">
                  {step.title}
                </h3>

                <p className="mt-3 text-muted-foreground">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}