import React from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Footer from './components/Footer'
import Search from './components/Search'
import Support from './components/Support'
import Info from './components/Info'
import Lounge from './components/Lounge'
import Travelers from './components/Travelers'
import Subscribe from './components/Subscribe'

function App() {
  return (
    <div>
      <Navbar />
      <Home/>
      <Search/>
      <Support/>
      <Info/>
      <Lounge/>
      <Travelers/>
      <Subscribe/>
      <Footer/>
    </div>
  )
}

export default App