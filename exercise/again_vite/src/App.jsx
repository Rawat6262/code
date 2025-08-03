import { useState } from 'react'
import Compo from './compo';
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

function App({user, name}) {
  let [count, setCount] = useState(0);
function on(){
setCount(count + 1);
}
  return (
    <>
     <button onClick={on}>click{count} {user}{name}</button>
      <Compo></Compo>
     
    </>
  )
}

export default App
