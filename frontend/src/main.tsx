import axios from 'axios'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router/dom'
import './index.css'
import { roteador } from './roteador.tsx'

axios.defaults.headers.common["Authorization"] = "Bearer " + localStorage.getItem("token");
axios.defaults.baseURL = import.meta.env.VITE_API_URL

createRoot(document.getElementById('root')!).render(
  //Faz com que o componente seja renderizado duas vezes
  
    <RouterProvider router={roteador}/>
)
