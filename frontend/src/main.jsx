import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App.jsx'
import './styles.css'

// GitHub Pages no sabe de rutas de React: su 404.html manda aquí con ?ruta=/enfermedades
// y se restaura la dirección antes de arrancar el router.
const ruta = new URLSearchParams(window.location.search).get('ruta')
if (ruta) {
  window.history.replaceState(null, '', import.meta.env.BASE_URL.replace(/\/$/, '') + ruta)
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <Routes>
        <Route path="/*" element={<App />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
)
