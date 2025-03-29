

import Header from "@/components/adminComponent/Header";
import Sidebar from "@/components/adminComponent/Sidebar";
import { Toaster } from "@/components/ui/toaster";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: {
    default: "DevVlt Admin Dashboard",
    template: "%s | DevVlt Admin",
  },
  description: "Admin panel for managing DevVlt content and user contributions.",
  robots: "noindex, nofollow", // Prevent search engine indexing
};

const AdminLayout = async ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <main className="flex min-h-screen w-full flex-row bg-background">
      <Sidebar />

      <div className="flex flex-1 flex-col overflow-hidden w-[calc(100%-264px)]">

        <div className="stick top-0 z-10 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <Header />
        </div>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto xs:p-4 md:p-4 lg:p-4">
          {children}
        </div>
      </div>

      {/* Toast Notifications */}
      <Toaster />
    </main>
  );
};

export default AdminLayout;
