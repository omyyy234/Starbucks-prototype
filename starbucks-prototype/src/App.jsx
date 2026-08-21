import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Menu from './components/Menu'
import Rewards from './components/Rewards'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="app">
      <Hero />
      <Menu />
      <Rewards />
      <Footer />
      <Navbar />
    </div>
  )
}

export default App
