import React, { useState } from "react";
import {
  Users,
  ShoppingBag,
  Box,
  LayoutDashboard,
  Settings,Plus
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const AdminSidebar = () => {
  const [active, setActive] = useState("dashboard");
  const navigate = useNavigate();

  return (
    <div className="relative z-20 h-screen w-80 bg-white shadow-[6px_0_16px_rgba(0,0,0,0.15)]">
      <h1 className="text-3xl font-bold text-center mt-4 text-blue-700 font-serif">
        ElectroCart
      </h1>

      <div className="ml-2 mt-16">
        <ul className="flex flex-col gap-3">
          <li
            onClick={() => {
              setActive("dashboard");
              navigate("/admin/dashboard");
            }}
            className={`flex items-center gap-4 px-4 py-3 rounded-md cursor-pointer transition-all
              ${
                active === "dashboard"
                  ? "bg-blue-50 border-l-4 border-blue-600 text-blue-900"
                  : "hover:bg-blue-50 text-gray-700"
              }`}
          >
            <LayoutDashboard className="w-6 h-6" />
            Dashboard
          </li>

          <li
            onClick={() => {
              setActive("addProduct");
              navigate("/admin/add-product");
            }}
            className={`flex items-center gap-4 px-4 py-3 rounded-md cursor-pointer transition-all
              ${
                active === "addProduct"
                  ? "bg-blue-50 border-l-4 border-blue-600 text-blue-900"
                  : "hover:bg-blue-50 text-gray-700"
              }`}
          >
            <Plus className="w-6 h-6" />
            Add Product
          </li>


          <li
            onClick={() => {
              setActive("products");
              navigate("/admin/allproducts");
            }}
            className={`flex items-center gap-4 px-4 py-3 rounded-md cursor-pointer transition-all
              ${
                active === "products"
                  ? "bg-blue-50 border-l-4 border-blue-600 text-blue-900"
                  : "hover:bg-blue-50 text-gray-700"
              }`}
          >
            <Box className="w-6 h-6" />
            Products
          </li>

          <li
            onClick={() => {
              setActive("users");
              navigate("/admin/allusers");
            }}
            className={`flex items-center gap-4 px-4 py-3 rounded-md cursor-pointer transition-all
              ${
                active === "users"
                  ? "bg-blue-50 border-l-4 border-blue-600 text-blue-900"
                  : "hover:bg-blue-50 text-gray-700"
              }`}
          >
            <Users className="w-6 h-6" />
            Users
          </li>

          <li
            onClick={() => setActive("orders")}
            className={`flex items-center gap-4 px-4 py-3 rounded-md cursor-pointer transition-all
              ${
                active === "orders"
                  ? "bg-blue-50 border-l-4 border-blue-600 text-blue-900"
                  : "hover:bg-blue-50 text-gray-700"
              }`}
          >
            <ShoppingBag className="w-6 h-6" />
            Orders
          </li>

          <li
            onClick={() => setActive("settings")}
            className={`flex items-center gap-4 px-4 py-3 rounded-md cursor-pointer transition-all
              ${
                active === "settings"
                  ? "bg-blue-50 border-l-4 border-blue-600 text-blue-900"
                  : "hover:bg-blue-50 text-gray-700"
              }`}
          >
            <Settings className="w-6 h-6" />
            Settings
          </li>
        </ul>
      </div>
    </div>
  );
};

export default AdminSidebar;
