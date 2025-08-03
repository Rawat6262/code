import React from 'react'
import { useLoaderData } from 'react-router-dom'
function Git() {
  let data = useLoaderData()
  return (
    <div>Git {data.followers}</div>
  )
}

export default Git
export async function lod(){
let data = await fetch('https://api.github.com/users/hiteshchoudhary');
return data.json();
}