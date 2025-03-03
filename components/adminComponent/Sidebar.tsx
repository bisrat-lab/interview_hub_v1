"use client";

// import { adminSidebarLinks } from "@/constants";
// import { cn } from "@/lib/utils";
// import { UserButton, useUser } from "@clerk/nextjs";

// import Image from "next/image";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import React from "react";

// const Sidebar = () => {
//   const { isSignedIn, user, isLoaded } = useUser()
//   const pathName = usePathname();

//   return (
//     <div className="sticky left-0 top-0 flex h-dvh flex-col justify-between bg-white dark:bg-gray-800 px-5 pb-5 pt-10 ">
//       <div>
//         <div className="flex flex-row items-center gap-2 border-b border-solid border-primary-admin/20 pb-10 max-md:justify-center ">
//           <h1 className="text-2xl font-semibold text-primary-admin max-md:hidden">
//             Interview Hunter
//           </h1>
//         </div>
//         <div className=" mt-10 flex flex-col gap-5">
//           {adminSidebarLinks.map((link) => {
//             const isSelected =
//               (link.route !== "/admin" &&
//                 pathName.includes(link.route) &&
//                 link.route.length > 1) ||
//               pathName === link.route;
//             return (
//               <Link href={link.route} key={link.route} className="">
//                 <div
//                   className={cn(
//                     "flex flex-row items-center w-full gap-2 rounded-lg px-5 py-3.5 max-md:justify-center",
//                     isSelected && "bg-red-600 shadow-md"
//                   )}
//                 >
//                   <div className=" relative size-5">
//                     <Image
//                       src={link.image}
//                       alt="icon"
//                       fill
//                       className={`${
//                         isSelected ? "brightness-0 invert" : ""
//                       } object-contain`}
//                     />
//                   </div>
//                   <p
//                     className={cn(
//                       "text-base font-medium max-md:hidden",
//                       isSelected ? "text-white" : "text-blac"
//                     )}
//                   >
//                     {link.text}
//                   </p>
//                 </div>
//               </Link>
//             );
//           })}
//         </div>
//       </div>
//       <div className="my-8 flex w-fit md:w-full flex-row   items-center gap-2 rounded-full border border-light-400 px-2 py-2 shadow-sm max-md:px-2">
//               <UserButton/>
//               <p className=" pl-2 capitalize font-semibold hidden md:block">{user?.username}</p>
//       </div>
//     </div>
//   );
// };

// export default Sidebar;

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Users, FileText, Settings, MessageSquare, ClipboardPlus } from "lucide-react";
import { cn } from "@/lib/utils";

import { UserButton, useUser } from "@clerk/nextjs";

const Sidebar = () => {
  const { isSignedIn, user, isLoaded } = useUser();
  const pathname = usePathname();

  const navLinks = [
    {
      name: "Dashboard",
      href: "/admin",
      icon: <Home className="h-5 w-5" />,
    },
    {
      name: "Users",
      href: "/admin/users",
      icon: <Users className="h-5 w-5" />,
    },
    {
      name: "Interviews",
      href: "/admin/interview",
      icon: <FileText className="h-5 w-5" />,
    },
    {
      name: "Posts",
      href: "/admin/posts",
      icon: <ClipboardPlus className="h-5 w-5" />,
    },
    {
      name: "Messages",
      href: "/admin/messages",
      icon: <MessageSquare className="h-5 w-5" />,
    },
    {
      name: "Settings",
      href: "/admin/settings",
      icon: <Settings className="h-5 w-5" />,
    },
  ];

  return (
    <aside className="md:w-60 w-20  sticky left-0 top-0 z-20  h-dvh flex justify-between flex-col border-r bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 ">
      <div className="flex h-16 items-center border-b px-6">
        <Link href="/admin" className="text-lg font-semibold max-md:hidden">
          AdminHub
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 justify-between ">
        
          <ul className="space-y-1">
            {navLinks.map((link) => {
                    const isSelected =
                    (link.href !== "/admin" &&
                    pathname.includes(link.href) &&
                      link.href.length > 1) ||
                      pathname === link.href;
                    return (
                      <li key={link.name}>
                      <Link
                        href={link.href}
                        className={cn(
                          "flex items-center gap-3 rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                          isSelected
                            ? "bg-primary text-primary-foreground"
                            : "text-muted-foreground"
                        )}
                      >
                        {link.icon}
                        <span className=" max-md:hidden">{link.name}</span>
                      </Link>
                    </li>
                    )
            }
             
             
            )}
          </ul>

     
      </nav>
          <div className="md:mx-4 mx-6 p-2 flex my-8 items-center border rounded-full gap-2">
            <UserButton />
            <p className="  capitalize font-semibold hidden md:block">
              {user?.username}
            </p>
          </div>
    </aside>
  );
};

export default Sidebar;
