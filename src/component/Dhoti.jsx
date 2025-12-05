import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Dhoti = () => {
  const [subcategories, setSubcategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const BASE_URL = "https://swarnakriti-s3.s3.eu-north-1.amazonaws.com/swarnakriti-s3-bucket/";
  const API_URL = "https://swarnakriti-api.technolitics.com/api/v1/subcategory/allByCategorySlug/dhoti";

  useEffect(() => {
    axios
      .get(API_URL)
      .then((response) => {
        if (response.data.status && response.data.subcategory.length > 0) {
          setSubcategories(response.data.subcategory);
        } else {
          setSubcategories([]); // Empty array when no data
        }
      })
      .catch((error) => setError(error.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FEF0E2] via-white to-[#FEF0E2]">
      
      {/* Title */}
      

      {/* Subcategories Section */}
      <div className="flex flex-col items-center p-6 mt-12">
        {loading ? (
          <p className="text-center text-lg">Loading collections...</p>
        ) : error ? (
          <p className="text-center text-red-500">Error: {error}</p>
        ) : subcategories.length === 0 ? (
          <p className="federo text-6xl text-center text-black mt-25">Dhoti is not available</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
            {subcategories.map((subcategory) => (
              <div key={subcategory._id} className="border rounded-lg p-4 shadow-lg">
                <img
                  src={`${BASE_URL}${subcategory.desktopImage}`}
                  alt={subcategory.name}
                  className="w-full h-64 object-cover rounded-md"
                />
                <h3 className="text-xl font-semibold mt-4">{subcategory.name}</h3>
                <p className="text-gray-700">{subcategory.subTitle}</p>
                <p className="text-sm text-gray-500">{subcategory.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dhoti;
