// src/components/shared/BackgroundGradient.tsx

export default function BackgroundGradient() {
  return (
    <>
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-violet-500/20 blur-[140px]" />
        <div className="absolute right-1/4 top-32 h-96 w-96 rounded-full bg-cyan-500/20 blur-[140px]" />
      </div>
    </>
  );
}