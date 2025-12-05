import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const ProductDetails = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isDescriptionOpen, setIsDescriptionOpen] = useState(false); // State for dropdown

    // Base URL for image storage
    const BASE_URL = "https://swarnakriti-s3.s3.eu-north-1.amazonaws.com/swarnakriti-s3-bucket/";

    useEffect(() => {
        const fetchProductDetails = async () => {
            try {
                const response = await fetch(`https://swarnakriti-api.technolitics.com/api/v1/product/one/${id}`);
                if (!response.ok) {
                    throw new Error("Product not found");
                }
                const data = await response.json();
                setProduct(data.data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchProductDetails();
    }, [id]);

    if (loading) return <h2>Loading...</h2>;
    if (error) return <h2>{error}</h2>;
    if (!product) return <h2>Product not found.</h2>;

    // Extract color variants and their images
    const colorVariant = product.variants.find(variant => variant.title === "Color");
    const colorOptions = colorVariant?.options || [];
    const colorImages = colorVariant?.images || [];

    return (
        <div className="max-w-7xl mx-auto p-6 grid md:grid-cols-2 gap-10">
            {/* Left: Product Images */}
            <div className="grid grid-cols-2 gap-4">
                {product.images?.map((category, index) => (
                    category.values.map((img, imgIndex) => (
                        <img 
                            key={`${index}-${imgIndex}`} 
                            src={img.url.startsWith("http") ? img.url : `${BASE_URL}${img.id}`} 
                            alt={`Product ${index + 1}`} 
                            className="w-100% h-100%  shadow-md" 
                        />
                    ))
                ))}
            </div>

            {/* Right: Product Info */}
            <div>
                <h1 className="federo text-2xl font-bold text-black mb-4">{product.title}</h1>
                <p className="text-[#AF7346] font-semibold">SKU: {product.sku}</p>
                <p className="federo text-2xl text-black font-bold mt-4">INR {product.perProductPrice}</p>

                {/* Choose Color */}
                <div className="mt-4">
                    <h3 className="federo text-lg font-semibold">Choose Color</h3>
                    <div className="flex gap-2 mt-2">
                        {colorOptions.map((color, index) => (
                            <div key={index} className="flex flex-col items-center">
                                <div 
                                    className="w-20 h-20 rounded-full border-2 border-gray-300 overflow-hidden"
                                    style={{ 
                                        backgroundImage: `url(${BASE_URL}${colorImages[index]})`, 
                                        backgroundSize: 'cover' 
                                    }}
                                ></div>
                                <p className="text-sm font-light capitalize mt-1">{color}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Choose Size */}
                <div className="mt-4">
                    <h3 className="federo text-lg font-semibold">Choose Size</h3>
                    <div className="flex gap-3 mt-2">
                        {product.variants.find(variant => variant.title === "Size")?.options.map((size, index) => (
                            <button key={index} className="px-4 py-2 border rounded-lg text-sm font-medium">{size}</button>
                        ))}
                    </div>
                </div>

                {/* Buttons */}
                <div className="mt-6 flex gap-4">
                    <button className="w-12 h-12 flex items-center justify-center rounded-full border border-[#AF7346] text-[#AF7346]">
                        <i className="fa-regular fa-heart text-2xl text-red-900"></i>
                    </button>
                    <button className="px-6 py-3 bg-[#FFFFFF] text-[#AF7346] border-2 border-[#AF7346] rounded-full font-semibold">
                        Add to Cart
                    </button>
                    <button className="feredo px-6 py-3 bg-[#AF7346] text-white rounded-full font-semibold">Buy Now</button>
                </div>

                {/* Product Description with Dropdown */}
                <div className="mt-6">
                    <div 
                        className="flex justify-between items-center cursor-pointer"
                        onClick={() => setIsDescriptionOpen(!isDescriptionOpen)}
                    >
                        <h3 className="text-lg font-semibold">Product Details</h3>
                        <svg 
                            xmlns="http://www.w3.org/2000/svg" 
                            width="24" 
                            height="24" 
                            viewBox="0 0 24 24" 
                            fill="none" 
                            stroke="currentColor" 
                            strokeWidth="2" 
                            strokeLinecap="round" 
                            strokeLinejoin="round" 
                            className={`h-6 w-6 transform transition-transform ${isDescriptionOpen ? "rotate-180" : ""}`}
                        >
                            <path d="m6 9 6 6 6-6" />
                        </svg>
                    </div>
                    <div 
                        className={`overflow-hidden transition-all duration-300 ${isDescriptionOpen ? "max-h-96" : "max-h-0"}`}
                    >
                        <p className="text-gray-700 mt-2" dangerouslySetInnerHTML={{ __html: product.description }}></p>
                       <br></br>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default ProductDetails;