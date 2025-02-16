import React from 'react'

const AuthLayout = ({
    children,
  }: Readonly<{
    children: React.ReactNode;
  }>) => {
  return (
    <div >
         <div className="min-h-screen flex flex-col justify-center items-center">
         {children}

         </div>
    </div>
  )
}

export default AuthLayout