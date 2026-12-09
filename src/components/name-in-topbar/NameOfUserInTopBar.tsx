"use client";
import { User, UserRoundPlus,  LogOut } from 'lucide-react'
import { signOut, useSession } from 'next-auth/react';
import Link from "next/link";
import React from 'react'
import { Spinner } from '../ui/spinner';
import { Button } from '../ui/button';

export default  function NameOfUserInTopBar() {
    const session = useSession()
    function logOutUser(){
        signOut({redirect:true,callbackUrl:"/login"})
    }
    return (
        <>
        <nav aria-label="Secondary" className="hidden lg:block">
            <ul className="flex items-center gap-6 border-l border-gray-200 pl-5">
                {session.status==="loading"?<Spinner/>:session.status==="authenticated"?<>
                <Link href={"/profile"} className="flex gap-2 items-center hover:text-green-600 focus-visible:text-green-600">
                <User aria-hidden="true" className="size-4"/>
                {session.data?.user?.name}
                </Link>
                <Button onClick={logOutUser} 
                className="cursor-pointer gap-3 rounded-lg px-3 py-2.5 text-sm text-red-500 hover:bg-red-100 hover:text-red-700 focus:bg-red-50 focus:text-red-500"
                >
                <LogOut aria-hidden="true" className="size-4 shrink-0" />
                Sign Out
                </Button>
                </>:
                <>
                <Link href={"/login"} className="flex gap-2 items-center hover:text-green-600 focus-visible:text-green-600">
                <User aria-hidden="true" className="size-4"/>
                Sign In
                </Link>
                <Link href={"/signup"} className="flex gap-2 items-center hover:text-green-600 focus-visible:text-green-600">
                <UserRoundPlus aria-hidden="true" className="size-4"/>
                Sign Up
                </Link>
                </>}
            </ul>
            </nav>
        </>
    )
}
