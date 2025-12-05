import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { NavLink } from 'react-router-dom';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedOccasion, setSelectedOccasion] = useState("");
  const [selectedPrice, setSelectedPrice] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedZari, setSelectedZari] = useState("");
  const [selectedWeaving, setSelectedWeaving] = useState("");

  const BASE_URL = "https://swarnakriti-s3.s3.eu-north-1.amazonaws.com/swarnakriti-s3-bucket/";

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(
          'https://swarnakriti-api.technolitics.com/api/v1/product/byAnyCategory/all?page=1&limit=3&sort=new_arrivals'
        );
        setProducts(response.data.data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Breadcrumb */}
      <div className="text-sm text-gray-600 mb-4">
        <NavLink to="/" className="federo text-black hover:text-[#AF7346]">Home</NavLink> &gt; <span className='federo text-black'>Products</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Filter Sidebar */}
        <div className="md:col-span-1">
          <div className=" p-6 rounded-lg shadow-md">
            <h3 className="federo text-lg font-semibold mb-4 italic">FILTER BY</h3>

            {/* Category Dropdown */}
            <div className="mb-4">
              <h4 className="federo font-medium mb-2">CATEGORY</h4>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full p-2 "
              >
                <option value="">All</option>
                <option value="sarees">Sarees</option>
                <option value="dresses">Dresses</option>
                <option value="accessories">Accessories</option>
              </select>
            </div>

            {/* Occasion Dropdown */}
            <div className="mb-4">
              <h4 className="federo font-medium mb-2">OCCASION</h4>
              <select
                value={selectedOccasion}
                onChange={(e) => setSelectedOccasion(e.target.value)}
                className="w-full p-2 "
              >
                <option value="">All</option>
                <option value="wedding">Wedding</option>
                <option value="party">Party</option>
                <option value="casual">Casual</option>
              </select>
            </div>

            {/* Price Range Dropdown */}
            <div className="mb-4">
              <h4 className="federo font-medium mb-2">PRICE RANGE</h4>
              <select
                value={selectedPrice}
                onChange={(e) => setSelectedPrice(e.target.value)}
                className="w-full p-2 "
              >
                <option value="">All</option>
                <option value="under5000">Under ₹5000</option>
                <option value="5000-10000">₹5000 - ₹10000</option>
                <option value="above10000">Above ₹10000</option>
              </select>
            </div>

            {/* Color Dropdown */}
            <div className="mb-4">
              <h4 className="federo font-medium mb-2">COLOR</h4>
              <select
                value={selectedColor}
                onChange={(e) => setSelectedColor(e.target.value)}
                className="w-full p-2 "
              >
                <option value="">All</option>
                <option value="red">Red</option>
                <option value="blue">Blue</option>
                <option value="green">Green</option>
                <option value="black">Black</option>
                <option value="gold">Gold</option>
              </select>
            </div>

            {/* Zari Dropdown */}
            <div className="mb-4">
              <h4 className="federo font-medium mb-2">ZARI</h4>
              <select
                value={selectedZari}
                onChange={(e) => setSelectedZari(e.target.value)}
                className="w-full p-2"
              >
                <option value="">All</option>
                <option value="pure">Pure Zari</option>
                <option value="tested">Tested Zari</option>
                <option value="artificial">Artificial Zari</option>
              </select>
            </div>

            {/* Weaving Pattern Dropdown */}
            <div className="mb-4">
              <h4 className="federo font-medium mb-2">WEAVING PATTERN</h4>
              <select
                value={selectedWeaving}
                onChange={(e) => setSelectedWeaving(e.target.value)}
                className="w-full p-2 "
              >
                <option value="">All</option>
                <option value="banarasi">Banarasi</option>
                <option value="kanjeevaram">Kanjeevaram</option>
                <option value="patola">Patola</option>
                <option value="tussar">Tussar</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="md:col-span-3">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <NavLink key={product._id} to={`/productDetail/${product.seoSlug}`}>
                <div className=" ">
                  {/* Product Image */}
                  {product.thumbnail && (
                    <img
                      src={`${BASE_URL}${product.thumbnail}`}
                      alt={product.title}
                      className="w-full h-100 object-cover  mb-4"
                    />
                  )}

                  {/* Product Title */}
                  {/* <h2 className="text-2xl font-semibold mb-2 text-[#D1A666]">{product.title}</h2> */}

                  {/* Product Description */}
                  {/* <p className="text-gray-700">
                    {product.description.replace(/<[^>]+>/g, '').split(" ").slice(0, 20).join(" ")}...
                    <span className="text-blue-500 cursor-pointer hover:underline"> Read More</span>
                  </p> */}

                  

                  {/* Product Variants */}
                
                </div>
                <h2 className="federo text-xl font-semibold mb-2 text-black">{product.title}</h2>
                {/* Product Price */}
                <p className="federo text-lg font-bold mt-2">INR ₹{product.perProductPrice}</p>
                {/* <div className="mt-4">
                    <h3 className="text-lg font-semibold">Variants:</h3>
                    <ul className="list-disc list-inside">
                      {product.variants.map((variant, index) => (
                        <li key={index} className="text-gray-600">
                          {variant.title}: {variant.options.join(", ")}
                        </li>
                      ))}
                    </ul>
                  </div> */}
              </NavLink>
            ))}
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductList;
