import React from 'react'
// import Header from './Users/atul/Desktop/Swarnakriti/Skriti/src/component/Header.jsx'
import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
// import Footer from './component/Footer'

const Layout = () => {
  return (
    <div className="bg-gradient-to-b from-[#FEF0E2] via-white to-[#FEF0E2] min-h-screen">
   <Header/>
    <Outlet/>
   <Footer/>
   </div>
  )
}

export default Layout