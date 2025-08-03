import { useState } from 'react'
import './App.css'

function App() {
  const [color, setcolor] = useState('olive')
function red(){
  setcolor((c)=> c='red')
}
function blue(){
  setcolor((c)=> c='blue')
}
function green(){
  setcolor((c)=> c='green')
}
function yellow(){
  setcolor((c)=> c='yellow')
}
  return (
    <>
  
<div className='first w-full h-screen text-black m-0 duration-200  '  style={{height:800, backgroundColor:color,textDecoration:'bold', width:1000}}>
  
   <button onClick={red}>Red</button>
   <button onClick={blue}>blue</button>
   <button onClick={green}>green</button>
   <button onClick={yellow}>yellow</button>

</div>
    </>
  )
}

export default App
