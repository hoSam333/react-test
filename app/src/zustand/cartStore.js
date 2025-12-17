import { create } from 'zustand'
import { persist } from 'zustand/middleware';

export const useCart = create( persist((set, get )=>(
  {
    cartData : [] ,
    loading : true ,
    addToCart: (id , title , price , stock , image ) => {
        const cartData = get().cartData
        const  product = {id , title , price , stock , image };
        const existing = cartData.find((p) => p.id === product.id);
        
        if(!existing){
          const newProduct = {...product , amount : 1}
          set({cartData : [...cartData , newProduct]})
          return 'firstAdd'
        }
        if( existing.amount < existing.stock ){
          const updatedProduct = cartData.map(el=>(
            el.id == id ? {...el , amount : el.amount +1} : el
          ))
          set({cartData : updatedProduct})
          return 'increament'
        }
        return 'max'
        
    },
    removeFromCart: (productId) => {
      const { cartData } = get()
      const filterd =  cartData.filter((p) => p.id !== productId)
        set({ cartData : filterd });
    },
    handleQuantity: (productId, action) => {
      const {cartData} = get()
      const findedPro = cartData.find( el =>el.id ==productId )
      if (action === "inc" && findedPro.amount <= findedPro.stock){
          ++findedPro.amount
      }else{
        --findedPro.amount
      }
      set({ cartData : [...cartData] });
    },
    totalCartQuantity: () =>{
    const cartData = get().cartData
       return cartData.reduce((total, p) => total + p.amount, 0)
    },
}) ,
    {
      name: "cart-storage", // اسم key في localStorage
      partialize: (state) => ({
        cartData:  state.cartData ,
      }),
      // getStorage: () => localStorage, // نستخدم localStorage
    }

))