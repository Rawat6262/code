import React from 'react'
import { Link } from 'react-router-dom'
import Compo1 from './Compo1'
function Header() {
  return (
    <>
    <div>
      <Link to='/'>Compo1</Link></div>
    <div><Link to='/Compo2'>Compo2</Link> </div>
    <div><Link to='/Compo3'>Compo3</Link> </div> 
    <div><Link to='/Git'>Git</Link> </div> 
    </>
  )
}

export default Header