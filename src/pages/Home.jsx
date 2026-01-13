
import Navbar from '../components/Navbar'
import Products from '../components/Products'
import Main from '../components/Main'
import Cakes from '../components/Cakes'
import Top from '../components/Top'
import Values from '../components/Values'
import Aboutus from '../components/Aboutus'
import Footer from '../components/Footer'


function Home() {
  return (
    <div>
        <Navbar/>
        <Main/>
        <Products />
        <Cakes/>
        <Top/>
        <Values/>
        <Aboutus/>
        <Footer/>
    </div>
  )
}

export default Home