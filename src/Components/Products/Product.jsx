import React from 'react'
import { useState } from 'react'
import ProductList from './ProductList'
import { GoHeartFill } from 'react-icons/go'

const Product = ({searchTerm, addToCart ,addToWishlist ,wishlist}) => {

const categories=['All','Programming','Science','Kids','New Arrivals','On Sale']
  const [activeTab,setActiveTab] = useState ('All');

const filteredItems =ProductList.filter(item =>{
   const matchesCategory =
   (activeTab ==='All')||
   (activeTab ==='New Arrivals'&& item.newArrival)||
   (activeTab ==='On Sale'&& item.onSale) ||
   (activeTab ===item.category)

 const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());



   return matchesCategory && matchesSearch;
}

)






  const renderproducts =filteredItems.map(product=>{

    return (

          <div key={product.id} className='bg-zinc-100 p-5 border-1 border-zinc-300 rounded-lg'>
            <div className='flex justify-between items-center'> 
              <button className={`text-3xl cursor-pointer
            ${wishlist.some(item=> item.id === product.id)  ?
              'text-red-600' : 'text-zinc-300'
            }`}
              
              onClick={()=>addToWishlist(product)}>
                 <GoHeartFill/>
              </button>

              <div>

                {       
                    (product.onSale ||product.newArrival)&&
                    (

                           <span className={`px-3 py-1 text-white
                            ${product.onSale ? 'bg-red-600' :'bg-green-600'}`
                           }>
                              
                              {
                                product.onSale ?'Sale' :'New'
                              }
                           </span>

                    )



                }
              </div>
              
            </div>

                  <div className=' w-full h-[32vh] grid place-items-center '>
                        <img src={product.image} className='h-[32vh]  w-full mt-2 '/>
                  </div>



            <div className='text-center mt-3'>
                <h3 className='text-[1.4rem] font-semibold'>{product.name}</h3>
                <div className='mt-1 mb-5'>

                    {
                      product.onSale &&
                      (
                        <span className='text-zinc-600 font-semibold text-lg line-through mr-8 '>${product.oldPrice}</span>
                      )
                    }


                  <span className='text-red-600 font-semibold text-lg  '>${product.price}</span>
                </div>
                <button className='bg-blue-600 text-white text-lg py-3 w-full rounded-lg cursor-pointer active:bg-blue-700'
                  onClick={()=> addToCart(product )}>Add to cart</button>
              </div>
          </div>

    )
  })

  return (
    <section  id='product-section'     className='max-w-[1300px] mx-auto px-12 py-10 '>
        <div className='gap-3 flex justify-center items-center mt-8'>
           {
                    categories.map (category=>{

                      return (

                        <button key={category} className={` px-8 py-2 rounded-full text-lg cursor-pointer
                        ${activeTab ===category ? `bg-blue-600 text-white`:`bg-zinc-100 text-zinc-800`} `}
                        onClick={()=>setActiveTab(category)}>
                          {category}
                        </button>


                            
                
                      )
                    }


                    )

           }
        </div>




<div className='grid grid-cols-4 gap-10 mt-13'>

{

   filteredItems.length === 0 ?

   <p className='text-center col-span-4 text-zinc-800 text-lg '> No Product Found</p>:
  renderproducts
}


</div>


    </section>

  )
}

export default Product