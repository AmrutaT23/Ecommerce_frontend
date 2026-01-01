import React, { createContext, useContext, useState, useEffect } from "react";
import { toast } from "react-hot-toast";

const AdminContext = createContext(null);

export function AdminContextProvider({ children }) {
  const [form, setForm] = useState({
    name: "",
    category_id: "",
    price: "",
    specs: "",
    description: "",
    status: "active",
    image_url: "",
  });

  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState([]);
  const [imageUrls, setImageUrls] = useState([]);
  const [primaryIndex, setPrimaryIndex] = useState(0);
  const [uploadType, setUploadType] = useState("device");
  const [users, setUsers] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [imageChanged, setImageChanged] = useState(false);
  const [category, setCategory] = useState([]);



  // Fetch categories, products, users
  useEffect(() => {
  fetch("http://localhost:5000/admin/categories", {
    credentials: "include",
  })
    .then(res => res.json())
    .then(data => setCategory(data))
    .catch(() => toast.error("Failed to fetch categories"));

  fetch("http://localhost:5000/admin/products", {
    credentials: "include",
  })
    .then(res => res.json())
    .then(data => setAllProducts(data))
    .catch(() => toast.error("Failed to fetch products"));

  fetch("http://localhost:5000/admin/users", {
    credentials: "include",
  })
    .then(res => res.json())
    .then(data => setUsers(data))
    .catch(() => toast.error("Failed to fetch users"));
}, []);


  const handleImageChange = (e) => {
    setImages([...e.target.files]);
    setImageChanged(true);
    setPrimaryIndex(0);
  };

  const handleUrlChange = (e) => {
    const urls = e.target.value
      .split(",")
      .map(url => url.trim())
      .filter(Boolean)
      .slice(0, 5); // max 5 URLs
    setImageUrls(urls);
    setPrimaryIndex(0);
    setImageChanged(true);
  };

  const productData = async () => {
    if (
      !form.name ||
      !form.category_id ||
      !form.price ||
      !form.specs ||
      !form.description ||
      (uploadType === "device" && images.length === 0) ||
      (uploadType === "url" && imageUrls.length === 0)
    ) {
      return toast.error("Please fill in all required fields.");
    }

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("category_id", form.category_id);
      formData.append("price", form.price);
      formData.append("specs", form.specs);
      formData.append("description", form.description);
      formData.append("status", form.status);
      formData.append("primaryIndex", primaryIndex);
      formData.append("imageSource", uploadType);

      if (uploadType === "device") {
        images.forEach(img => formData.append("images", img));
      }

      if (uploadType === "url") {
        formData.append("imageUrls", JSON.stringify(imageUrls));
      }

      const res = await fetch("http://localhost:5000/admin/add-product", {
        method: "POST",
        credentials: "include",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) return toast.error(data.message || "Failed to add product");

      toast.success("Product added successfully");

      // Reset
      setForm({
        name: "",
        category_id: "",
        price: "",
        specs: "",
        description: "",
        status: "active",
      });
      setImages([]);
      setImageUrls([]);
      setPrimaryIndex(0);
      setUploadType("device");

    } catch (err) {
      console.error(err);
      toast.error("Failed to submit product data.");
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (productId) => {
    try {
      const res = await fetch(`http://localhost:5000/admin/products/${productId}`, {
        method: "DELETE",
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok) return toast.error(data.message || "Failed to delete product");

      toast.success("Product deleted successfully");
      setAllProducts(prev => prev.filter(p => p.id !== productId));
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong");
    }
  };

  const updateProduct = async (productId) => {
    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("category_id", form.category_id);
      formData.append("price", form.price);
      formData.append("specs", form.specs);
      formData.append("description", form.description);
      formData.append("status", form.status);
      formData.append("uploadType", uploadType);
      formData.append("primaryIndex", primaryIndex);
      formData.append("imagesChanged", imageChanged);

      if (uploadType === "device") {
        images.forEach(img => formData.append("images", img));
      } else {
        formData.append("imageUrls", JSON.stringify(imageUrls));
      }



      const res = await fetch(`http://localhost:5000/admin/products/${productId}`, {
        method: "PUT",
        credentials: "include",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) return toast.error(data.message || "Failed to update product");

      toast.success("Product updated successfully");

      setForm({
      name: "",
      category_id: "",
      price: "",
      specs: "",
      description: "",
      status: "active",
    });
    setImages([]);
    setImageUrls([]);
    setPrimaryIndex(0);
    setUploadType("device");
      setImageChanged(false);

      return true; 
    } catch {
      toast.error("Something went wrong");
    }finally {
        setLoading(false);
    }
  };


  return (
    <AdminContext.Provider
      value={{
        form,
        setForm,
        images,
        setImages,
        imageUrls,
        setImageUrls,
        primaryIndex,
        setPrimaryIndex,
        uploadType,
        setUploadType,
        handleImageChange,
        handleUrlChange,
        productData,
        loading,
        users,
        allProducts,
        deleteProduct,
        updateProduct, setImages,category

      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdminEcommerce() {
  const context = useContext(AdminContext);
  if (!context) throw new Error("useAdminEcommerce must be used within AdminContextProvider");
  return context;
}
