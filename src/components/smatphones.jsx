import React, { useState, useEffect, useRef } from "react";
import {BASE_URL} from '../config'
import { ShoppingCart } from "lucide-react";
import { FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useEcommerce } from '../contexts/EcommerceContext';

const Smartphones = ({ selectedCategory }) => {
  const { products, addToCart, searchTerm, handleSort, sortOption } = useEcommerce();
  const topRef = useRef(null);
  const hasMounted = useRef(false);

  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }

    if (topRef.current) {
      topRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  }, [selectedCategory]);

  
  const getFilteredProductsByCategory = () => {
    if (!products || !Array.isArray(products)) {
      return [];
    }
    
    if (selectedCategory === "all" || !selectedCategory) {
      return products;
    }
    
    const categoryToFilter = selectedCategory.toLowerCase();
    
    return products.filter(product => {
      if (!product) return false;
      
      
      const category = 
        product.category_name || 
        product.category || 
        product.type || 
        product.product_category;
      
    
      if (!category || typeof category !== 'string') {
        return false;
      }
      
      return category.toLowerCase() === categoryToFilter;
    });
  };

  const categoryProducts = getFilteredProductsByCategory();

  
  const getSearchFilteredProducts = () => {
    if (!searchTerm || !categoryProducts) return categoryProducts;
    
    const term = searchTerm.toLowerCase();
    return categoryProducts.filter((product) => {
      if (!product) return false;
      
      const nameMatch = product.name && 
        typeof product.name === 'string' && 
        product.name.toLowerCase().includes(term);
      
      const categoryMatch = product.category_name && 
        typeof product.category_name === 'string' && 
        product.category_name.toLowerCase().includes(term);
      
      const specsMatch = product.specs && 
        typeof product.specs === 'string' && 
        product.specs.toLowerCase().includes(term);
      
      return nameMatch || categoryMatch || specsMatch;
    });
  };

  
  const getSortedProducts = () => {
    const filtered = getSearchFilteredProducts();
    
    if (!filtered || !Array.isArray(filtered)) {
      return [];
    }
    
    switch(sortOption) {
      case 'lowtohigh':
        return [...filtered].sort((a, b) => (a.price || 0) - (b.price || 0));
      case 'hightolow':
        return [...filtered].sort((a, b) => (b.price || 0) - (a.price || 0));
      case 'review':
        return [...filtered].sort((a, b) => (b.rating || 0) - (a.rating || 0));
      default:
        return filtered;
    }
  };

  const finalProducts = getSortedProducts();

  const handleAddToCart = (product) => {
    if (product && product.id) {
      addToCart(product.id);
    }
  };

  const categoryDisplayName = selectedCategory === "all" 
    ? "All Products" 
    : selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1);

  
  console.log("Products data:", products);
  console.log("Selected category:", selectedCategory);
  console.log("Filtered products:", categoryProducts);
  console.log("Final products:", finalProducts);

  return (
    <div ref={topRef}>
      <div className="flex justify-between mt-4">
        <h1 className="p-1 ml-14 font-bold text-2xl">
          {categoryDisplayName}
          <span className="ml-2 text-sm text-gray-500">
            ({finalProducts.length} products)
          </span>
        </h1>

        <select
          value={sortOption}
          onChange={(e) => handleSort(e.target.value)}
          className="mr-4 border border-gray-300 rounded-lg px-4 p-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
        >
          <option value="feature">Sort: Featured</option>
          <option value="lowtohigh">Price Low → High</option>
          <option value="hightolow">Price High → Low</option>
          <option value="review">Rating</option>
        </select>
      </div>

      {!products || products.length === 0 ? (
        <div className="text-center py-10">
          <h2 className="text-xl text-gray-500">Loading products...</h2>
        </div>
      ) : finalProducts.length === 0 ? (
        <div className="text-center py-10">
          <h2 className="text-xl text-gray-500">No products found in "{categoryDisplayName}" category</h2>
          <p className="text-gray-400">Try selecting a different category</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 place-items-center mt-8 gap-6">
          {finalProducts.map((x) => (
            <div
              key={x.id}
              className="w-full max-w-sm h-auto bg-white rounded-xl shadow-lg p-4 hover:shadow-xl transition-shadow"
            >
              <Link to={`/product/${x.id}`}>
                <img 
                  className="w-full h-60 object-cover rounded-md"
                  src={
                    x.image
                      ? x.image.startsWith("http")
                        ? x.image
                        : `${BASE_URL}${x.image}`
                      : "https://i.pinimg.com/736x/d2/9e/52/d29e52c8cfec7320b1fe09c8421c4156.jpg"
                  }
                  alt={x.name || 'Product image'}
                />

                <h2 className="text-gray-500 text-sm mt-2">
                  {x.category_name || x.category || 'Uncategorized'}
                </h2>

                <h1 className="font-bold text-lg mt-1">{x.name || 'Unnamed Product'}</h1>
                <h2 className="text-gray-600 text-sm mt-1">{x.specs || 'No description available'}</h2>

                <div className="flex text-yellow-500 text-md my-2">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>
              </Link>
              
              <div className="flex justify-between items-center mt-4">
                <h1 className="font-bold text-xl text-cyan-500 hover:text-emerald-500 duration-200">
                  ₹{x.price || 'N/A'}
                </h1>

                <button
                  onClick={() => handleAddToCart(x)}
                  className="cursor-pointer flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-emerald-500 text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
                >
                  <ShoppingCart size={18} /> Add
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Smartphones;