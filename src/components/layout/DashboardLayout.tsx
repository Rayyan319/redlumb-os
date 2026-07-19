import Sidebar from "./sidebar";
import Header from "./header";

type DashboardLayoutProps = {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
};

export default function DashboardLayout({
  title,
  subtitle,
  children,
}: DashboardLayoutProps) {
  return (
    <main className="flex min-h-screen bg-[#090909] text-white">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        <Header title={title} subtitle={subtitle} />

        <div className="flex-1 overflow-auto p-8">
          {children}
        </div>
      </div>
    </main>
  );
}