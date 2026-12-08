"use client"

import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation';
import { Search, UserRound, Handbag, Menu } from 'lucide-react';
import React from 'react'


const navLink = [
  {href: "/", name: "Home"},
  {href: "/shop", name: "Shop"},
  {href: "/about", name: "About"},
  {href: "/contact", name: "Contact"}
];

const Navbar = () => {

  const pathname = usePathname();
  const router = useRouter();

  return (
    <div>
    
       <header>
         <nav className=' h-16 border-b border-gray-200 flex items-center justify-around' >

          <div>
            <Link href="/">
             <Image 
               src="/blue.webp"
               alt='Aeyra logo'
               height={60} 
               width={110}
               preload
             />
            </Link>
            </div>

          <div>

              {navLink.map((nav)=> {
                const isActive = pathname === nav.href;

                return (
               <Link className= { `mx-2 hover:text-black ${isActive ? "underline underline-offset-8 decoration-2 text-black font-bold" : "text-gray-500 font-medium"}` } 
                href={nav.href} key={nav.href}> 
                {nav.name} 
               </Link> 
              );
              })}

          </div>

          <div >
            <button className="mx-2 hover:bg-gray-200 rounded-full p-2" onClick={() => router.push("/search")}>
               <Search size={24} />
            </button>
            <button className="mx-2 hover:bg-gray-200 rounded-full p-2" onClick={() => router.push("/account")}>
              <UserRound size={24} />
            </button>
            <button className="mx-2 hover:bg-gray-200 rounded-full p-2" onClick={() => router.push("/cart")}>
              <Handbag size={24} />
            </button>
            <button className="mx-2 hidden">
              <Menu size={24} />
            </button>
          </div>

         </nav>
       </header>

    </div>
  )
}

export default Navbar  
