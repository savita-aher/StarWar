import { useState } from 'react'
import './App.css'
import {Route,Routes} from "react-router-dom"

//pages
import People from './pages/People';
import Starship from './pages/Starship';
import Planet from './pages/Planet'

//components
import NavBar from "./components/NavBar"

function App() {
  

  return (
    <>
      <NavBar/>
      <Routes>
        <Route path='/' element ={<People/>}/>
         <Route path='/ship' element ={<Starship/>}/>
          <Route path='/planet' element ={<Planet/>}/>
        </Routes>

    </>
  )
}

export default App
