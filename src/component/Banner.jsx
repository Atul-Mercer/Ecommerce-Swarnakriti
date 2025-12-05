import React, { useEffect, useState } from "react";
import axios from "axios";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import image from "../assets/authenticSilk.svg";
import image2 from "../assets/weavingIcon.svg";
import image3 from "/Users/atul/Desktop/Swarnakriti/Skriti/src/assets/traditionalDesign.svg";
import vedio from "/Users/atul/Desktop/Swarnakriti/Skriti/src/assets/-9IY6QRFK-SWARNAKRITIHEROVIDEO.mp4";
import { Link } from "react-router-dom";

const BASE_URL = "https://swarnakriti-s3.s3.eu-north-1.amazonaws.com/swarnakriti-s3-bucket/";
 
function BannerSlider() {
  const [bannerData, setBannerData] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [testimonialLoading, setTestimonialLoading] = useState(true);
  const [error, setError] = useState(null);
  const [testimonialError, setTestimonialError] = useState(null);
  const [blogs, setBlogs] = useState([]);
 
  const [page, setPage] = useState(1);
 
  useEffect(() => {
    axios
      .get("https://swarnakriti-api.technolitics.com/api/v1/banner/allDeskTopBanner")
      .then((response) => setBannerData(response.data.banners))
      .catch((error) => console.error("Error fetching banners:", error));
  
    axios
      .get("https://swarnakriti-api.technolitics.com/api/v1/subcategory/allByCategorySlug/sarees")
      .then((response) => {
        if (response.data.status) {
          setSubcategories(response.data.subcategory);
        } else {
          throw new Error("Failed to fetch subcategories");
        }
      })
      .catch((error) => setError(error.message))
      .finally(() => setLoading(false));
  
    axios
      .get("https://swarnakriti-api.technolitics.com/api/v1/testimonials/all")
      .then((response) => {
        if (response.data.testimonials) {
          setTestimonials(response.data.testimonials);
        } else {
          throw new Error("Invalid testimonials data format");
        }
      })
      .catch((error) => setTestimonialError(error.message))
      .finally(() => setTestimonialLoading(false));
  }, []);
  
  // ✅ Separate useEffect for fetching blogs
  useEffect(() => {
    axios
      .get(`https://swarnakriti-api.technolitics.com/api/v1/blog/all/web?page=${page}&limit=4`)
      .then((response) => {
        if (response.data.status) {
          setBlogs(response.data.data);
        } else {
          throw new Error("Failed to fetch blogs");
        }
      })
      .catch((error) => setError(error.message))
      .finally(() => setLoading(false));
  }, [page]); // ✅ This should be separate and depend on `page`
  
  return (
    <>
      <div className="banner-container ">
        {bannerData.length > 0 ? (
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            loop={true}
            // navigation
            // pagination={{ clickable: true }}
            slidesPerView={1}
            lazy
          >
            {bannerData.map((banner) => (
              <SwiperSlide key={banner._id}>
                <div className="banner-slide">
                  {banner.fileType === "ATTACH_IMAGE" ? (
                    <img
                      src={`${BASE_URL}${banner.bannerImage}`}
                      alt={banner.bannerTitle}
                      className="banner-image "
                    />
                  ) : (
                    <video className="banner-video" autoPlay loop muted>
                      <source src={`${BASE_URL}${banner.bannerVideo}`} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  )}
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <p>Loading banners...</p>
        )}
      </div>

      {/* Welcome Section */}
      <div className="flex items-center justify-center h-screen mt-[-150px]">
        <div className="text-center">
          <p className="federo text-7xl text-[#000000]">
            Welcome to <span className="text-[#D1A666]">Swarnakriti</span>
          </p>
          <p className="lg:mx-1 lg:mt-8 mt-4 lg:text-base text-sm lg:leading-loose leading-loose lg:tracking-normal tracking-wide text-gray-800 font-public-sans font-extralight w-235">
            Discover the elegance of pure Kanchivaram sarees at Swarnakriti. Each piece is crafted with authenticity and tradition in mind, perfect for weddings, special occasions, and timeless heirloom collections. Explore our exclusive saree range below, or browse our full collection to find a saree that speaks to you!
          </p>
        </div>
      </div>

      {/* Features Section */}
      <div className="flex flex-row items-center justify-center h-screen text-center space-x-16 mt-[-500px]">
        <div className="flex flex-col items-center text-gray-800">
          <img className="w-25 h-auto" src={image} alt="Authentic Silk" />
          <p className=" mt-4">Authentic Silk</p>
        </div>
        <div className="flex flex-col items-center text-gray-800">
          <img className="w-25 h-auto  " src={image2} alt="150-Yrs. Old Weaving Tech." />
          <p className=" mt-4 text-gray-800">150-Yrs. Old Weaving <span>Tech.</span></p>
        </div>
        <div className="flex flex-col items-center">
          <img className="w-25 h-auto" src={image3} alt="Timeless Designs" />
          <p className=" mt-4 text-gray-800">Timeless Designs</p>
        </div>
      </div>

      {/* Our Collections Section */}
      <div className="flex items-center justify-center mt-[-200px]">
        <p className="federo text-6xl text-[#000000]">Our Collections</p>
      </div>

     {/* Subcategories Section */}{/* Subcategories Section */}
     <div className="flex flex-col items-center p-6 mt-12">
  {loading ? (
    <p className="text-center text-lg">Loading collections...</p>
  ) : error ? (
    <p className="text-center text-red-500">Error: {error}</p>
  ) : (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
      {subcategories.map((subcategory) => (
        <div
          key={subcategory._id}
          className="relative group overflow-hidden shadow-lg"
        >
          {/* Background Image */}
          <img
            src={`${BASE_URL}${subcategory.desktopImage}`}
            alt={subcategory.name}
            className="w-full h-[500px] object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
          />

          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent from-40% to-black opacity-80"></div>

          {/* Subcategory Name - Visible before hover, hidden on hover */}
          <h3 className="federo absolute bottom-6 left-4 right-4 text-center text-3xl font-bold text-white transition-opacity duration-500 group-hover:opacity-0">
            {subcategory.name}
          </h3>

          {/* Name, Subtitle & Button - Hidden before hover, visible on hover */}
          <div className="absolute bottom-6 left-4 right-4 flex flex-col items-center text-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            <h3 className="federo text-3xl font-bold text-white">{subcategory.name}</h3>
            <p className="federo text-lg text-gray-300 mt-3">{subcategory.subTitle}</p>

            {/* View All Button */}
         <Link to="/saree">   <button className="federo border-white text-white border px-6 py-3  rounded-3xl transition-all duration-300 
                   hover:bg-[#D1A666] hover:text-white   flex justify-center items-center h-10 mt-4 ">
  Explore Now
</button>
</Link>

          </div>
        </div>
      ))}
    </div>
  )}
</div>




<Link to="/productDetail">
      <div className="flex justify-center items-center h-screen mt-[-250px]">
  <button className="federo border-black border px-14 py-3 rounded-3xl transition-all duration-300 
                     hover:bg-[#D1A666] hover:text-white">
    View All
  </button>
</div>
</Link>
<div className="flex justify-center items-center h-screen  mt-[-550px]" >
  <h1 className="federo text-7xl">Visit Exclusive Store</h1>
</div>

<div className="flex justify-center items-center mt-[-300px]">
  <video 
    className="w-[80%] h-auto rounded-lg shadow-lg" 
    autoPlay 
    loop 
    muted 
    loading="lazy"
  >
    <source src={vedio} type="video/mp4" />
  </video>
</div>


<div className="flex justify-between items-center w-[80%] mx-auto mt-10">
  {/* Left Side Text */}
  <p className="federo text-3xl text-[#000000] w-[40%]">
    Visit Our Flagship Store in Raipur - Experience It In Person.
  </p>

  {/* Right Side Text */}
  <p className="federo text-xl  text-[#000000] w-[50%] text-right text-[#757373]">
    Shop by our flagship store in Shankar Nagar, Raipur, and explore an exquisite collection of authentic Kanchivaram sarees. Experience the finest craftsmanship up close!
  </p>
</div>

<div className="flex flex-col items-center justify-center h-screen mt-[-100px] space-y-6 mt-[-250px]">
  

  {/* Button */}
  <button className="federo border-black border px-14 py-3 rounded-3xl transition-all duration-300 
                     hover:bg-[#D1A666] hover:text-white ">
    Virtual Shopping Appointment
  </button>
</div>

{/* testimonial */}
{/* Other sections remain unchanged... */}

     {/* Testimonial Section */}
<div className="flex flex-col items-center justify-center mt-20 px-4 mt-[-250px]">
  <h2 className="federo text-6xl text-[#000000] mb-10"> Customers Stories</h2>
  
  {testimonialLoading ? (
    <p className="text-center text-lg">Loading testimonials...</p>
  ) : testimonialError ? (
    <p className="text-center text-red-500">Error: {testimonialError}</p>
  ) : (
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      autoplay={{ delay: 3000, disableOnInteraction: false }}
      loop={true}
      // navigation
      // pagination={{ clickable: true }}
      slidesPerView={1}
      className="w-[90%] md:w-[60%]"
    >
      {testimonials.map((testimonial) => (
        <SwiperSlide key={testimonial._id}>
          <div className="p-8 bg-white  rounded-xl text-center border border-gray-200 transition-all duration-300 ">
            {/* Testimonial Image */}
            <div className="flex justify-center">
              <img 
                src={`${BASE_URL}${testimonial.image}`} 
                alt={testimonial.name} 
                className="w-20 h-20 object-cover rounded-full border-4 border-[#D1A666] "
              />
            </div>

            {/* Testimonial Message */}
            <p className="federo text-xl font-medium text-gray-700 mt-4 ">
              "{testimonial.comment}"
            </p>

            {/* Testimonial Name & Designation */}
            <div className="mt-4">
              <p className="text-[#D1A666] text-lg font-bold">{testimonial.name}</p>
              <p className="text-gray-500 text-sm">{testimonial.designation}</p>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  )}
</div>











<div className="text-center mt-20 px-4">
    <h2 className="federo text-6xl text-[#000000] mb-10">Explore Our Blogs!</h2>
  </div>

<div className="max-w-6xl mx-auto p-6  ml-[-3px]">
  {/* Header */}
 

  {/* Blog List */}
  {loading ? (
    <p className="text-center text-gray-500">Loading blogs...</p>
  ) : error ? (
    <p className="text-center text-red-500">Error: {error}</p>
  ) : blogs && blogs.length > 0 ? (
    <div className="flex">
      {blogs.map((blog) => (
        <div key={blog._id} className="flex flex-col items-center text-center max-w-[400px]">
          {/* Blog Image */}
          {blog.attachFile && (
            <img
              src={`${BASE_URL}${blog.attachFile}`}
              alt={blog.title}
              className="w-[350px] h-[400px] object-cover  shadow-md"
            />
          )}

          {/* Blog Description */}
          {blog.descriptions.length > 0 && (
            <p className="federo text-gray-700 mt-4 w-[100%]">
              {blog.descriptions[0]?.blogDescriptions.split(" ").slice(0, 20).join(" ")}...
            </p>
          )}

          {/* "Explore More" Button */}
          <Link to="/saree">
            <button className="federo border border-black text-black px-6 py-1 rounded-full transition-all duration-300 
              hover:bg-[#D1A666] hover:border-white hover:text-white mt-4">
              Explore More
            </button>
          </Link>
        </div>
      ))}
    </div>
  ) : (
    <p className="text-center text-gray-500">No blogs available.</p>
  )}
</div>


 
    <div className="flex flex-col items-center justify-center mt-20 px-4 mb-[-1000px] " >
      <h2 className="federo text-6xl text-[#000000] mb-10"> Bulk<samp className="federo text-[#D1A666] ">&nbsp;Orders</samp> </h2>
      </div>
      <div className="flex items-center justify-center min-h-screen">
  <p className="federo text-xl text-gray-500 text-center w-[935px] mb-[-1400px]">
    Looking for elegant gifts for events, corporate needs, or weddings? Order Kanjivaram Pure Silk Sarees in bulk and make every occasion unforgettable.
  </p>
</div>
<div className="flex flex-col items-center justify-center h-screen mt-[-100px] space-y-6">
  

  {/* Button */}
  <button className="federo border-black border px-14 py-3 rounded-3xl transition-all duration-300 
                     hover:bg-[#D1A666] hover:text-white hover:border-white mt-[400px]">
    Get in touch today!
  </button>
</div>

    </>
  );
}

export default BannerSlider;
