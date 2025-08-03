import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Compo2 from './Compo2'
import Compo3 from './Compo3'
import Compo from '../../03proppractice/src/Compo'
import Compo1 from './Compo1'
import { Outlet } from 'react-router-dom'
import Header from './Header'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Header></Header>
    <Outlet></Outlet>
    </>
  )
}

export default App
