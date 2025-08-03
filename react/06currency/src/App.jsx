import { useState,useEffect } from 'react'


function App() {
let [ data , setdata] = useState({});
 let currencyconvertor =function(currency){
 
  useEffect(()=>{
   fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@2024-03-06/v1/currencies/${currency}.json`)
    .then((res)=> res.json())
    .then((res)=> setdata(res[currency]))
 },[currency])
 console.log(data);
 return data

}
currencyconvertor('usd')
  return (
    <>
    <h1>{currencyconvertor('inr')}</h1>
  
    </>
  )
}

export default App
