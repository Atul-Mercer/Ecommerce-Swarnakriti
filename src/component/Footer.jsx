import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <div>
    <div className="w-full  flex flex-wrap justify-between p-10 h-70">
      {/* Store Time Section */}
      <div className="flex flex-col space-y-2">
      <div className="relative group">
      {/* Text with Hover Underline Effect */}
      <p className="federo text-[#5D001E] font-bold text-xl cursor-pointer">
        STORE TIME
      </p>

      {/* Underline */}
      <span className="absolute left-0 right-0 top-[calc(100%+8px)] h-[3px] bg-red-500 transform scale-x-0  transition-transform duration-300"></span>
    </div>
        <p className="w-60 mt-3">All Day: 11.30 AM - 8.30 PM</p>
        <div className="flex items-center space-x-3">
          <img
            className="h-16"
            src="https://www.swarnakriti.com/_next/image?url=%2Fimages%2Flogo-footer.png&w=256&q=75"
            alt="Silk Mark"
          />
          <p >
            <p className='mt-3'>Authorized by:</p>
             <p className='w-30 font-bold'>Silk Mark Organization of India</p>
          </p>
        </div>
      </div>


      <div className="flex flex-col space-y-2 ml-[-100px]">
      <p className="federo text-[#5D001E] font-bold text-xl">PAGES</p>
      
      {/* Navigation Links */}
      <div className="flex flex-col space-y-2">
        {/* <Link className="text-[#5D001E] font-bold text-lg" to="/"> */}
        <Link to="/">HOME</Link>
        
        {/* <a className="text-[#5D001E] font-bold text-lg" to="/"></a>
          HOME */}
        {/* </Link> */}
        {/* <Link className="text-[#5D001E] font-bold text-lg" to="/pages"> */}
        {/* <a className="text-[#5D001E] font-bold text-lg" to="/pages"></a>
          PAGES */}
        {/* </Link> */}
        {/* <p className="text-[#5D001E]">ABOUT</p> */}
        <Link to="/about">ABOUT</Link>
        <Link to="/blog">BLOGS</Link>
        {/* <p className="text-[#5D001E]">BLOGS</p> */}
        {/* <p className="text-[#5D001E]">VIRTUAL SHOPPING</p> */}
        <Link to="">VIRTUAL SHOPPING</Link>
      </div>
      </div>
      {/* Logo and Social Media */}
      <div className="border-x border-[#5D001E] px-10 text-center ml-[-50px]">
        <img className="h-30 mx-auto" src="https://www.swarnakriti.com/images/logoFooter.svg" alt="Logo" />
        <p className="mt-2 text-[#5D001E]">Follow Us On Social Media</p>
        
          {/* <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" fill="currentColor" viewBox="0 0 16 16" className="text-[#C5A472]">
            <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951"/>
          </svg>
          <svg xmlns="http://www.w3.org/2000/svg" width="46" height="42" viewBox="0 0 24 24" fill="currentColor" className="text-[#C5A472]">
  <path d="M7.5 2A5.5 5.5 0 0 0 2 7.5v9A5.5 5.5 0 0 0 7.5 22h9a5.5 5.5 0 0 0 5.5-5.5v-9A5.5 5.5 0 0 0 16.5 2h-9ZM18 5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Zm-6 3.5A5.5 5.5 0 1 1 6.5 14 5.5 5.5 0 0 1 12 8.5Zm0 2A3.5 3.5 0 1 0 15.5 14 3.5 3.5 0 0 0 12 10.5Z"/>
</svg>

          <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" fill="currentColor" viewBox="0 0 16 16" className="text-[#C5A472]">
  <path d="M8.051 1.999h-.101c-1.25 0-4.124.03-5.303.272-1.211.247-2.17 1.184-2.418 2.394C.02 6.142 0 8.002 0 8.002s.02 1.86.229 3.337c.248 1.21 1.207 2.147 2.418 2.394 1.18.242 4.053.272 5.303.272h.101c1.25 0 4.123-.03 5.303-.272 1.211-.247 2.17-1.184 2.418-2.394.209-1.477.229-3.337.229-3.337s-.02-1.86-.229-3.337c-.248-1.21-1.207-2.147-2.418-2.394-1.18-.242-4.053-.272-5.303-.272zM6.3 10.7V5.3L10.7 8l-4.4 2.7z"/>
</svg>

<svg xmlns="http://www.w3.org/2000/svg" width="36" height="40" fill="currentColor" class="bi bi-google" viewBox="0 0 16 16" color='#c5a472'>
  <path d="M15.545 6.558a9.4 9.4 0 0 1 .139 1.626c0 2.434-.87 4.492-2.384 5.885h.002C11.978 15.292 10.158 16 8 16A8 8 0 1 1 8 0a7.7 7.7 0 0 1 5.352 2.082l-2.284 2.284A4.35 4.35 0 0 0 8 3.166c-2.087 0-3.86 1.408-4.492 3.304a4.8 4.8 0 0 0 0 3.063h.003c.635 1.893 2.405 3.301 4.492 3.301 1.078 0 2.004-.276 2.722-.764h-.003a3.7 3.7 0 0 0 1.599-2.431H8v-3.08z"/>
</svg> */}

<div className="flex justify-center space-x-5 mt-3">
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white hover:text-white bg-[#D1AB66] transition-all duration-300 border-2  rounded-full w-12 h-12 flex items-center justify-center hover:bg-[#53040E]"
        >
          <i className="fa-brands fa-facebook-f text-xl"></i>
        </a>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white hover:text-white bg-[#D1AB66] transition-all duration-300 border-2  rounded-full w-12 h-12 flex items-center justify-center hover:bg-[#53040E]"
        >
          <i className="fa-brands fa-instagram text-xl"></i>
        </a>
        <a
          href="https://youtube.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white hover:text-white bg-[#D1AB66] transition-all duration-300 border-2  rounded-full w-12 h-12 flex items-center justify-center hover:bg-[#53040E]"
        >
          <i className="fa-brands fa-youtube text-xl"></i>
        </a>
        <a
          href="https://google.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white hover:text-white bg-[#D1AB66] transition-all duration-300 border-2  rounded-full w-12 h-12 flex items-center justify-center hover:bg-[#53040E]"
        >
          <i className="fa-brands fa-google text-xl"></i>
        </a>
      </div>
      </div>

      {/* Shop Section */}
      <div className="flex flex-col space-y-2">
        <p className="federo text-[#5D001E] font-bold text-lg">SHOP</p>
        {/* <p className="text-[#5D001E]">WHAT'S NEW</p> */}
        {/* <p className="text-[#5D001E]">SAREES</p>
        <p className="text-[#5D001E]">DHOTI</p>
        <p className="text-[#5D001E]">Bulk Orders</p> */}
        <Link to="/whatsnew">WHAT'S NEW</Link>
        <Link to="/saree">SAREES</Link>
        <Link to="/dhoti">DHOTI</Link>
        <Link to="">BULK ORDERS</Link>
      </div>

      {/* Policies Section */}

<div className="flex flex-col space-y-2">
  <p className="federo text-[#5D001E] font-bold text-lg">POLICIES</p>
  <Link to="/privacy-policy">PRIVACY POLICY</Link>
  <Link to="/terms-conditions" >TERMS & CONDITIONS</Link>
  <Link to="/return-policy" >RETURN POLICY</Link>
  <Link to="/shipping-policy" >SHIPPING POLICY</Link>
</div>

    </div>

    <div className='bg-[#5D001E] text-[#D1A666] flex justify-center h-7 text-sm items-center font-extralight'>
      <p>Copyright 2025@Vihaan Ventures</p>
    </div>
    </div>
  );
};



export default Footer;

