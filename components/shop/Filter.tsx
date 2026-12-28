'use client'
import {SquareChevronsRight,SquareChevronsDown } from 'lucide-react';
import { useState } from 'react';

const Filter = () => {

   const [filter,setFilter] = useState(false)

  return (
    <aside className='p-5'>

       <button 
            className='flex items-center md:pointer-events-none' 
            onClick={ () => setFilter(prev => !prev) } 
            aria-label='filter toggle'>
              
         <span className='text-xl font-semibold md:p-4'>FILTERS</span>

         <span className='ml-2 md:hidden'>
          {filter ? <SquareChevronsRight /> : <SquareChevronsDown />} 
         </span>
       </button>

 
        <div className= {!filter ? "mt-4" : "hidden md:block"}>
          
          <div className='p-8 border border-gray-300 rounded-2xl'>
            <h3 className='font-semibold py-3'>CATEGORIES</h3>
            
            <label className='flex text-gray-500 gap-3 p-1'>
              <input type="checkbox" name='catergory' value={"men"} />
              <span>Men</span>
            </label>

            <label className='flex text-gray-500 gap-3 p-1'>
              <input type="checkbox" name='catergory' value={"woman"} />
              <span>Woman</span>
            </label>

            <label className='flex text-gray-500 gap-3 p-1'>
              <input type="checkbox" name='catergory' value={"children"} />
              <span>Children</span>
            </label>
          </div>

          <div className='p-8 mt-6 border border-gray-200 rounded-2xl'>
             <h3 className='font-semibold py-3'>PRODUCT TYPE</h3>
             
             <label className='flex gap-3 text-gray-500 p-1'>
              <input type="checkbox" />
               <span>T-Shirts</span>
             </label>
             
             <label className='flex gap-3 text-gray-500 p-1'>
              <input type="checkbox" />
               <span>Shirts</span>
             </label>

             <label className='flex gap-3 text-gray-500 p-1'>
              <input type="checkbox" />
               <span>Hoodies</span>
             </label>

             <label className='flex gap-3 text-gray-500 p-1'>
              <input type="checkbox" />
               <span>Jackets</span>
             </label>

             <label className='flex gap-3 text-gray-500 p-1'>
              <input type="checkbox" />
               <span>Trousers</span>
             </label>

             <label className='flex gap-3 text-gray-500 p-1'>
              <input type="checkbox" />
               <span>Shorts</span>
             </label>

             <label className='flex gap-3 text-gray-500 p-1'>
              <input type="checkbox" />
               <span>Jeans</span>
             </label>

             <label className='flex gap-3 text-gray-500 p-1'>
              <input type="checkbox" />
               <span>Shoes</span>
             </label>

          </div>

        </div>
       </aside>

  )
}

export default Filter