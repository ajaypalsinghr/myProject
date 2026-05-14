import React from 'react';
import ReactDOM  from 'react-dom/client'
import App from './App.jsx';
import { StrictMode } from 'react'
import './index.css'
import { BrowserRouter } from 'react-router-dom'

import { CartProvider } from './context/CartContext.jsx';


const root=ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
    <CartProvider>
    <App />
  </CartProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
