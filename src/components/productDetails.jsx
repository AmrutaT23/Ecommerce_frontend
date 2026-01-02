import React, { useEffect, useState } from 'react';
import {BASE_URL} from '../config'
import { FaStar } from 'react-icons/fa';
import { useParams, Link } from 'react-router-dom';
import { useEcommerce } from '../contexts/EcommerceContext';

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart, getProductById, getProductImagesById } = useEcommerce();

  const product = getProductById(parseInt(id));

  const [productImages, setProductImages] = useState([]);
  const [changeImg, setChangeImg] = useState("");

  useEffect(() => {
    if (!product) return;

    const fetchImages = async () => {
      try {
        let images = await getProductImagesById(product.id);

        // Prepend full URL if images are stored locally
        const fullUrls = images.map(img => 
          img.startsWith('http') ? img : `${BASE_URL}${img}`
        );

        setProductImages(fullUrls);
        setChangeImg(fullUrls[0] || "https://via.placeholder.com/400");
      } catch (err) {
        console.error("Failed to load images:", err);
      }
    };

    fetchImages();
  }, [product, getProductImagesById]);

  if (!product) {
    return (
      <div className="p-8">
        <Link to="/" className="text-green-600 text-md font-medium mb-4 inline-block">
          ← Back to Home
        </Link>
        <div className="text-center mt-10">
          <h2 className="text-2xl font-bold text-red-600">Product Not Found</h2>
          <p className="mt-2">The product you are looking for does not exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      <button className="text-green-600 text-md font-medium ml-6 mt-4 absolute">
        <Link to="/">← Back</Link>
      </button>

      <div className='flex flex-col md:flex-row pt-12'>
        {/* Left: Product Images */}
        <div className='w-full md:w-1/2 flex flex-col items-center'>
          <div className='mb-8'>
            <img
              className='shadow-xl max-h-96 w-auto object-contain'
              src={changeImg}
              alt={product.name}
            />
          </div>

          {/* Thumbnails */}
          {productImages.length > 0 && (
            <div className='flex gap-4 flex-wrap justify-center'>
              {productImages.map((img, index) => (
                <img
                  key={index}
                  onClick={() => setChangeImg(img)}
                  className={`w-20 h-20 rounded-xl shadow-lg cursor-pointer border-2 ${changeImg === img ? 'border-blue-500' : 'border-transparent'}`}
                  src={img}
                  alt={`Product view ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Details */}
        <div className='w-full md:w-1/2 px-4 md:px-8 lg:px-20 py-8 flex flex-col gap-6'>
          <h2 className='text-blue-500 text-md uppercase'>{product.category}</h2>
          <h1 className='font-bold text-3xl'>{product.name}</h1>

          <p className='text-lg text-gray-700'>{product.description || 'No description available.'}</p>

          <div>
            <h3 className="text-4xl font-bold text-black">₹{product.price}</h3>
            {product.originalPrice && (
              <p className="text-gray-500 line-through text-lg">₹{product.originalPrice}</p>
            )}
            <p className="text-green-600 font-medium mt-1">Free Delivery</p>
          </div>

          <div className='flex items-center gap-4'>
            <div className="flex text-yellow-500 text-lg">
              <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
            </div>
            <div className='text-md text-gray-600'>
              ({product.reviews || 0} reviews)
            </div>
          </div>

          <button
            onClick={() => addToCart(product.id)}
            className='text-white text-xl font-bold bg-gradient-to-r from-cyan-500 to-emerald-500 py-3 px-8 rounded-lg hover:shadow-2xl transition-shadow duration-300 w-full md:w-auto'
          >
            Add To Cart
          </button>

          <div className="mt-8">
            <h3 className="text-2xl font-bold mb-4">Product Features</h3>
            <ul className="space-y-3 text-gray-700 text-lg">
              <li className="flex items-start"><span className="text-green-500 mr-2">✓</span>High quality materials</li>
              <li className="flex items-start"><span className="text-green-500 mr-2">✓</span>1 year warranty</li>
              <li className="flex items-start"><span className="text-green-500 mr-2">✓</span>Free returns within 30 days</li>
              <li className="flex items-start"><span className="text-green-500 mr-2">✓</span>24/7 customer support</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
