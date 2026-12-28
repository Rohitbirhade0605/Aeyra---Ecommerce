import React from 'react'

const Sorting = () => {
  return (
    <div className='border border-gray-500 p-2 mx-4 rounded-md sm:text-sm text-[10px] text-nowrap'>

        <label htmlFor="sort" className="font-medium text-gray-700">
         Sort By:
        </label>

        <select name="sort" id="sort" defaultValue="best-seller" aria-label='Sort products' className='outline-none'>
         <option value="low-high">Price (Low to High)</option>
         <option value="high-low">Price (High to Low)</option>
         <option value="newest">Newest</option>
         <option value="best-seller">Best Seller</option>
        </select>
    </div>
  )
}

export default Sorting