"use client";

import { adminSidebarLinks } from "@/constants";
import { cn } from "@/lib/utils";
import { UserButton, useUser } from "@clerk/nextjs";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const Sidebar = () => {
  const { isSignedIn, user, isLoaded } = useUser()
  const pathName = usePathname();
  return (
    <div className="sticky left-0 top-0 flex h-dvh flex-col justify-between bg-white dark:bg-gray-800 px-5 pb-5 pt-10 ">
      <div>
        <div className="flex flex-row items-center gap-2 border-b border-solid border-primary-admin/20 pb-10 max-md:justify-center ">
          <h1 className="text-2xl font-semibold text-primary-admin max-md:hidden">
            Interview Hunter
          </h1>
        </div>
        <div className=" mt-10 flex flex-col gap-5">
          {adminSidebarLinks.map((link) => {
            const isSelected =
              (link.route !== "/admin" &&
                pathName.includes(link.route) &&
                link.route.length > 1) ||
              pathName === link.route;
            return (
              <Link href={link.route} key={link.route} className="">
                <div
                  className={cn(
                    "flex flex-row items-center w-full gap-2 rounded-lg px-5 py-3.5 max-md:justify-center",
                    isSelected && "bg-red-600 shadow-md"
                  )}
                >
                  <div className=" relative size-5">
                    <Image
                      src={link.image}
                      alt="icon"
                      fill
                      className={`${
                        isSelected ? "brightness-0 invert" : ""
                      } object-contain`}
                    />
                  </div>
                  <p
                    className={cn(
                      "text-base font-medium max-md:hidden",
                      isSelected ? "text-white" : "text-blac"
                    )}
                  >
                    {link.text}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
      <div className="my-8 flex w-fit md:w-full flex-row   items-center gap-2 rounded-full border border-light-400 px-2 py-2 shadow-sm max-md:px-2">
              <UserButton/>
              <p className=" pl-2 capitalize font-semibold hidden md:block">{user?.username}</p>
      </div>
    </div>
  );
};

export default Sidebar;
