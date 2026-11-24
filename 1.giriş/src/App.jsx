import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
 let vize1 = 60
 let vize2 = 80
  return (
  <div> 
    <p>ortalama: {((vize1 + vize2) / 2)}</p>
  </div>
  )
}

export default App
