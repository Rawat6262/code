import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  let [count, setCount] = useState('white')
  document.body.style.background = count;
function black(val){
  return function col(){
setCount( count = val)
document.body.style.background = count;
  }
}
  return (
    <>
<button onClick={black('black')}>black</button>
<button onClick={black('orange')}>orange</button>
<button onClick={black('blue')}>blue</button>
<button onClick={black('pink')}>pink</button>
    </>
  )
}

export default App
