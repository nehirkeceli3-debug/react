import { useState } from 'react'

import './App.css'
import Product from './product'

function App() {
 
  return (
   <div>
   <Product product={{ name: "Ayakkabı", price: 3200 }} />
   <hr />
   <Product product={{ name: "Pantolon", price: 1200 }} />
   
   </div>
  )
}

export default App
