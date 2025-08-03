import { useState } from 'react'

import Compo from './Compo.jsx'

function App() {
  const [count, setCount] = useState(0)
let aa = {
  name: 'himmm'
}
  return (
    <>
    <h1> prop</h1>
    <Compo username= {aa} />
    </>
  )
}

export default App
