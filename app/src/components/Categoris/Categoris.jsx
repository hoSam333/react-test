import './Categoris.css'
import img1 from '../../assets/images/cat-1-Dff_xs0d -1--Dff_xs0d.jpg'
import img2 from '../../assets/images/cat-2-DuslB7R8-DuslB7R8.jpg'
import img3 from '../../assets/images/cat-3-CeSXsjz--CeSXsjz-.jpg'
import img4 from '../../assets/images/cat-4-Df4eiVwg -1--Df4eiVwg.jpg'

export default function Categoris() {
  const arr = [
    img1 , img2 , img3 , img4 ,
    img4 , img1 , img2 , img3 ,  
    img2 , img3  , img1  , img4 ,
  ]
  return (
    <div className='Categoris my-14 '>
          <p className='text-3xl mb-8 font-bold text-(--main-color) uppercase text-center' > Categories </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {
            arr.map((el , i)=>(
              <div className='py-3 px-5 flex items-center gap-2 text-center bg-white shadow-lg' key={i}>
                <img src={el} className='w-[60px]' alt="" />
                <div>
                  <b>Category Name</b>
                  <p> 100 product </p>
                </div>
              </div>
            ))
          }

          </div>
    </div>
  )
}
