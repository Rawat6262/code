import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Gallery from './prop'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Gallery first='beauty' second='hot' third='gorgeous'/>
      <h1 className='bg-green-500, p-5,'>Vite + React</h1>
    
    </>
  )
}

export default App
