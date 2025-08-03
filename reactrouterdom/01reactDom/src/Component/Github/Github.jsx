import React, { useCallback, useEffect } from 'react'
import { useState} from 'react';
import { useLoaderData, } from 'react-router-dom'

function Github() {
  let data = useLoaderData()
  let [dd,setdd] = useState({})
  let work = useCallback(()=>{
    setdd(data);
  },[dd])

  useEffect(work,[])
  
  // console.log(dd)
  return (
    <div>Github{dd.followers}{dd.avatar_url}</div>
  )
}
export async function Follo() {
 let res =  await fetch('https://api.github.com/users/hiteshchoudhary');
 return res.json();
//  return res;
}
export default Github