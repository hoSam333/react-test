import { FaHeart } from "react-icons/fa6";
import { RiShoppingCartFill } from "react-icons/ri";

import './Navbar.css'
import { FaSortDown } from "react-icons/fa";
import { Link , NavLink, useNavigate  , useSearchParams} from 'react-router-dom'
import { useEffect, useRef, useState } from "react";
import { useAuth } from "../../zustand/authSlice";
import LoaderSpinner from "../daynamicComponents/LoaderSpinner";

// start nui imports
import {Button , Menu , MenuItem} from '@mui/material';
import toast from "react-hot-toast";
import { useWishlist } from "../../zustand/wishlistSlice";
import { useCart } from "../../zustand/cartStore";

export default function Navbar() {

  const dropDown = useRef(  )
  const navigate = useNavigate()
  const closeDropDwon = ()=>dropDown.current.classList.toggle('open')

  // start authData
  const currentUser = useAuth( s => s.currentUser )
  const isPendingCurrentUser = useAuth( s => s.isPendingCurrentUser )
  const logoutHandler = useAuth( s => s.logoutHandler )
  const clearWishlist = useWishlist( s => s.clearWishlist )
  const [searchParam] = useSearchParams()
  const wishlistData = useWishlist( s =>s.wishlistData )
  const {totalCartQuantity} = useCart(  )



// start mui dropDown state
    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);
    const handleClick = (event) => {
      setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
      setAnchorEl(null);
    };
// start end dropDown state

  const handlesignoutAuth = async() => {
    handleClose()
    await logoutHandler()
    clearWishlist()
    navigate('/login')
  }


  useEffect(()=>{
    if( !currentUser ){
      return
    }
    if( searchParam.get('successLogin') ){
      toast.success(`success Login , Welcome ${currentUser?.firstName}`)
    }
    
    
  } , [currentUser, searchParam])

  return (
    <nav className='Navbar sticky top-0 z-100 bg-(--secondary-color) text-white flex items-center justify-between px-5 sm:px-8 lg:px-10 py-1'>
      <Link className='text-2xl font-black' > Bravo <span className='text-(--main-color)'> Shop </span> </Link>
      <ul className='flex items-center gap-2  text-xl font-semibold '>
        <li>
          <NavLink to={'/'} className='py-3 px-2 block' > Home </NavLink>
        </li>
        <li>
          <NavLink to={'/about'} className='py-3 px-2 block' > About </NavLink>
        </li>
        <li>
          <NavLink to={'/shop'} className='py-3 px-2 block' > Shop </NavLink>
        </li>
        <li className="relative ">
          <div
            onClick={ closeDropDwon }
            className='flex items-start cursor-pointer gap-1' > Products
            <FaSortDown /> </div>
          <div ref={dropDown} className=" z-100 text-lg dropdown absolute shadow-sm top-[150%] bg-(--main-color) font-medium  left-0 shadow-black w-max flex flex-col rounded-md p-4">
            <Link onClick={ closeDropDwon } to={'fakeStorePage'} className="py-1 px-3 hover:bg-white text-black rounded duration-300"> FakeStore Products </Link>
            <Link onClick={ closeDropDwon } to={'dummyStorePage'} className="py-1 px-3 hover:bg-white text-black rounded duration-300"> DummyStore Products </Link>
          </div>
        </li>
        <li>
          <NavLink to={'/contact'} className='py-3 px-2 block' > Contact </NavLink>
        </li>
      </ul>

      <div className="flex items-center gap-6">


        {
          isPendingCurrentUser ?
          <LoaderSpinner status ={true} />
          :
          !isPendingCurrentUser && !currentUser ?
              <div className="flex items-center gap-2">
                <NavLink to={'register'}
                  className='text-lg font-semibold duration-400' > Register </NavLink>
                <div className="h-6 w-0.5 bg-white rounded"></div>
                <NavLink to={'login'}
                  className='text-lg font-semibold duration-400' > Login </NavLink>
              </div>
          :
          <>
            <Button
                id="basic-button"
                aria-controls={open ? 'basic-menu' : undefined}
                aria-haspopup="true"
                aria-expanded={open ? 'true' : undefined}
                onClick={handleClick}
              >
                <div className="text-white font-bold">
                   welcome <span className="text-(--main-color)"> { currentUser.firstName + ' ' + currentUser.lastName } </span> 
                </div>
            </Button>
             <Menu
                id="basic-menu"
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                slotProps={{
                  list: {
                    'aria-labelledby': 'basic-button',
                  },
                }}
                sx={{ padding : '5px' }}
              >
                <MenuItem sx={{ width : '200px' , textAlign : 'center' , margin : '5px' }} onClick={handleClose}>Profile</MenuItem>
                <MenuItem sx={{ width : '200px' , textAlign : 'center' , margin : '5px' }} onClick={handlesignoutAuth}>Logout</MenuItem>
              </Menu>
          </>


        }






        <div className="flex items-center gap-3">
            
            
          
               
          <Link to={'wishlist'} className="flex gap-1 items-center">
            <FaHeart fontSize={22} color="var(--main-color)" className="cursor-pointer" />
              <sub className="text-[16px]"> 
                {isPendingCurrentUser ? <LoaderSpinner  status={true}  /> : <>({wishlistData.length})</>  }
                 </sub>
          </Link>
          
          <Link to={'cart'} className="flex gap-1 items-center">
            <RiShoppingCartFill fontSize={22} color="var(--main-color)" className="cursor-pointer" />
              <sub className="text-[16px]"> ({totalCartQuantity()}) </sub>
          </Link>
        </div>
      </div>


    </nav>
  )
}
