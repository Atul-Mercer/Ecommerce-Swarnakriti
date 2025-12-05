import React, { useEffect, useState } from 'react';
import logo from '../assets/logo.svg';
import { Link } from 'react-router-dom';
import axios from 'axios';

const BASE_URL = "https://swarnakriti-s3.s3.eu-north-1.amazonaws.com/swarnakriti-s3-bucket/";
const API_URL = "https://swarnakriti-api.technolitics.com/api/v1/subcategory/allByCategorySlug/sarees";

const Header = () => {
  const [subcategories, setSubcategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    axios
      .get(API_URL)
      .then((response) => {
        if (response.data.status) {
          setSubcategories(response.data.subcategory);
        } else {
          throw new Error("Failed to fetch subcategories");
        }
      })
      .catch((error) => setError(error.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Top Banner */}
      <div className="bg-[#53040E] text-[#D1AB66] text-[12px] font-[Public Sans] flex justify-between px-6 py-2 items-center whitespace-nowrap overflow-hidden">
        <div className="marquee-container">
          <div className="marquee-text text-[#D1AB66] text-[13px] animate-marquee">
            DIWALI OFFER : Flat 10% Off on Your First Purchase with a Minimum of 2 Sarees
          </div>
        </div>
        <div className="text-[#D1AB66] text-[13px] flex-grow text-right mx-4 flex items-center justify-end gap-2 ml-[400px]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-circle-check"
          >
            <circle cx="12" cy="12" r="10"></circle>
            <path d="m9 12 2 2 4-4"></path>
          </svg>
          Pure & Authentic Kanchivaram Silks
        </div>
        <div className="text-[#D1AB66] text-[12px] flex-grow text-left">Virtual Shopping</div>
      </div>

      {/* Navigation Bar */}
      <div className="flex bg-[#6a0b1f] h-20 justify-center gap-17 text-amber-50 items-center relative">
        {/* Navigation Links with Hover Effect */}
        <Link
          to="/whatsnew"
          className="relative hover:text-[#D1AB66] transition-all duration-300 group"
        >
          WHAT'S NEW
          <span className="absolute left-0 right-0 -bottom-7 h-[3px] bg-[#D1AB66] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
        </Link>

        {/* SAREES Dropdown */}
        <div
          className="relative group"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <Link
            to="/saree"
            className="relative hover:text-[#D1AB66] transition-all duration-300"
          >
            SAREES
            <span className="absolute left-0 right-0 -bottom-7 h-[3px] bg-[#D1AB66] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
          </Link>

          {/* Dropdown Menu */}
          {isHovered && (
            <div className="absolute mt-2 w-48 shadow-lg rounded-lg z-50 w-full ">
              {loading ? (
                <p className="text-center text-gray-500">Loading...</p>
              ) : error ? (
                <p className="text-center text-red-500">Error: {error}</p>
              ) : (
                  <div className="flex flex-row space-y-20 p-4 w-300">
                           {subcategories.map((subcategory) => (
                             <div
                               key={subcategory._id}
                               className="relative group overflow-hidden shadow-lg "
                             >
                               {/* Background Image */}
                               <img
                                 src={`${BASE_URL}${subcategory.desktopImage}`}
                                 alt={subcategory.name}
                                 className="w-full h-[300px] object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                               />
               
                               {/* Overlay Gradient */}
                               <div className="absolute inset-0 bg-gradient-to-b from-transparent from-40% to-black opacity-80"></div>
               
                               {/* Subcategory Name - Visible before hover, hidden on hover */}
                               <h3 className="federo absolute bottom-6 left-4 right-4 text-center text-3xl font-bold text-white transition-opacity duration-500 group-hover:opacity-0">
                                 {subcategory.name}
                               </h3>
               
                               {/* Name, Subtitle & Button - Hidden before hover, visible on hover */}
                               <div className="absolute bottom-6 left-4 right-4 flex flex-col items-center text-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                                 <h3 className="federo text-3xl font-bold text-white">
                                   {subcategory.name}
                                 </h3>
                                 <p className="federo text-lg text-gray-300 mt-3">
                                   {subcategory.subTitle}
                                 </p>
               
                                 {/* Explore Now Button */}
                                 <Link to="/saree">
                                   <button className="federo border-white text-white border px-14 py-3 rounded-3xl transition-all duration-300 hover:bg-[#D1A666] hover:text-white flex justify-center items-center h-10 mt-4">
                                     Explore Now
                                   </button>
                                 </Link>
                               </div>
                             </div>
                           ))}
                         </div>
              )}
            </div>
          )}
        </div>

        <Link
          to="/dhoti"
          className="relative hover:text-[#D1AB66] transition-all duration-300 group"
        >
          DHOTI
          <span className="absolute left-0 right-0 -bottom-7 h-[3px] bg-[#D1AB66] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
        </Link>
        <Link to="/">
          <img src={logo} alt="Swarnakriti Logo" />
        </Link>
        <Link
          to="/theloom"
          className="relative hover:text-[#D1AB66] transition-all duration-300 group"
        >
          THE LOOM
          <span className="absolute left-0 right-0 -bottom-7 h-[3px] bg-[#D1AB66] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
        </Link>
        <Link
          to="/about"
          className="relative hover:text-[#D1AB66] transition-all duration-300 group"
        >
          ABOUT US
          <span className="absolute left-0 right-0 -bottom-7 h-[3px] bg-[#D1AB66] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
        </Link>

        {/* Icons */}
        <div className="flex gap-5 items-center mr-[-00px]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="currentColor"
            className="bi bi-search"
            viewBox="0 0 16 16"
            color="rgb(255 255 255)"
          >
            <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
          </svg>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="currentColor"
            className="bi bi-person-fill"
            viewBox="0 0 16 16"
            color="rgb(255 255 255)"
          >
            <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6" />
          </svg>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="currentColor"
            className="bi bi-heart"
            viewBox="0 0 16 16"
            color="rgb(255 255 255)"
          >
            <path d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143q.09.083.176.171a3 3 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15" />
          </svg>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="currentColor"
            className="bi bi-bag"
            viewBox="0 0 16 16"
            color="rgb(255 255 255)"
          >
            <path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1m3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default Header;