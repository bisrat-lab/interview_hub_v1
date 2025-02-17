import Navbar from '@/components/NavBar/Navbar';
import { getCurrentUserRole } from '@/lib/clerk/getCurentRole';


export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  
  const { role } = await getCurrentUserRole();

  return (
    <div>
      <Navbar role={role as string} />
      <main className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}
