import './Header.css'

import banner1 from '../../assets/images/slider-1.jpg'
import banner2 from '../../assets/images/slider-2.jpg'
import banner3 from '../../assets/images/slider-3.jpg'
import offer1 from '../../assets/images/offer-1-DP1lQ_lP-DP1lQ_lP.jpg'
import offer2 from '../../assets/images/offer-2-Cly2vTNH-Cly2vTNH.jpg'

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay , EffectFade ,Pagination  , Navigation , EffectCube} from 'swiper/modules'
import 'swiper/css';
import 'swiper/swiper-bundle.css'

export default function Header() {

  const banners = [
    { title : 'Men Fashon' , img : banner1 } ,
    { title : 'Women Fashon' , img : banner2 } ,
    { title : 'Kids Fashon' , img : banner3 } ,
  ]
  const offers = [ offer1 , offer2  ]


  return (
    <div className='Header my-5'>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className='h-[50vh] rounded-lg lg:col-span-8 '>
          <Swiper
            className='h-full'
            speed={1500}
            spaceBetween={20}
            modules={ [ Autoplay , EffectCube , Pagination , Navigation ] }
            effect='cube'
            navigation ={true}
            cubeEffect={{
              shadow: true,
              slideShadows: true,
              shadowOffset: 20,
              shadowScale: 0.94,
            }}
            pagination = {{
              clickable : true
            }}
            autoplay = {{ 
              delay : 3000 ,
              pauseOnMouseEnter : true
            }}
            loop= {true}
          >
              {
                banners.map(( val , index ) =>(
                  <SwiperSlide  key={index}> 
                    <div className=' h-full overflow-hidden relative rounded-lg '>
                      <img
                        className='object-cover size-full '
                        src={ val.img }
                        alt="" />
                        <div
                          style={{ background : 'rgba(0,0,0,0.6)' }}
                          className=' flex text-white flex-col items-center justify-center p-20 text-center gap-3 absolute size-full top-0 left-0'>
                              <b className='text-3xl font-black'> {val.title } </b>
                              <p className='text-lg'> Lorem, ipsum dolor sit amet consectetur adipisicing elit. Repudiandae tenetur vel ab facilis quam! Sint, eveniet modi blanditiis dicta fugit ipsum laboriosam, mollitia exercitationem sunt harum quasi laudantium porro possimus. </p>
                              <button className='py-3 cursor-pointer duration-300 hover:bg-(--main-color) hover:text-black text-lg px-5 border '> Shop Now </button>
                        </div>
                    </div>
                  </SwiperSlide>
                ))
              }
          </Swiper>
        </div>
        <div className='h-[50vh] grid grid-row-2 gap-5 rounded-lg overflow-hidden lg:col-span-4 '>
          {
            offers.map((val , index)=>(
              <div className='relative h-full rounded-md overflow-hidden' key={index}>
                  <img src={ val } className='w-full h-full' style={{ objectFit:'cover' }} alt="" />
                  <div className=' absolute w-full h-full start-0 top-0 p-3 text-center flex flex-col justify-center items-center gap-2 text-white'>
                      <p> save 20% </p>
                      <p> Special Offer </p>
                      <button className='btn'> Shop Now </button>
                  </div>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  )
}
