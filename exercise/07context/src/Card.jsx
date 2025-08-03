import React from 'react'
import { Usetheme } from './Context'
function Card() {
let {olor,coor , hi} =  Usetheme()
  return (
    <div>Card{olor }{coor}{hi}</div>
  )
}

export default Card