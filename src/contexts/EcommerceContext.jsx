import React, { useContext, createContext, useState, useEffect } from "react";
import toast from "react-hot-toast";
import { EyeOff, Eye } from 'lucide-react';

const EcommerceContext = createContext();

export function EcommerceProvider({ children }) {
  const [cartCount, setCartCount] = useState(0);
  const [cartItems, setCartItems] = useState([]);
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("feature");

  // Login Logic
  const [getPassword, setGetPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [add, setAdd] = useState([]);
  const [showSignUp, setShowSignUp] = useState(false);
  const [getEmail, setGetEmail] = useState("");
  const [isLogin, setIsLogin] = useState(null);

  const [icon, setIcon] = useState(<EyeOff />);
  const [type, setType] = useState("password");
  const [check, setIsCheck] = useState(false);

  const [profile, setProfile] = useState(null);
  const [logoutLoading, setLogoutLoading] = useState(false);

  // 1️⃣ Auth check
  useEffect(() => {
    fetch("http://localhost:5000/log-auth", { credentials: "include" })
      .then(res => res.json())
      .then(data => {
        const loggedIn = !!data.loggedIn;
        setIsLogin(loggedIn);
        if (loggedIn) fetchProfile();
      })
      .catch(() => setIsLogin(false));
  }, []);

  // 2️⃣ Fetch products
  useEffect(() => {
    fetch("http://localhost:5000/products", { credentials: "include" })
      .then(res => res.json())
      .then(data => {
        // Now map images: main image + sub images
        const formattedProducts = data.map(product => ({
          ...product,
          images: [product.image].filter(Boolean) // main image initially
        }));
        setProducts(formattedProducts);
      })
      .catch(err => console.error(err));
  }, []);

  // 3️⃣ Load cart after products + login
  useEffect(() => {
    if (isLogin && products.length > 0) {
      fetchCartItems();
    }
  }, [isLogin, products]);

  const fetchCartItems = async () => {
    try {
      const response = await fetch("http://localhost:5000/cart", { credentials: "include" });
      if (response.status === 401) {
        setCartItems([]);
        setCartCount(0);
        setIsLogin(false);
        return;
      }
      const cartData = await response.json();
      let combinedItems = [];
      let totalCount = 0;

      cartData.forEach(cartItem => {
        const product = products.find(p => p.id === cartItem.product_id);
        if (product) {
          combinedItems.push({ ...product, quantity: cartItem.quantity });
          totalCount += cartItem.quantity;
        }
      });

      setCartItems(combinedItems);
      setCartCount(totalCount);
    } catch (error) {
      console.error("Error fetching cart:", error);
    }
  };

  const fetchProfile = async () => {
    try {
      const res = await fetch("http://localhost:5000/profile", { credentials: "include" });
      if (!res.ok) return;
      const data = await res.json();
      setProfile(data);
    } catch (err) {
      console.error("Error fetching profile:", err);
    }
  };

  const addToCart = async (productId) => {
    try {
      const response = await fetch("http://localhost:5000/cart", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product_id: productId })
      });
      const data = await response.json();
      if (response.status === 401) {
        toast.error("Please login first to add to cart");
        return;
      }
      toast.success(data.message);
      await fetchCartItems();
    } catch (error) {
      console.error("Error adding to cart:", error);
      toast.error("Failed to add to cart");
    }
  };

  const removeFromCart = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/cart/${id}`, { method: "DELETE", credentials: "include" });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.message);
        return;
      }
      toast.success(data.message);
      setCartItems(prev => {
        const updated = prev.filter(item => item.id !== id);
        setCartCount(updated.reduce((sum, item) => sum + item.quantity, 0));
        return updated;
      });
    } catch (err) {
      console.error(err);
      toast.error("Failed to remove product");
    }
  };

  const updateQuantity = async (id, newQuantity) => {
    if (newQuantity < 1) { await removeFromCart(id); return; }

    setCartItems(prev => {
      const updated = prev.map(item => item.id === id ? { ...item, quantity: newQuantity } : item);
      setCartCount(updated.reduce((sum, item) => sum + item.quantity, 0));
      return updated;
    });

    try {
      const res = await fetch("http://localhost:5000/cart", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ product_id: id, quantity: newQuantity }),
      });
      const data = await res.json();
      if (!res.ok) toast.error(data.message);
    } catch (err) {
      console.error(err);
      toast.error("Failed to update quantity");
    }
  };

  const getProductsByCategory = (category) => {
    if (category === 'all') return products;
    return products.filter(product => product.category.toLowerCase() === category.toLowerCase());
  };

  const getProductById = (id) => {
    return products.find(product => product.id === id);
  };

  // 🔹 New: Fetch all images for a product
  const getProductImagesById = async (productId) => {
    try {
      const res = await fetch(`http://localhost:5000/product-images/${productId}`);
      if (!res.ok) return [];
      const images = await res.json();
      return images.map(img => img.image_url); // array of image URLs
    } catch (err) {
      console.error("Failed to fetch product images:", err);
      return [];
    }
  };

  const searchProduct = (term) => setSearchTerm(term.toLowerCase().trim());

  const handleSort = (value) => {
    setSortOption(value);
    if (value === "feature") {
      fetch("http://localhost:5000/products")
        .then(res => res.json())
        .then(data => setProducts(data));
      return;
    }
    const sorted = [...products];
    if (value === "lowtohigh") sorted.sort((a, b) => a.price - b.price);
    else if (value === "hightolow") sorted.sort((a, b) => b.price - a.price);
    else if (value === "review") sorted.sort((a, b) => b.reviews - a.reviews);
    setProducts(sorted);
  };

  // Login Logic
  useEffect(() => {
    const storedUsers = localStorage.getItem("UserData");
    if (storedUsers) setAdd(JSON.parse(storedUsers));
  }, []);

  const toggleForm = () => {
    setShowSignUp(!showSignUp);
    setGetEmail(""); setGetPassword(""); setConfirm("");
  };

  const handleSignUp = async () => {
    if (!getEmail || !getPassword || !confirm) { toast.error("All fields required"); return; }
    if (getPassword !== confirm) { toast.error("Passwords do not match"); return; }
    try {
      const res = await fetch("http://localhost:5000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: getEmail, password: getPassword })
      });
      const data = await res.json();
      if (!res.ok) { toast.error(data.message); return; }
      toast.success(data.message); toggleForm();
    } catch { toast.error("Cannot connect to server"); }
  };

  const handleLogin = async () => {
    if (!getEmail || !getPassword) { toast.error("Email and password required"); return null; }
    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: getEmail, password: getPassword }),
      });
      const data = await res.json();
      if (!res.ok) { toast.error(data.message); return null; }
      setIsLogin(true); await fetchProfile(); await fetchCartItems(); toast.success(data.message);
      return data.role;
    } catch { toast.error("Cannot connect to server"); return null; }
  };

  const logout = async () => {
    try {
      setLogoutLoading(true);
      const res = await fetch("http://localhost:5000/logout", { method: "POST", credentials: "include" });
      const data = await res.json();
      if (!res.ok) { toast.error(data.message); return; }
      toast.success("Logged out successfully");
      setIsLogin(false); setProfile(null); setGetEmail(""); setGetPassword(""); setConfirm(""); setCartItems([]); setCartCount(0);
    } catch { toast.error("Logout failed"); }
    finally { setLogoutLoading(false); }
  };

  const handleHide = () => { setType(type === 'password' ? (setIcon(<Eye />), 'text') : (setIcon(<EyeOff />), 'password')); };

  const value = {
    products,
    cartItems,
    cartCount,
    addToCart,
    removeFromCart,
    updateQuantity,
    getProductsByCategory,
    getProductById,
    getProductImagesById, // 🔹 NEW
    searchProduct,
    searchTerm,
    sortOption,
    handleSort,
    toggleForm,
    handleSignUp,
    handleLogin,
    getEmail,
    setGetEmail,
    getPassword,
    setGetPassword,
    confirm,
    setConfirm,
    showSignUp,
    isLogin,
    setIsLogin,
    handleHide,
    type,
    icon,
    check,
    setIsCheck,
    profile,
    setProfile,
    fetchProfile,
    logout,
    logoutLoading,
  };

  return <EcommerceContext.Provider value={value}>{children}</EcommerceContext.Provider>;
}

export function useEcommerce() {
  const context = useContext(EcommerceContext);
  if (!context) throw new Error('useEcommerce must be used within EcommerceProvider');
  return context;
}
