import { useState } from 'react'
import Card from './Card'
import Usetheme, { Themecontext, Themeprovide } from './context/Them'


function App() {

  return (

<Themeprovide> 
<div className="flex flex-wrap min-h-screen items-center">
                <div className="w-full">
                    <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
                      <button>Change</button>
                      
                    </div>

                    <div className="w-full max-w-sm mx-auto">
                       <Card />
                    </div>
                </div>
            </div>
             </Themeprovide>
  )
}

export default App
