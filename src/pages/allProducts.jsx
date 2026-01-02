import React, { useEffect,useParams } from "react";
import { useAdminEcommerce } from "../contexts/AdminContext";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../config";

const AllProducts = () => {
  const { allProducts,deleteProduct, } = useAdminEcommerce();
  const navigate = useNavigate();
  
 

  
  return (
    <div className="min-h-screen px-8 py-8 bg-gradient-to-r from-slate-500 to-slate-800 w-full">
      <div className="bg-white p-10 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold mb-8">All Products</h1>

        <div className="grid grid-cols-[60px_300px_260px_160px_1fr] font-semibold text-gray-500 border-b pb-3">
          <p>ID</p>
          <p>NAME</p>
          <p>CATEGORY</p>
          <p>PRICE</p>
        </div>

        {allProducts.length === 0 ? (
          <div className="text-center py-10 text-gray-500">
            No Products Found
          </div>
        ) : (
          allProducts.map(product => (
            <div
              key={product.id}
              className="grid grid-cols-[60px_300px_260px_160px_1fr] items-center border-b py-4"
            >
              <div className="font-semibold">{product.id}</div>

              <div className="flex items-center gap-4">
                <img
                  src={
                    product.product_image
                      ? product.product_image.startsWith("http")
                        ? product.product_image
                        : `${BASE_URL}${product.product_image}`
                      : "https://i.pinimg.com/736x/d2/9e/52/d29e52c8cfec7320b1fe09c8421c4156.jpg"
                  }
                  alt={product.product_name}
                  className="w-12 h-12 rounded object-cover shadow-black shadow-xs"
                />


                <span className="font-medium">{product.product_name}</span>
              </div>

              <div>{product.category_name || "-"}</div>
              <div>{product.price || "-"}</div>

              <div className="flex gap-4">
                <button 
                onClick={()=>navigate(`/admin/edit-product/${product.id}`)}
                className="bg-green-600 text-white font-bold text-sm cursor-pointer p-1 rounded-lg">Update</button>
                <button onClick={() => deleteProduct(product.id)} className="bg-red-600 font-bold text-sm text-white cursor-pointer p-1 rounded-lg">Delete</button>
              </div>
              
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AllProducts;
