import { z } from 'zod'

const registerSchema = z.object({
    firstName : z.string().min(1 , { message : 'firstName is Required' }) ,
    lastName : z.string().min(1 , { message : 'lastName is Required' } ) ,
    phone : z.string().min(1 , { message : 'Phone Numebr is Required' })
            .regex(/^01[0-25][0-9]{8}$/ , { message : 'this number is not valid ,number must be like this (01234567891)' }) ,
    email : z.string().min(1 , { message : 'Email is Required' })
            .email({ message : 'this email is not Valid' } ) ,
    password :  z.string().min(1 , { message : 'Password is Required' })
                .regex(/[A-Z]{2}/ , { message : 'password must have 2 capital charckter or More' }) 
                .regex(/[0-9]{3}/ , {message : 'enter 3 number at least'})
                .regex(/.*[!@#$%^&*()_+{}|[\]\\:";'<>?,./].*/ , { message : 'Password must includes 1 special Charckter or more' }) 
                .min(8 , { message  : 'password must be 8 charckter or more' }) ,
    confirmPassword :  z.string().min(1 , { message : 'ConfirmPassword is Required' })
})
.refine( same  => same.password === same.confirmPassword , { message : 'Password is not matching'  , path :['confirmPassword'] } )


export default registerSchema