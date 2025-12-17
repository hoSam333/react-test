import { create } from "zustand";
import { useAuth } from "./authSlice";
import axios from 'axios'


const wishlistApi = 'http://localhost:3010/wishlist'

export const useWishlist = create( (set , get)=>({
    
    validateUser : ()=>{
        const user =  useAuth.getState().currentUser 
        return user 
    } ,
    wishlistData : [] ,
    toggleWishlistBtn : async( id , title , price , stock , discount , image ) =>{
        const user = get().validateUser()
        const {wishlistData} = get()
        // get  => find
        
        if( !user ){
            return 'noAuth'
        }
        const product = { id ,title ,price ,discount ,stock ,image }
        const isExistsProductWithUser = await axios.get(`${wishlistApi}?userId=${user.id}&productId=${id}`)
        if( !isExistsProductWithUser.data.length ){
            // post
            await axios.post( wishlistApi , {
                userId : user.id ,
                productId : id ,
                payload : product
            } )
            set({wishlistData : [...wishlistData , product ] })
            return 'add'
        }

        // delete need id ( autoincreamnt )
        const productId = isExistsProductWithUser.data[0].id // object
        await axios.delete( `${wishlistApi}/${productId}` )
        const filterd = wishlistData.filter(el=> el.id !== id)
        set({wishlistData : filterd })
        return 'remove'

        

        


    } ,

    fetchWishlist: async () => {
        const user = get().validateUser();
        if(user){
            const { data } = await axios.get(`${wishlistApi}?userId=${user.id}`);
            if (data.length) {
                const items = data.map((el) => el.payload);
                set({ wishlistData: items });
            } 
        }
    },

    clearWishlist: () => set({ wishlistData: [] }),



}))