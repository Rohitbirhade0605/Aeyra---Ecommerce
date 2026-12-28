import Link from 'next/link'
import React from 'react'
import Image from 'next/image'
import GetYear from '../GetYear'

const Hero = () => {

  return (
    <section className='p-12 md:grid grid-cols-[35%_65%] gap-6 flex flex-col-reverse'>

        
        <section>
            <p className='max-w-50 bg-gray-200 text-gray-500 p-2 rounded-full text-[12px] md:text-sm font-medium text-center'>
              🌟 Latest Collection <GetYear/>
            </p>

            <h1 className='md:text-5xl text-2xl font-bold mt-8 text-center md:text-left'>Redefine Your Style with Premium Fashion Brands</h1>

            <p className='text-gray-500 text-base mt-8 text-center md:text-left '>Discover premium fashion brands, timeless essentials, and the latest trends for men and women. Find your style and make every look effortlessly refined.</p>

           <div className='mt-12 flex flex-col lg:flex-row mr-4 gap-5'>
            <Link className='bg-gray-800 text-white font-semibold rounded-sm py-4 px-8 hover:bg-black transition' 
                  href={"/shop"}>
                  Shop Now
            </Link>
            <Link className='bg-white text-black font-semibold rounded-sm py-4 px-8 border border-gray-200  lg:ml-4 hover:bg-gray-100 hover:border-gray-200 transition' 
                  href={"/about"}>
                  Learn More
            </Link>
           </div>

        </section>


           {/* div og */}
           <section className='relative col-start-2 '> 
              <Image
              src={"/modelhero.webp"}
              alt='model for homepage'
              width={1344}
              height={756}
              className='rounded-2xl h-full w-210 object-cover object-[75%_0%]'
              preload
              />

              <div className='bg-white rounded-lg p-3 absolute bottom-[6%] left-[3%] w-20 h-18 md:w-auto md:h-auto'>
                  <p className='text-gray-500 text-xs text-wrap md:text-base'>Starting From</p>
                  <h2 className='font-bold md:text-2xl mt-1 text-sm'>₹1,200</h2>
              </div>
           </section>


    </section>
  )
}

export default Hero