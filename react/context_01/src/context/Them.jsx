
import React, { useContext, useState } from "react";
export let Themecontext=React.createContext();

export let Themeprovide = ({children})=>{

  let [theme,settheme]=useState('dark')
return(
  <Themecontext.Provider value={{theme,settheme}}>
    {children}
  </Themecontext.Provider>
)
}

export default function Usetheme(){
  return useContext(Themecontext);
}