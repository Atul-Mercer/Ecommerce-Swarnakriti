import React from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
import Layout from './component/Layout.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Saree from './component/Saree.jsx'
import Banner from './component/Banner.jsx'
import Blog from './component/Blog.jsx'
import Dhoti from './component/Dhoti.jsx'
import Theloom from './component/Theloom.jsx'
import Contact from './component/Contact.jsx'
import About from './component/About.jsx'
import Whatsnew from './component/Whatsnew.jsx'
import View from './component/View.jsx'
import ProductDetails from './component/ProductDetails.jsx'



const router = createBrowserRouter([{
  path: '/', element: <Layout/>,
  children:[

    {path:"", element:<Banner/>},
    {path: "saree", element:<Saree/>},
    {path: "blog", element:<Blog/>},
    {path: "contact", element:<Contact/>},
    {path: "dhoti", element:<Dhoti/>},
    {path: "theloom", element:<Theloom/>},
    {path: "about", element:<About/>},
    {path: "whatsnew", element:<Whatsnew/>},//product
    {path: "view", element:<View/>},
    {path: "productDetail/:id", element:<ProductDetails/>}//product deatails
    
  ]
}])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
