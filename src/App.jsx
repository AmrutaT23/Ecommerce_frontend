import React from "react";
import { Toaster } from "react-hot-toast";
import Header from "./components/header.jsx";
import Home from "./components/home.jsx";
import Cart from "./components/cart.jsx";
import ProductDetails from "./components/productDetails.jsx";
import Login from "./components/login.jsx";
import Profile from "./components/profile.jsx";
import AdminDashboard from "./pages/adminDashboard.jsx";
import AddProduct from "./pages/addProdct.jsx";
import AllUsers from "./pages/allUsers.jsx";
import AdminLayout from "./layouts/adminLayout.jsx";
import AllProducts from "./pages/allProducts.jsx";

import { Routes, Route, Navigate } from "react-router-dom";
import { useEcommerce } from "./contexts/EcommerceContext.jsx";
import { AdminContextProvider } from "./contexts/AdminContext.jsx";


const App = () => {
  const { isLogin, profile } = useEcommerce();

  
  if (isLogin === null || (isLogin && !profile)) {
    return <div className="text-center mt-20 text-lg">Loading...</div>;
  }

  return (
    <>
     
      {isLogin && profile?.role !== "admin" && <Header />}

      <Routes>
        {/* ===== NOT LOGGED IN ===== */}
        {!isLogin && (
          <>
            <Route path="/login" element={<Login />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </>
        )}

        {/* ===== ADMIN ROUTES ===== */}
        {isLogin && profile?.role === "admin" && (
          <>
            <Route path="/admin" element={<AdminLayout />}>

              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="add-product" element={<AddProduct />} />
              <Route path="edit-product/:id" element={<AddProduct />} />
              <Route path="allusers" element={<AllUsers />} />
              <Route path="allproducts" element={<AllProducts />} />

              <Route index element={<Navigate to="dashboard" replace />} />
            </Route>

            <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
          </>
        )}


        {/* ===== USER ROUTES ===== */}
        {isLogin && profile?.role !== "admin" && (
          <>
            <Route path="/" element={<Home />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </>
        )}
      </Routes>

      <Toaster
        position="top-center"
        toastOptions={{
          duration: 1000,
          style: { background: "black", color: "white" },
        }}
      />
    </>
  );
};

export default App;