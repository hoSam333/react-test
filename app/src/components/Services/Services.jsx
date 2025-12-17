import './Services.css'
import { FaCheck } from "react-icons/fa6";
import { FaTruck } from "react-icons/fa6";


export default function Services() {
  return (
    <div className='Services grid grid-cols-1 sm:grid-cols-2 mt-14 md:grid-cols-2 lg:grid-cols-4 gap-3'>
        <div className='bg-white py-4 px-6 flex items-center gap-2 shadow-lg '>
          <FaCheck color='var(--main-color)' className='text-lg' />
          <p className='text-xl'>Quality Product</p>
        </div>
        <div className='bg-white py-4 px-6 flex items-center gap-2 shadow-lg'>
          <FaTruck color='var(--main-color)' className='text-lg' />
          <p className='text-xl'>Free Shipping</p>
        </div>
        <div className='bg-white py-4 px-6 flex items-center gap-2 shadow-lg'>
          <FaCheck color='var(--main-color)' className='text-lg' />
          <p className='text-xl'>14-Day Return</p>
        </div>
        <div className='bg-white py-4 px-6 flex items-center gap-2 shadow-lg'>
          <FaTruck color='var(--main-color)' className='text-lg' />
          <p className='text-xl'>24/7 Support</p>
        </div>
    </div>
  )
}
