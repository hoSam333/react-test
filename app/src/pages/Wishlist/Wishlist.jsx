import ProductCard from '../../common/daynamicComponents/ProductCard'
import LottieHandler from '../../common/daynamicComponents/LottiHandler'
import { useWishlist } from '../../zustand/wishlistSlice'
import { useAuth } from '../../zustand/authSlice'
import { Navigate } from 'react-router-dom'
import toast from 'react-hot-toast'

export default function Wishlist() {
  const wishlistData  = useWishlist( s => s.wishlistData )
  const isPendingCurrentUser = useAuth( s => s.isPendingCurrentUser )
  const currentUser = useAuth( s => s.currentUser )
  
  if( !currentUser && !isPendingCurrentUser ){
      toast.success( 'u have to login First !!' )
    return <Navigate to={'/'} />
  } 
 
  return (
    <div className='Wishlist container mx-auto px:3 xl:px-22 ' >
        <p className='text-4xl my-10 font-bold  uppercase text-center' > <span className='text-(--main-color)'> Wishlist </span> Products </p>

               {
                  isPendingCurrentUser ?
                    <LottieHandler status={'page'} />
                  :
                  wishlistData.length > 0 ?

                    <div className="grid gap-5 mt-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ">
                    
                    {wishlistData.map( value => <ProductCard 
                                                    key={ value.id}
                                                    id={ value.id }
                                                    image={ value.image }
                                                    title={ value.title }
                                                    price={ value.price }
                                                    discount ={ value.discount }
                                                    stock={ value.stock }
                                                  />
                    )}
                    </div>
                      :
                    <div className='text-blue-500 text-xl text-center'> There is No Products In Wishlist  </div>
                } 
                 

    </div>
  )
}
