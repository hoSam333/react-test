import { z } from 'zod'

const loginSchema = z.object({
    email : z.string().min(1 , { message : 'Email is Required' })
            .email({ message : 'this email is not Valid' } ) ,
    password :  z.string().min(1 , { message : 'Password is Required' })
})


export default loginSchema