import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  let [gen, setgen] = useState('pass')
  let [num, setnum] = useState(true)
  // let [chr, setchr] = useState(true)
  function genn(){
    let pass='';
    let str='qwertyuioplkjhgfdsazxcvbnm';
    if(num) str += '1234567890';
    // if(chr) str += '!@#$%^&*()';

    for (let i = 1; i < 9; i++) {
      let pp = Math.floor((Math.random() * str.length)  + 1);
      pass += str[pp];
    }
setgen(gen= pass)
pass = ''
  }
  return (
    <>
  <button onClick={genn}>{gen}</button>
  <input type='checkbox' defaultChecked='false'>
  </input>
    </>
  )
}

export default App
