import { Routes, Route } from 'react-router-dom'
import Usestate from './Hooks/Usestate'
import Contact from './Pages/Contact'
import Home from './Pages/Home'
import Navbar from './Components/Navbar'
import Login from './Pages/Login'
import Register from './Pages/Register'
import About from './Pages/About'
import Flights from './Pages/Flights'
import Hotels from './Pages/Hotels'
import Bus from './Pages/Bus'
import TopPicks from './Pages/TopPicks'
import Footer from './Components/Footer'

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/usestate" element={<Usestate />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/flights" element={<Flights />} />
        <Route path="/hotels" element={<Hotels />} />
        <Route path="/bus" element={<Bus />} />
        <Route path="/top-picks" element={<TopPicks />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App