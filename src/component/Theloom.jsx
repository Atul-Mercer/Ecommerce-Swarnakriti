import React, { useEffect, useState } from 'react';

const Lookbook = () => {
  const [lookbookData, setLookbookData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const BASE_URL = "https://swarnakriti-s3.s3.eu-north-1.amazonaws.com/swarnakriti-s3-bucket/";

  useEffect(() => {
    const fetchLookbookData = async () => {
      try {
        const response = await fetch('https://swarnakriti-api.technolitics.com/api/v1/lookbook/all');
        const data = await response.json();
        setLookbookData(data.data); // assuming 'data.data' is the array of lookbook items
      } catch (error) {
        setError('Failed to fetch lookbook data');
      } finally {
        setLoading(false);
      }
    };

    fetchLookbookData();
  }, []);

  if (loading) {
    return <p className="text-center text-gray-500">Loading Lookbook...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500">{error}</p>;
  }

  return (
    <div className="lookbook-container">
      {lookbookData && lookbookData.length > 0 ? (
        lookbookData.map((lookbook) => (
          <div key={lookbook._id} className="lookbook-item p-5 border rounded-lg shadow-lg">
            

            <div className="image-gallery grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {lookbook.descriptions.map((desc, index) => (
                <div key={desc._id} className="image-container">
                  <img
                    src={`${BASE_URL}${desc.file}`}
                    alt={`Lookbook image ${index + 1}`}
                    className="w-full h-80 object-cover rounded-lg"
                    
                  />
                  <h2 className="federo text-xl font-semibold text-center">{lookbook.title}</h2>
                  <h3 className="federo text-sm font-medium text-center text-gray-700 mb-4">{lookbook.subTitle}</h3>
                </div>
              ))}
            </div>

            {lookbook.backLink && (
              <a
                href={lookbook.backLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 block text-center text-blue-500 hover:underline"
              >
          
              </a>
            )}
          </div>
        ))
      ) : (
        <p className="text-center text-gray-500">No lookbooks available.</p>
      )}
    </div>
  );
};

export default Lookbook;
