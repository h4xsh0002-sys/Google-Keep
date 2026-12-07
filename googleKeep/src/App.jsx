import { useState, useEffect } from 'react'
//comonents
import Navbar from './components/Navbar';
import Side from "./components/Side";

//css 
import './App.css'


function App() {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <>
      <Navbar onToggle={() => setIsOpen(!isOpen)} />
      <Side isOpen={isOpen} />

     
    </>
  )
}

export default App
