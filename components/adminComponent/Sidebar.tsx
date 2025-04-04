"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Users, FileText, Settings, MessageSquare, ClipboardPlus, Newspaper } from "lucide-react";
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
      name: "Blog",
      href: "/admin/blog",
      icon: <Newspaper className="h-5 w-5" />,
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
