import { useState } from 'react'

import './App.css'

function App() {
 const[count, setCount] = useState(0)

 console.log('component render edildi')
  return (
  <div>
    <div>{count}</div>
    <div><button onClick={() => setCount(count + 1)}>Arttır</button></div>
    <div><button onClick={() => setCount(count-1)}>Azalt</button></div>
  </div>
  )
}

export default App
