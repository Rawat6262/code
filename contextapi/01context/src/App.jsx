import { useState } from 'react'
import './App.css'
import Login from './Componenet/Login/Login'
import User from './Componenet/user/User'
import Context from './Context/Context'
import Contextprovider from './Context/Contextprovider'

function App() {
  const [user, setuser] = useState(null)

  return (
     
    <Context.Provider value={{user,setuser}}>
   <Login />
   <User />
   </Context.Provider>
   
  )
}

export default App
