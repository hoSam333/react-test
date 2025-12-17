import { Suspense , lazy, useEffect } from 'react'
import { createBrowserRouter , RouterProvider } from 'react-router-dom'
import LottiHandler from './common/daynamicComponents/LottiHandler';
import { Toaster } from 'react-hot-toast'
import { useAuth } from './zustand/authSlice';
import { useWishlist } from './zustand/wishlistSlice';

// lazy => onload
const Layout = lazy( ()=> import('./layout/Layout') )
const Register = lazy(()=> import('./pages/Auth/Register'));
const Login = lazy(()=> import('./pages/Auth/Login'));
const Home = lazy(()=> import('./pages/Home/Home'))
const DummyStorePage = lazy(()=>import('./pages/DummyStorePage/DummyStorePage'));
const FakeStorePage = lazy(()=>import('./pages/FakeStorePage/FakeStorePage'));
const Shop = lazy(()=>import('./pages/Shop/Shop'));
const Wishlist = lazy(()=>import('./pages/Wishlist/Wishlist'));
const Cart = lazy(()=> import('./pages/Cart/Cart')) ;

export default function App() {


    const initiatAuth = useAuth( s =>s.initiatAuth )
    const currentUser = useAuth( s =>s.currentUser )
    const fetchWishlist = useWishlist( s =>s.fetchWishlist )

    useEffect(()=>{
        initiatAuth()
    // eslint-disable-next-line react-hooks/exhaustive-deps
    } , [])

    useEffect(()=>{
    if( !currentUser ){
        return
    }
    fetchWishlist()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  } , [ currentUser ])



    const router = createBrowserRouter([
        {
            path : '/' ,
            element : <Suspense fallback={ <LottiHandler status='main' /> }>
                <Layout /> 
            </Suspense>,
            children : [
                {
                    index : true ,
                     element : <Suspense fallback={<LottiHandler status ='page'/>}>
                    <Home/>
                </Suspense>
                } ,
                {
                    path : 'register' ,
                    element : <Suspense fallback={<LottiHandler status ='page'/>}>
                        <Register />
                    </Suspense>
                },
                {
                    path : 'login' ,
                    element : <Suspense fallback={<LottiHandler status ='page'/>}>
                        <Login />
                    </Suspense>
                },
                {
                    path : 'shop' ,
                    element : <Suspense fallback={<LottiHandler status ='page'/>}>
                        <Shop />
                    </Suspense>
                },
                {
                    path : 'fakeStorePage' ,
                    element : <Suspense fallback={<LottiHandler status ='page'/>}>
                        <FakeStorePage />
                    </Suspense>
                },
                {
                    path : 'dummyStorePage' ,
                    element : <Suspense fallback={<LottiHandler status ='page'/>}>
                        <DummyStorePage />
                    </Suspense>
                },
                {
                    path : 'wishlist' ,
                    element : <Suspense fallback={<LottiHandler status ='page'/>}>
                        <Wishlist />
                    </Suspense>
                },
                {
                    path : 'cart' ,
                    element : <Suspense fallback={<LottiHandler status ='page'/>}>
                        <Cart />
                    </Suspense>
                },
            ] ,
            errorElement : <LottiHandler status='err' />
        }
    ]) 

  return <>
          <RouterProvider router={router} />
          <Toaster />
  </>

}
