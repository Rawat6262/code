
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import Header from '../src/compo/Header.jsx'
import Home from '../src/compo/Home.jsx'
import { Router, RouterProvider,createBrowserRouter,createRoutesFromElements } from 'react-router-dom'
import About from './compo/About.jsx'
import Trainers from './compo/Trainers.jsx'
import Classies from './compo/Classies.jsx'
import Contect from './compo/Contect.jsx'

let  Routers=createBrowserRouter([{
  path:'/',
  element:<App/>,
  children:[{
    path:'',
    element:<Home/>
  },{
    path:'/About',
    element:<About/>
  },{
    path:'/trainers',
    element:<Trainers/>
  },{
    path:'/Classies',
    element:<Classies/>
  },{
    path:'/Contect',
    element:<Contect/>
  }]
}]);
createRoot(document.getElementById('root')).render(
  
    <RouterProvider router={Routers}></RouterProvider>
  
)
