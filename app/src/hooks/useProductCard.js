import React from 'react'
import { useWishlist } from '../zustand/wishlistSlice'
import Swal from 'sweetalert2'
import {useNavigate} from 'react-router-dom'
import { useCart } from '../zustand/cartStore'

export default function useProductCard() {

    const navigate = useNavigate()
    const toggleWishlistBtn = useWishlist( s => s.toggleWishlistBtn )
    const addToCart = useCart( s => s.addToCart )
  
    const wishlistHandler = async(id , title , price , stock , discount , image)=>{
      const res =  await toggleWishlistBtn( id , title , price , stock , discount , image )

    if( res === 'add' ){

        Swal.fire({
            title: `sucess add Product <br /> <span class='text-green-600'>${title.split(' ').slice(0 , 2).join(' ')}</span> `,
            text: "message from wishlist ",
            icon: "success" ,
            showConfirmButton : false ,
            timer : 1500
        });
        
    }else if(  res == 'remove' ){
        Swal.fire({
            title: `sucess Remove Product <br /> <span class='text-green-600'>${title.split(' ').slice(0 , 2).join(' ')}</span> `,
            text: "message from wishlist ",
            icon: "success" ,
            showConfirmButton : false ,
            timer : 1500
        });
        //
    }else if( res == 'noAuth' ){
        Swal.fire({
            title: `u have to login First`,
            text: "message from wishlist ",
            icon: "error" ,
            showConfirmButton : true ,
            confirmButtonText : 'login Now' ,
            showCloseButton : true ,
            showCancelButton : true
        }).then((res)=>{
            if( res.isConfirmed ){
                navigate('/login')
            }
        });

      }
      
    }

    const addToCartHandler = async(id , title , price , stock , image)=>{
      const res =  await addToCart( id , title , price , stock , image )

    if( res === 'firstAdd' ){

        Swal.fire({
            title: `sucess add Product <br /> <span class='text-green-600'>${title.split(' ').slice(0 , 2).join(' ')}</span> `,
            text: "message from Cart ",
            icon: "success" ,
            showConfirmButton : false ,
            timer : 1500
        });
        
    }else if(  res == 'increament' ){
        Swal.fire({
            title: `sucess increament your Product <br /> <span class='text-green-600'>${title.split(' ').slice(0 , 2).join(' ')}</span> `,
            text: "message from Cart ",
            icon: "success" ,
            showConfirmButton : false ,
            timer : 1500
        });
        //
    }else if( res == 'max' ){
        Swal.fire({
            title: `u have the max level of this product`,
            text: "message from wishlist ",
            icon: "error" ,
            showConfirmButton : true ,
            confirmButtonText : 'login Now' ,
            showCloseButton : true ,
            showCancelButton : true
        })

      }
      
    }

    return { wishlistHandler , addToCartHandler }
}
