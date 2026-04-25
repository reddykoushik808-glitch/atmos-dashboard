import { Sidebar } from "@/components/layout/sidebar";
import { TopHeader } from "@/components/layout/top-header";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto grid min-h-screen w-full max-w-[1600px] grid-cols-1 gap-5 px-4 pb-6 pt-5 lg:grid-cols-[280px_1fr] lg:px-6">
      <Sidebar />
      <main className="pb-4">
        <TopHeader />
        {children}
      </main>
    </div>
  );
}
