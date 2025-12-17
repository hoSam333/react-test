import { FaHeart } from "react-icons/fa"
import { IoMdCart } from "react-icons/io"
import useProductCard from "../../hooks/useProductCard"
import { memo } from "react";


function ProductCard({ id,image,title,price,discount,stock }) {
  
  console.log('ff');
  
  const { wishlistHandler , addToCartHandler } = useProductCard()
  
  const finalPrice = price - ( price * discount / 100 )
  return (
            <div  className="card overflow-hidden relative bg-white rounded shadow-lg border border-gray-300">
              <div className='p-5 '>
                <img src={ image } className='w-full h-[280px] object-cover' alt="" />
              </div>
              <div className="bg-red-500 text-white py-1 text-sm -rotate-45 px-3 w-40 text-center rounded top-5 -start-10 absolute"> { discount }% </div>
              <div className='p-5 flex flex-col gap-2 items-center'>
                <p className="font-extrabold text-xl text-center"> {title.split(' ').slice(0 , 2).join(' ')} </p>
                <p className="font-bold "> ${ finalPrice.toFixed(2) } <del className="line-through opacity-40 ms-3"> ${price}</del> </p>
                {
                  // currentUser ? 
                  <div className=" w-full flex items-center justify-between">
                      <button
                        onClick={ ()=>wishlistHandler( id , title , price , stock , discount , image ) }
                        className="p-2 cursor-pointer  rounded  bg-(--main-color) text-white duration-300 hover:text-red-700">
                        <FaHeart />
                      </button>

                      <button
                        onClick={ ()=>addToCartHandler( id , title ,finalPrice , stock  , image ) }
                        className="p-2  cursor-pointer rounded bg-(--main-color) text-white duration-300 hover:text-black">
                        <IoMdCart />
                      </button>
                  </div>
                //   :
                // <div className=" w-full flex items-center justify-between">
                //     <button
                //       onClick={ ()=> alert( 'u must login First' )}
                //       className="p-2 cursor-pointer  rounded  bg-(--main-color) text-white duration-300 hover:text-red-700">
                //       <FaHeart />
                //     </button>

                //     <button
                //       onClick={ ()=> alert( 'u must login First' )}
                //       className="p-2  cursor-pointer rounded bg-(--main-color) text-white duration-300 hover:text-black">
                //       <IoMdCart />
                //     </button>
                // </div>

                }
              </div>
            </div>
  )
}


export default  memo(ProductCard) 