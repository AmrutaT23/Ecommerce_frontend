
import { useAdminEcommerce } from "../contexts/AdminContext";
import { BASE_URL } from "../config";
import { useEffect } from "react";
import { useParams } from "react-router-dom";

export default function AddProduct() {
  const {
    form,
    setForm,
    productData,
    category,
    images,
    imageUrls,
    setImageUrls,
    primaryIndex,
    setPrimaryIndex,
    handleImageChange,
    handleUrlChange,
    loading,
    updateProduct,
    uploadType,
    setUploadType, setImages,
  } = useAdminEcommerce();

  const { id } = useParams();
  const isEditMode = Boolean(id);

  useEffect(() => {
  if (isEditMode) {
    fetch(`${BASE_URL}/admin/products/${id}`, {
      credentials: "include",
    })
      .then(res => res.json())
      .then(data => {
        setForm({
          name: data.name || "",
          category_id: data.category_id || "",
          price: data.price || "",
          specs: data.specs || "",
          description: data.description || "",
          status: data.status || "active",
          
        });
         if (data.images && data.images.length > 0) {
          setUploadType("url"); 
          setImageUrls(data.images.map(img => img.image_url));
          const primary = data.images.findIndex(img => img.is_primary === 1);
          setPrimaryIndex(primary !== -1 ? primary : 0);
        }
      });
      
  } else {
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
  }
}, [id, isEditMode]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditMode) updateProduct(id);
    else productData();
  };

  const currentImages = uploadType === "device" ? images : imageUrls;
  

  return (
  
    <div className="max-w-3xl mx-auto p-6 bg-white">
      <h2 className="text-2xl font-bold mb-6">{isEditMode ?"Update" : "Add New"} Product</h2>

      <form  className="space-y-6" onSubmit={handleSubmit}>

        {/* Product Name */}
        <div>
          <label className="block font-medium mb-1">Product Name</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        {/* Category */}
        <div>
          <label className="block font-medium mb-1">Category</label>
          <select
            value={form.category_id}
            onChange={(e) =>
              setForm({ ...form, category_id: e.target.value })
            }
            className="w-full border rounded px-3 py-2"
            required
          >
            <option value="">Select Category</option>
            {category.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* Price */}
        <div>
          <label className="block font-medium mb-1">Price</label>
          <input
            type="number"
            value={form.price}
            onChange={(e) =>
              setForm({ ...form, price: e.target.value })
            }
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        {/* Specs */}
        <div>
          <label className="block font-medium mb-1">Specs</label>
          <textarea
            value={form.specs}
            onChange={(e) =>
              setForm({ ...form, specs: e.target.value })
            }
            className="w-full border rounded px-3 py-2"
            rows="2"
          />
        </div>
          {/* description */}
        <div>
          <label className="block font-medium mb-1">Description</label>
          <textarea
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
            className="w-full border rounded px-3 py-2"
            rows="3"
          />
        </div>

        {/* Status */}
        <div>
          <label className="block font-medium mb-1">Status</label>
          <select
            value={form.status}
            onChange={(e) =>
              setForm({ ...form, status: e.target.value })
            }
            className="w-full border rounded px-3 py-2"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        {/* Images */}
        <div>
          <label className="block font-medium mb-1">Product Images</label>
          <div className="flex gap-6 mb-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="imageupload"
                checked={uploadType === "device"}
                onChange={() => {
                  setUploadType("device");
                  setPrimaryIndex(0);
                  setImageUrls([]);
                  setImages([]);
                }}
                className="accent-violet-600"
              />
              Upload from Device
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="imageupload"
                checked={uploadType === "url"}
                onChange={() => {
                  setUploadType("url");
                  setPrimaryIndex(0);
                  setImageUrls([]);
                  setImages([]);
                }}
                className="accent-violet-600"
              />
              Add Image URL
            </label>
          </div>

          {uploadType === "device" && (
            <input
              type="file"
              multiple
              onChange={handleImageChange}
              className="w-full bg-gray-300 px-3 py-2 rounded cursor-pointer"
            />
          )}

          {uploadType === "url" && (
            <textarea
              rows={3}
              placeholder="https://img1.jpg, https://img2.jpg"
              className="w-full bg-gray-300 px-3 py-2 rounded"
              onChange={handleUrlChange}
            />
          )}
        </div>

        {/* Primary Image */}
        {currentImages.length > 0 && (
          <div>
            <p className="font-medium mb-2">Select Primary Image</p>
            <div className="flex gap-4 flex-wrap">
              {currentImages.map((img, index) => (
                <label key={index} className="flex flex-col items-center gap-1">
                  <input
                    type="radio"
                    checked={primaryIndex === index}
                    onChange={() => setPrimaryIndex(index)}
                    className="accent-violet-600"
                  />
                  {uploadType === "device" ? (
                    <img
                      src={URL.createObjectURL(img)}
                      alt={`Image ${index + 1}`}
                      className="w-20 h-20 object-cover rounded"
                    />
                  ) : (
                    <img
                      src={img}
                      alt={`Image ${index + 1}`}
                      className="w-20 h-20 object-cover rounded"
                    />
                  )}
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 disabled:opacity-50"
        >
          {isEditMode ? "Update Product" : "Add Product"}
        </button>
      </form>
    </div>
  
  );
}
