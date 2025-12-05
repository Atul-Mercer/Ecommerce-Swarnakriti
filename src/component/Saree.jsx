import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const BASE_URL = "https://swarnakriti-s3.s3.eu-north-1.amazonaws.com/swarnakriti-s3-bucket/";
const API_URL = "https://swarnakriti-api.technolitics.com/api/v1/subcategory/allByCategorySlug/sarees";

const View = () => {
  const [subcategories, setSubcategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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
    <div className="min-h-screen bg-gradient-to-b from-[#FEF0E2] via-white to-[#FEF0E2] mt-[300px]">
      {/* Our Collections Section */}
      <div className="flex items-center justify-center mt-[-200px]">
        <p className="federo text-6xl text-[#000000]">Our Collections</p>
      </div>

      {/* Subcategories Section */}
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
                className="relative group overflow-hidden shadow-lg "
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
    </div>
  );
};

export default View;
