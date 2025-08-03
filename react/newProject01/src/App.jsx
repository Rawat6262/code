import React from "react"
import { Outlet } from "react-router-dom"
import Header from "./compo/Header"
import Footer from "./compo/Footer"

function App() {
  

  return (

    <>
    <Header/>
    <Outlet/>
<Footer/>
</>
  )
}

export default App
