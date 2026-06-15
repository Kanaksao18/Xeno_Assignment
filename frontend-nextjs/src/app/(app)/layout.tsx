// src/app/(app)/layout.tsx

import AppSidebar from "@/components/dashboard/AppSidebar";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <AppSidebar />

      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  );
}