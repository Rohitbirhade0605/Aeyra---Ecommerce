import React from 'react'
import Sorting from './Sorting'
import { collectionData } from '@/data/collection'
import Link from 'next/link'
import Image from 'next/image'

const ShopCard = () => {
  return (
    <section className='p-8 w-screen'>
        <div className='flex justify-between'>
            <h1 className='font-bold text-2xl'>Shop</h1>
            <Sorting/>
        </div>

        <p className='text-gray-500 py-4 underline underline-offset-4'>Showing {collectionData.length} products</p>

        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
            {collectionData.map( (item) => {
                return (
                    <div key={item.id} 
                     className='group rounded-2xl overflow-hidden border border-gray-300 hover:shadow-lg hover:-translate-y-2'>
                         <Link href={""}>
                           <div className='relative aspect-4/5'>
                             <Image 
                               src={item.img} 
                               alt='Product image'
                               fill
                               sizes='(max-width: 700px) 100vw,(max-width: 1000px) 50vw, 25vw'
                               className='object-cover transition-all duration-400 hover:scale-105'
                             />
                           </div>
                          </Link>

                          <Link href={"/home"} className='group-hover:text-blue-600 font-semibold m-3 block'>
                            {item.name}
                          </Link>

                          <p className='font-semibold m-3'>₹{item.price.toLocaleString("en-IN")}</p>
                    </div>
                )
            })}
        </div>

    </section>
  )
}

export default ShopCard