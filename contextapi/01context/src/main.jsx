import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Login from './Componenet/Login/Login.jsx'
import User from './Componenet/user/User.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Login/>
    <User/>
  </StrictMode>,
)
