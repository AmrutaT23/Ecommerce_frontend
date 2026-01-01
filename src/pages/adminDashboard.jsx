import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useEcommerce } from "../contexts/EcommerceContext";
import { useAdminEcommerce } from "../contexts/AdminContext";
import { Users, ShoppingBag, Box, Plus } from "lucide-react";

const AdminDashboard = () => {
  const { logout, logoutLoading } = useEcommerce();
  const { users, fetchUsers, allProducts, fetchProducts } =
    useAdminEcommerce();

 
  const totalUsers =
    users?.filter((user) => user.role !== "admin").length || 0;

  const totalProducts = allProducts?.length || 0;

  return (
    <div className="flex w-full h-screen">
      <div className="bg-gradient-to-r from-slate-500 to-slate-800 w-full">
        {/* HEADER */}
        <div className="flex bg-white rounded-2xl mt-8 w-[95%] h-20 m-auto items-center justify-between px-10">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>

          <button
            disabled={logoutLoading}
            onClick={logout}
            className="h-10 w-20 shadow-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded"
          >
            LogOut
          </button>
        </div>

        {/* CARDS */}
        <div className="flex gap-4 mt-10 px-4">
          {/* USERS */}
          <Link to="/admin/allusers">
            <div className="w-80 h-40 bg-white rounded-lg flex flex-col justify-center shadow-2xl hover:-translate-y-2 transition">
              <div className="flex items-center justify-between px-6">
                <span className="font-bold text-xl text-gray-500">
                  Total Users
                </span>
                <div className="bg-violet-400 p-2 rounded-xl">
                  <Users className="w-6 h-6 text-white" />
                </div>
              </div>

              <div className="mt-4 text-3xl font-bold text-gray-800 px-6">
                {totalUsers}
              </div>
            </div>
          </Link>

          {/* ORDERS (STATIC FOR NOW) */}
          <div className="w-80 h-40 bg-white rounded-lg flex flex-col justify-center shadow-2xl hover:-translate-y-2 transition">
            <div className="flex items-center justify-between px-6">
              <span className="font-bold text-xl text-gray-500">
                Total Orders
              </span>
              <div className="bg-violet-400 p-2 rounded-xl">
                <ShoppingBag className="w-6 h-6 text-white" />
              </div>
            </div>

            <div className="mt-4 text-3xl font-bold text-gray-800 px-6">
              0
            </div>
          </div>

          {/* PRODUCTS */}
          <Link to="/admin/allproducts">
            <div className="w-80 h-40 bg-white rounded-lg flex flex-col justify-center shadow-2xl hover:-translate-y-2 transition">
              <div className="flex items-center justify-between px-6">
                <span className="font-bold text-xl text-gray-500">
                  Products
                </span>
                <div className="bg-violet-400 p-2 rounded-xl">
                  <Box className="w-6 h-6 text-white" />
                </div>
              </div>

              <div className="mt-4 text-3xl font-bold text-gray-800 px-6">
                {totalProducts}
              </div>
            </div>
          </Link>
        </div>

        {/* ADD PRODUCT */}
        {/* <Link to="/admin/add-product">
          <div className="w-[50%] h-40 bg-white rounded-2xl shadow-xl flex flex-col items-center justify-center mt-10 m-auto hover:-translate-y-1 transition">
            <div className="w-16 h-16 rounded-full bg-indigo-500 flex items-center justify-center mb-4">
              <Plus className="w-8 h-8 text-black" />
            </div>

            <h2 className="text-xl font-semibold text-gray-800">
              Add Product
            </h2>

            <p className="text-sm text-gray-500 text-center mt-2 px-6">
              Create and publish new products to your store
            </p>
          </div>
        </Link> */}
      </div>
    </div>
  );
};

export default AdminDashboard;
