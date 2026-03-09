import { Routes, Route } from 'react-router-dom'
import Footer from "./component/layout/Footer"
import Home from './page/Home'      
import Restaurants from './page/Restaurants'
import Hotels from './page/Hotels'
import Museum from './page/Museum'
import Event from './page/Event'
import Menu from './page/Menu'
import RestaurantsDetails from './page/RestaurantsDetails'
import Rooms from './page/Rooms'
import Facilities from './page/Facilities'
import Tour from './page/Tour'
import LoginPage from './page/Login'
import SignUpPage from './page/SignUp'
import ExplorePage from './page/ExplorePage'
import Navbar from './component/layout/navbar'
function App() {

  return (
    <>
      <header>
        <Navbar />
      </header>

        <Routes>
      <Route path="/sign-up" element={<SignUpPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<Home />} />
        <Route path="explore/:destination" element={<ExplorePage />} />
        <Route path="/restaurants" element={<Restaurants />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/restaurant/:id" element={<RestaurantsDetails />} />
        <Route path="/hotels" element={<Hotels />} />
        <Route path="/facilities" element={<Facilities />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/museum" element={<Museum />} />
        <Route path="/events" element={<Event />} />
        <Route path="/tour" element={<Tour />} />
      </Routes>

     <footer>
      <Footer />
     </footer>
    </>
  )
}

export default App



