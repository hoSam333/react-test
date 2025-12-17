import { FaEye } from "react-icons/fa";
import { LuEyeClosed } from "react-icons/lu";
import './Auth.css'
import { IconButton, InputAdornment, TextField } from '@mui/material'
import { useForm } from "react-hook-form"
import { useState } from "react";
import { zodResolver } from '@hookform/resolvers/zod'
import loginSchema from "../../validations/loginSchema";
import { useAuth } from "../../zustand/authSlice";
import { useNavigate } from 'react-router-dom'
import LoaderSpinner from "../../common/daynamicComponents/LoaderSpinner";

export default function Login() {
  
  const navigate = useNavigate()
  const loginHandler = useAuth( s => s.loginHandler )
  const isLoadingLogin = useAuth( s => s.isLoadingLogin )

  const [ isShowPass , setIsShowPass ] = useState( false )
  const [ err , setErr ] = useState( null )
  const { register  , handleSubmit , formState: { errors , isDirty , isValid }, } = useForm({
    resolver : zodResolver(loginSchema) ,
    mode : 'all'
  })




  
  const formHandler = async( data )=>{
    const res = await loginHandler( data );
    if( res.success ){
      setErr(null)
      console.log( 'success login' );
      navigate('/?successLogin=hellotest')
    }else{
     const msg  = res.message.includes('email-already-in-use') ? 'This email already in use' : 'Some thing went wrong Try again later :('
      setErr( msg )
    }
  }

  return (
    <div className='Auth container mx-auto px-4 sm:px-8 my-5 md:px-10 lg:px-20 xl:px-30'>
        <p className=' text-3xl font-black text-center  my-8 uppercase'> <span className='text-(--main-color)'>Login</span> Now </p>
      
        <div className='mx-auto w-full sm:w-[96%] xl:w-[80%] shadow-xl border rounded p-10 '>
            <p className='text-blue-900 text-xl font-bold'>Welcome .. login Your Data ! </p>

            <form onSubmit={ handleSubmit( formHandler ) }>

                <TextField
                    { ...register('email') }
                    error={ errors.email }
                    helperText={ errors.email?.message }
                    type='email'
                    fullWidth
                    label='Email'
                    sx={{ marginTop: '20px' }}
                />

                <TextField
                    { ...register('password') }
                    error={ errors.password }
                    helperText={ errors.password?.message }
                    type={ isShowPass ? 'text' : 'password' }
                    fullWidth
                    label='Password'
                    sx={{ marginTop: '20px' }}
                    InputProps={{
                      endAdornment : (
                        <InputAdornment position='end' >
                          <IconButton onClick={()=> setIsShowPass( !isShowPass ) }>
                          { !isShowPass ?<FaEye /> : <LuEyeClosed /> }
                          </IconButton>
                        </InputAdornment>
                      )
                    }

                    }
                />

            

        {
          err ?
            <div className='bg-red-100  mt-2 mx-auto border-2 w-full py-5  lg:w-[60%] rounded border-red-500 text-center text-red-600 text-xl'> {err} </div>
          : ''
        }


                <button
                  disabled ={ !isValid ||  !isDirty || isLoadingLogin }
                  className='w-max btn block mx-auto mt-7 px-10 py-2 bg-(--secondary-color) text-lg text-white rounded cursor-pointer'>
                    {
                      isLoadingLogin ? <LoaderSpinner/> : "Confirm"
                    }
                  </button>

            </form>
        </div>
    </div>
  )
}
