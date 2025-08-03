
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { App2 } from './App.jsx'
import React, { createElement } from 'react'

let aa = React.createElement(
  'a',
  {
    href :'#',
    target:'_blank'
  },
  'jhdhuiswhjuj;uahuh',
  <App />
)
createRoot(document.getElementById('root')).render(
    aa
)

