import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { EcommerceProvider } from './contexts/EcommerceContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <EcommerceProvider>
        <App />
    </EcommerceProvider>
    </BrowserRouter>
  </StrictMode>
)
