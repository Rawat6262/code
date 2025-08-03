import React, { useContext } from 'react'
// import Context from '../../Context/Contexts'
import Contexts from '../../Context/Context';

function User() {
  let {user}= useContext(Contexts);
  return (
    <>
    <input readOnly value={user.username}/>
    </>
  )
}

export default User