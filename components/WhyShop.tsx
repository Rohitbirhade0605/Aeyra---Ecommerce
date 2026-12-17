import React from 'react'
import {RefreshCw, RotateCcw, Headset} from 'lucide-react'

const WhyShop = () => {
  return (
    <section className='border-b mt-30 border-gray-200'>
        <h1 className='text-2xl md:text-4xl font-bold  text-center my-5'>Why Shop With Us</h1>
        <p className='text-gray-500 text-base md:text-lg max-w-[50%] mx-auto  text-center'>We are committed to providing a seamless shopping experience with premium products and exceptional customer service.</p>

        <div className='md:flex md:gap-2 text-center justify-center items-center'>

            <div className='p-12 md:p-20'>
                <RefreshCw size={55} className='mx-auto p-3 rounded-full bg-gray-300'/>
                <h2 className='font-semibold m-3 text-lg'>Easy Exchange</h2>
                <p className='text-base text-gray-500'>Exchange your items quickly and hassle-free.</p>
            </div>

            <div className='p-12 md:p-20'>
                <RotateCcw size={55} className='mx-auto p-3 rounded-full bg-gray-300'/>
                <h2 className='font-semibold m-3 text-lg'>7-Day Returns</h2>
                <p className='text-base text-gray-500'>Not satisfied? Return your order within 7 days.</p>
            </div>

            <div className='p-12 md:p-20'>
                <Headset size={55} className='mx-auto p-3 rounded-full bg-gray-300'/>
                <h2 className='font-semibold m-3 text-lg'>Best Support</h2>
                <p className='text-base text-gray-500'>Our support team is available whenever you need help.</p>
            </div>

        </div>
    </section>
  )
}

export default WhyShop