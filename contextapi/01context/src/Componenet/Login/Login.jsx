import React, { useContext, useState } from 'react'
import Contexts from '../../Context/Context'

function Login() {
let [username,setusername]=useState('')
let [password,setpassword]=useState('')
let {setuser} = useContext(Contexts);
const handleSubmit = (e) => {
  e.preventDefault();
  setuser({ username, password });
};
// let handlesubmit = (e)=>{
//   e.preventDefault()
// setuser({username,password})
// }
  return (
 <>
<form>
 <input type='text' placeholder='Enter username' value={username} onChange={(e)=> setusername(e.target.value)}/>
 <input type='text' placeholder='Enter password' value={password} onChange={(e)=> setpassword(e.target.value)}/>
 <input type='submit' onClick={handleSubmit}/>
 </form>
 </>
  )
}

export default Login