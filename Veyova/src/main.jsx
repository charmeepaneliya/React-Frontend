import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import "bootstrap-icons/font/bootstrap-icons.css";
import "./style/index.css"
import AuthProvider from './context/AuthContext.jsx';
import BookingProvider from './context/BookingContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <BookingProvider>
         <App />
      </BookingProvider>
     
    </AuthProvider>
    
  </StrictMode>,
)
