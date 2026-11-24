import { useState, useEffect } from 'react'

import './App.css'

function App() {
const[firstName, setFirstName] = useState("");
const[lastName, setLastName] = useState("");

  useEffect(() => {console.log('her zaman çalışır')})

  useEffect(() => {console.log('component ilk render edildi')}, []) 
  useEffect(() => {console.log('ilk render edildiğinde ve firstName değişti')}, [firstName])
  useEffect(() => {console.log('ilk render edildiğinde ve lastName değişti')}, [lastName])

  return (
   <div>
    <div><button onClick={() => setFirstName('NEHİR')}>İsim Değiştir</button></div>
    <div><button onClick={() => setLastName('KEÇELİ')}>Soyisim Değiştir</button></div>
   </div>
  )
}

export default App
