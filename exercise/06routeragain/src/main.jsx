import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Compo2 from './Compo2.jsx'
import Compo3 from './Compo3.jsx'
import Compo1 from './Compo1.jsx'
import User from './User.jsx'
import Git, { lod } from './Git.jsx'
 let rout=createBrowserRouter(
  [
    {path :'/',
      element:<App/>,
      children:[{
        path:'',
        element:<Compo1></Compo1>
      },
        {path:'/Compo2',
          element:<Compo2/>
        },
        {path:'/Compo3',
          element:<Compo3 />
        },{
          path:'/user/:id',
          element:<User></User>
        },{loader:lod,
          path:'/Git',
          element:<Git></Git>
        }]
    }
  ])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={rout}/>
  </StrictMode>,
)
