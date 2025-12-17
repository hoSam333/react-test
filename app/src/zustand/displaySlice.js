import { create } from 'zustand'
import axios from 'axios'


const apiProducts = 'http://localhost:3010/products'
export  const useDisplay = create( ( set ) => ({
    // global ( logic )
    productsData : [] , // state (map) [ ] 0 | 8
    isLoading : true , // pending
    getProducts : async(category)=>{ // fetch / axios
        try {
            //success
            //  await new Promise ( resolve => setTimeout( resolve , 2000 ) )
            if( category ){
                const { data } = await axios.get( `${apiProducts}?category=${category}` )
                set( { productsData : data } )
            }else{
                const { data } = await axios.get( apiProducts )
                set( { productsData : data } )
            }
            return { success : true }
        } catch (error) {
            // rejected (error)
            return { success : false , message : error.message }
            
        } finally {
            // after try or catch
            set({isLoading : false })
        }
    }
}) )
