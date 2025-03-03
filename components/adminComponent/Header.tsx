 "use client";
// import { useUser } from '@clerk/nextjs'
// import React from 'react'
// import { ThemeToggle } from '../ThemeToggle';

// const Header = () => {

//     const { isSignedIn, user, isLoaded } = useUser()
//   return (
//     <header className='flex lg:items-end items-center justify-between lg:flex-row flex-col gap-5 sm:mb-10 mb-5 '>
//         <div className=''>
//                 <h2 className=' capitalize text-2xl font-semibold  '> <span>Welcome: </span>{user?.username}</h2>
//                 <p className=' text-base '>Monitor all of your user and Interview Question</p>
//         </div>
//         <ThemeToggle />
//     </header>
//   )
// }

// export default Header



import { useUser } from "@clerk/nextjs";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "../ThemeToggle";

const Header = () => {
  const { isSignedIn, user, isLoaded } = useUser();

  return (
    <header className="flex h-16 items-center justify-between px-6">
      <div>
        <h2 className="text-xl font-semibold capitalize">
          Welcome, {user?.username}
        </h2>
        <p className="text-sm text-muted-foreground">
          Monitor all of your users and interview questions
        </p>
      </div>

      <div className="flex items-center gap-4">
        <Input
          type="search"
          placeholder="Search..."
          className="w-48 sm:w-64"
        />
        <ThemeToggle />
      </div>
    </header>
  );
};

export default Header;