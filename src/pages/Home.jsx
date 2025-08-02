
import Categories from '../components/categories/Categories'
import Navbar from '../components/navbar/Navbar'
import {Beneficios} from '../components/Beneficios/Beneficios'  


function Home() {
  return (
    <main>
        <Navbar />
        <Categories />
        <Beneficios />
    </main>
  )
}

export default Home