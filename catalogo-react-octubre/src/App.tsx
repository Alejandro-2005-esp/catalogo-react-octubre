import { useState } from 'react'

import './App.css'
import ProductDisplay from './components/ProductDisplay'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1>Mi Catalogo</h1>
    < ProductDisplay />
      
    </>
  )
}

export default App
