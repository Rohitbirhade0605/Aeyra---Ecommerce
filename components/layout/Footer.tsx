import Image from 'next/image'
import Link from 'next/link';
import GetYear from '../GetYear';
import { FaFacebookF,  FaInstagram } from "react-icons/fa";
import { FaXTwitter, FaYoutube } from "react-icons/fa6";

const Footer = async () => {

  return (
    <footer>
        <div className='grid grid-cols-1 md:grid-cols-4 p-10 gap-12 md:gap-4'>

            <div className='text-center md:text-left'> 
              <Image
               src="/blue.webp"
               alt='Aeyra logo'
               height={641} 
               width={1933}
               className='w-26 h-auto m-auto md:m-0 '
              />
              <p className='text-gray-500 my-4 md:pr-7'>Discover premium fashion brands designed for comfort, confidence, and everyday style. Quality pieces you will love season after season.</p>

              <div className='flex justify-center md:justify-start'>

                <a href="https://www.facebook.com/" target='_blank' rel='noopener noreferrer'> 
                 <FaFacebookF  
                  size={34} 
                  className='bg-gray-300 rounded-full cursor-pointer hover:bg-gray-400 p-2 m-2'/>
                </a>

                <a href="https://www.instagram.com/" target='_blank' rel='noopener noreferrer'> 
                 <FaInstagram  
                  size={34} 
                  className='bg-gray-300 rounded-full cursor-pointer hover:bg-gray-400 p-2 m-2'/>
                </a>
                
                <a href="https://x.com/?lang=en" target='_blank' rel='noopener noreferrer'> 
                 <FaXTwitter  
                  size={34} 
                  className='bg-gray-300 rounded-full cursor-pointer hover:bg-gray-400 p-2 m-2'/>
                </a>

                <a href="https://www.youtube.com/" target='_blank' rel='noopener noreferrer'> 
                 <FaYoutube  
                  size={34} 
                  className='bg-gray-300 rounded-full cursor-pointer hover:bg-gray-400 p-2 m-2'/>
                </a>
                
              </div>
            </div>
  

             <div className='flex flex-col text-gray-500 gap-3 md:items-start items-center'> 
              <h3 className='font-semibold text-black'>Shop</h3> 
              <Link className='hover:text-black' href={""}>New Arrivals</Link>
              <Link className='hover:text-black' href={""}>Best Sellers</Link>
              <Link className='hover:text-black' href={""}>Men</Link>
              <Link className='hover:text-black' href={""}>Women</Link>
             </div>


             <div className='flex flex-col text-gray-500 gap-3  md:items-start items-center'> 
              <h3 className='font-semibold text-black'>Company</h3> 
              <Link className='hover:text-black' href={""}>About Us</Link>
              <Link className='hover:text-black' href={""}>Contact</Link>
              <Link className='hover:text-black' href={""}>FAQs</Link>
              <Link className='hover:text-black' href={""}>Privacy Policy</Link>
             </div>


             <div className='flex flex-col gap-3  md:items-start items-center md:text-left text-center'> 
              
              <h3 className='font-semibold'>Stay Updated</h3> 
              <p className='text-gray-500'>Subscribe to receive exclusive offers, new arrivals, and fashion inspiration from Aeyra.</p>

              <form action="" className='flex flex-col w-full' >

                <input 
                  type="email" 
                  placeholder='Enter your email' 
                  className='border border-gray-300 rounded-md p-3 my-3' 
                />

                <button type='submit' className='text-white bg-black rounded-md font-semibold p-3 cursor-pointer'>
                   Subscribe
                </button>
               
              </form>
              
             </div>

        </div>



        <div className='border-t border-gray-200 p-6 flex flex-col items-center text-gray-500 gap-3 md:flex-row md:justify-between'>
          <p>&copy; <GetYear/> Aeyra. All rights reserved.</p>

          <div className='flex gap-4 sm:mt-0'>
            <Link className='hover:text-black' href={""}>Terms</Link>
            <Link className='hover:text-black' href={""}>Privacy</Link>
            <Link className='hover:text-black' href={""}>Cookies</Link>
          </div>
        </div>
        
    </footer>
  )
}

export default Footer