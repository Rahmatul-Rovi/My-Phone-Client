import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from "react-router";
import Phones from './Components/Phones.jsx';
import Main from './Components/Main.jsx';

const router =createBrowserRouter([
  {
    path: "/",
    Element: <Main></Main>,
    children: [
      { },
      { path: "phones", 
        element: <Phones></Phones>,
        loader: () => fetch('http://localhost:5000/phones')
       },

      
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
