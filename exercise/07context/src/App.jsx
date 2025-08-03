import React, { useState } from 'react'
import Card from './Card'
import { Themeprovider } from './Context'

function App() {
let olor = 'red';
let coor ='black'
let [hi , sethi]= useState(null);
  return (
    <Themeprovider value={{olor,coor, hi}} >
      <Card />
    </Themeprovider>
  )
}

export default App
