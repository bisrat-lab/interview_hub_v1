import Footer from '@/components/Footer/Footer';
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
      <main id="main-content">
        {children}
      </main>
      <Footer/>
    </div>
  );
}
