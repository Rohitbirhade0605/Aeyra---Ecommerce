import Filter from '@/components/shop/Filter'
import ShopCard from '@/components/shop/ShopCard'
import React from 'react'

const page = () => {
  return (
    <main className='flex flex-col md:flex-row'>
      <Filter/>
      <ShopCard/>
    </main>
  )
}

export default page