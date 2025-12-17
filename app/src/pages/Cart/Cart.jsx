import './Cart.css'
import { Link } from 'react-router-dom'
import Swal from 'sweetalert2'
import { useCart } from '../../zustand/cartStore'
import { useAuth } from '../../zustand/authSlice'

export default function Cart() {

  const currentUser  = useAuth( state => state.currentUser )
  const cartData = useCart( state => state.cartData )
  const removeFromCart = useCart( state => state.removeFromCart )
  const handleQuantity = useCart( state => state.handleQuantity )
  const totalPrice = useCart((state) =>
  state.cartData.reduce((t, p) => t + p.amount * p.price, 0)
);

  const removeFromCartHanlder = (id)=>{
    Swal.fire({
      title: "Are you sure to delete That Product?",
      text: "You won't be able to revert this!",
      icon: "warning",
      draggable : true ,
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) {
    Swal.fire({
      title: "Deleted!",
      text: "Your file has been deleted.",
      icon: "success"
    });
    removeFromCart( id )
  }
});
  }

  return (
    <div className='Cart container mx-auto px:3 xl:px-22 ' >
        <p className='text-4xl my-10 font-bold  uppercase text-center' > Your <span className='text-(--main-color)'> Cart </span> </p>

        { cartData.length > 0 ?

            <div className="test">
              <div className="grid grid-cols-1 gap-4">
                {
                  cartData.map((val , index)=>(
                <div key={index} className='bg-white border rounded shadow flex items-center justify-around p-3'>
                  <img src={ val.image } className='object-cover size-16  ' alt="" />
                  <div className='text-lg'> Title : <span className='font-semibold'> { val.title.split(' ').slice(0 , 2).join(' ') } </span> </div>
                  <div>
                    <p> Price : ${ val.price } </p>
                    <p> TotallPrice : <span className='font-semibold'>${val.price * val.amount} </span></p>
                  </div>
                  <div className='flex items-center gap-3'>
                    <button 
                      disabled ={ val.stock >= val.amount }
                      onClick={ ()=>handleQuantity( val.id , 'inc' ) }
                      className=' cursor-pointer size-7 rounded-full bg-black text-white'>+</button>
                    <span> { val.amount } - stock : {val.stock } </span>
                    <button 
                      disabled = { val.amount <= 1 }
                      onClick={ ()=>handleQuantity( val.id , 'dec' ) }
                      className=' cursor-pointer size-7 rounded-full bg-black text-white'>-</button>
                  </div>
                  <button
                      onClick={()=>removeFromCartHanlder( val.id )}
                      className='bg-red-700 rounded cursor-pointer py-2 px-3 text-white duration-300 hover:bg-red-600'> Remove </button>
                </div>

                  ))
                }
              </div>

            </div>
          :
          <>
            <div className='text-red-500 text-xl text-center'> There is No Products In Cart  </div>
            <Link to={'/shop'} className='text-blue-600 block text-center underline text-lg'> go Get Some Products </Link>
          </>

        }
          
          <div className='flex  justify-between'>
             <div className='w-max bg-gray-300 py-3 px-5 mt-14 font-bold  border  rounded shadow'>Totall Cart : ${totalPrice.toFixed(2)}</div>
                {currentUser &&
             <div className='w-max cursor-pointer bg-blue-300 py-3 px-8 mt-14 font-bold  border  rounded shadow'> Placing Order </div>
                }

          </div>

    </div>
  )
}
