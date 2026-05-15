import Navbar from './components/Navbar'
import Hero from './components/Hero'
import GameInfo from './components/GameInfo'
import Teams from './components/Teams'
import Stadium from './components/Stadium'
import AIPrediction from './components/AIPrediction'
import Tickets from './components/Tickets'
import Footer from './components/Footer'
import './App.css'

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <GameInfo />
      <Teams />
      <Stadium />
      <AIPrediction />
      <Tickets />
      <Footer />
    </>
  )
}
