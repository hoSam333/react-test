import { create } from 'zustand'
import { auth, db } from '../../firebase/firebase'
import { setDoc , getDoc , doc } from 'firebase/firestore'
import {
    createUserWithEmailAndPassword ,
    signInWithEmailAndPassword ,
    signOut ,
    onAuthStateChanged ,
} from 'firebase/auth'

export const useAuth = create(( set , get ) => ({
    //global
    isLoadingRegister : false ,
    isLoadingLogin : false ,
    currentUser : null ,
    isPendingCurrentUser : true,
    registerHandler: async(data)=>{
        const { email , password , firstName , lastName , phone} = data
        set({isLoadingRegister :  true})
        set({isPendingCurrentUser :  true})
        try {
           const userData = await createUserWithEmailAndPassword(auth ,  email , password)
            const id = userData.user.uid
            await setDoc( doc(db , 'users' , id ) , {
                id ,
                firstName , 
                lastName ,
                phone ,
                email ,
                password ,
                createdAt : new Date()
            } )
            return { success : true }
        } catch (error) {
            console.log( error );
            return { success : false , message : error.message }
        } finally{
            set({isLoadingRegister :  false})
        }
    } ,
    loginHandler : async( data )=>{
        const { email , password } = data
        set({ isLoadingLogin : true })
        set({isPendingCurrentUser :  true})
        try {
            await signInWithEmailAndPassword( auth , email , password )
            return { success : true }
        } catch (error) {
            return { success : false , message  : error.message }
        } finally{
            set({ isLoadingLogin : false })
        }
        
    } ,
    logoutHandler : async() =>{
        try {
            await signOut(auth)
        } catch (error) {
            console.log( error );
        }
    },
    fetchUserData : async( id ) =>{
        //get user
        const userDataAuth = await getDoc( doc( db , 'users' ,id ) )
        if( userDataAuth.exists() ){
            set({currentUser : userDataAuth.data()})
        }

    } ,
    initiatAuth : async()=>{
        const { fetchUserData } = get()
        onAuthStateChanged(auth , async( user )=>{
            if(user){
                // invoke fetchuserData
                await fetchUserData( user.uid )
            }else{
                // cuurentUSer = null
                set({currentUser : null})
            }
            set({ isPendingCurrentUser : false })
        })
    }
}) )

