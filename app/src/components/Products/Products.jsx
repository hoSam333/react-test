import { useEffect, useState } from 'react'
import ProductCard from '../../common/daynamicComponents/ProductCard'
import './Products.css'
import { useDisplay } from '../../zustand/displaySlice'
import MyLoader from '../../assets/skeltons/productSkelton'
import { useAuth } from '../../zustand/authSlice'

export default function Products() {

  const dataFecthing = useDisplay( state => state.getProducts  )
  const productsData = useDisplay( state => state.productsData  )
  const isLoading = useDisplay( state => state.isLoading  )
  const isPendingCurrentUser = useAuth( state => state.isPendingCurrentUser  )
  const [ err , setErr ] = useState( null )



  const displayHandler  = async()=>{
    const res = await dataFecthing('mainStore')
    if( !res.success ){
      setErr( res.message )
    }else{
      setErr(null)
    }
  }

  useEffect( ()=>{
    displayHandler()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  } , [] )

  return (
    <div className='Products mt-20' >
          <p className='text-4xl mb-8 font-bold text-(--main-color) uppercase text-center' > Products </p>
          {
            isLoading || isPendingCurrentUser ?
            <MyLoader />:
            <div className="grid gap-5 mt-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ">
                {
                  !productsData.length  ?
                    <div className='text-blue-500 text-center text-lg fw-bold'> There in no products For Now ! </div>
                  :productsData.map(  (value , index)=>
                  <ProductCard
                    key={ index }
                    id={ value.id }
                    image={ value.image }
                    title={ value.title }
                    price={ value.price }
                    discount ={ value.discount }
                    stock={ value.stock }
                  />  )
                }
            </div>
          }

        {
          err ?
            <div className='bg-red-100 mx-auto border-2 w-full py-5  lg:w-[60%] rounded border-red-500 text-center text-red-600 text-xl'> {err} </div>
          : ''
        }
    </div>
  )
}
