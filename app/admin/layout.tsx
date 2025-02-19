import Header from "@/components/adminComponent/Header";
import Sidebar from "@/components/adminComponent/Sidebar";




const AdminLayout = async({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {


  

  return (
    <main className=" flex min-h-screen w-full flex-row">
      <Sidebar/>
      <div className="flex w-[calc(100%-264px)] flex-1 flex-col bg-slate-100 dark:bg-neutral-950 p-4 xs:p-10 ">
        <div className=" border-b ">
        <Header/>

        </div>
        {children}
      </div>
    </main>
  );
};

export default AdminLayout;
