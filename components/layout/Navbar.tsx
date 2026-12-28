'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation';
import { Search, UserRound, Handbag, Menu, X } from 'lucide-react';
import { useState } from 'react'


const navLink = [
  {href: "/", name: "Home"},
  {href: "/shop", name: "Shop"},
  {href: "/about", name: "About"},
  {href: "/contact", name: "Contact"}
];

const Navbar = () => {

  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
    
       <header>
         <nav className=' h-16 border-b border-gray-200 flex items-center justify-around' >


        {/* Logo for our website  */}

          <div className='shrink-0'>
            <Link href="/">
             <Image 
               src="/blue.webp"
               alt='Aeyra logo'
               height={641} 
               width={1933}
               className='w-26 h-auto'
               preload
             />
            </Link>
          </div>


        {/* Navigation for our desktop site  */}

          <div className='hidden md:flex'>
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


          <div className='flex'>
            <Link href={"/search"} className="mx-1 hover:bg-gray-200 rounded-full p-2" >
               <Search size={24} />
            </Link>
            <Link href={"/user"} className="mx-1 hover:bg-gray-200 rounded-full p-2" >
              <UserRound size={24} />
            </Link>
            <Link href={"/cart"} className="mx-1 hover:bg-gray-200 rounded-full p-2" >
              <Handbag size={24} />
            </Link>


          {/* toggle for mobile navigation menu  */}

            <button className="mx-2 md:hidden" 
                    onClick={ () => setIsOpen(prev => !prev) }>
                    {isOpen ? <X /> : <Menu size={24} />}
            </button>
          </div>

         </nav>


        {/* Smaller screen based navigatin  */}

          { isOpen && (
          <div className='flex flex-col p-5 gap-5 text-gray-500 font-medium'>
             {navLink.map( (nav) => { 
                return(
                  <Link 
                    href={nav.href} 
                    key={nav.href} 
                    onClick={() => setIsOpen(false)}>{nav.name}
                  </Link>
                )
             })}

             <Link className='bg-black text-white text-center p-2 rounded-md ' href={"/sign-in"}>Sign In</Link>
          </div>
         )}

       </header>

    </>
  )
}

export default Navbar  
