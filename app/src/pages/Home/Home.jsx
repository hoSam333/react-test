import Categoris from '../../components/Categoris/Categoris'
import Header from '../../components/Header/Header'
import Products from '../../components/Products/Products'
import Services from '../../components/Services/Services'
import './Home.css'

export default function Home() {
  return (
    <div className='Home container mx-auto px-4 sm:px-8 my-5 md:px-10 lg:px-20 xl:px-30'>
        <Header />
        <Services/>
        <Categoris/>
        <Products/>
    </div>
  )
}
