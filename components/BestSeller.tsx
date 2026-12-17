import Link from 'next/link'
import Image from 'next/image'
import { bestSeller } from '@/data/collection'

const BestSeller = () => {
  return (
    <section>

        <div className='text-center'>
        <h1 className='font-bold text-2xl md:text-4xl my-3 mt-10'>Best Sellers</h1>
        <p className='text-gray-500 text-base md:text-lg max-w-[40%] mx-auto text-center'>Discover our most-loved pieces, carefully selected by thousands of happy customers. Timeless styles designed to elevate your wardrobe.</p>
        </div>


      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 m-18 '>
          {bestSeller.map( (items) => {
             return(
            <div key={items.id} 
            className='group rounded-2xl overflow-hidden border border-gray-200 hover:shadow-lg hover:-translate-y-2  transition-all duration-400'>
            <Link href={`/products/${items.id}`} >
              <div className='aspect-4/5 relative'>
                <Image 
                   src={items.img} 
                   alt='Products image' 
                   fill
                   sizes='(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 25vw'
                   className='object-cover transition-all duration-400 group-hover:scale-105'
                />
             </div>  
            </Link>

          <Link className='m-3 block font-semibold group-hover:text-blue-600' href={"/product"}>{items.name}</Link>
          <h2 className='m-3  font-bold'>₹{items.price.toLocaleString("en-IN")}</h2>
        </div>
           )
        })}

      </div>
        

    </section>
  )
}

export default BestSeller