"use client";
import { useUser } from '@clerk/nextjs'
import React from 'react'
import { ThemeToggle } from '../ThemeToggle';

const Header = () => {

    const { isSignedIn, user, isLoaded } = useUser()
  return (
    <header className='flex lg:items-end items-center justify-between lg:flex-row flex-col gap-5 sm:mb-10 mb-5 '>
        <div className=''>
                <h2 className=' capitalize text-2xl font-semibold  '> <span>Welcome: </span>{user?.username}</h2>
                <p className=' text-base '>Monitor all of your user and Interview Question</p>
        </div>
        <ThemeToggle />
    </header>
  )
}

export default Header