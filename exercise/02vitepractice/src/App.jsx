import { useState } from 'react'

import './App.css'

function App() {
  let [count, setCount] = useState(0)
function cli(){
  setCount(count + 1);
  if (count === 20){
    setCount(count = 20);
    alert('count should not go for  more than 20')
  }
}
  return (
    <>
    <button onClick={cli}>{count}</button>
 
    </>
  )
}

export default App
