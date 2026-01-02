import React, { useState, useEffect } from 'react';
import {BASE_URL} from '../config'
import { Camera, Upload } from 'lucide-react';
import { useEcommerce } from '../contexts/EcommerceContext';
import toast from 'react-hot-toast';



const Profile = () => {
  const [isEdit, setIsEdit] = useState(false);
  const { fetchProfile, profile, setProfile } = useEcommerce();

  const enableEdit = () => {
    setIsEdit(true);
  }

  const handleImageUpload = async (file) => {
    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await fetch(`${BASE_URL}/upload`, {
        method: "POST",
        credentials: "include",
        body: formData,
      });

      const data = await res.json();
      setProfile(prev => ({ ...prev, profile_image: data.image }));
      toast.success("Image uploaded successfully");
    } catch (err) {
      console.error(err);
      toast.error("Failed to upload image");
    }
  };

  const submit = () => {
    fetch(`${BASE_URL}/profile`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(profile),
    })
      .then((res) => res.json())
      .then((data) => {
        alert(data.message);
        fetchProfile();
        setIsEdit(false);
        console.log(profile);
      })
      .catch((err) => console.error(err));

    toast.success("Profile Updated Successfully");
  };

  if (!profile) return <p className="text-center mt-10">Loading...</p>;
  return (
    <div className="w-full h-153 flex items-center justify-center bg-violet-100">
      {/* <h1 className='text-4xl font-bold p-4'>Profile</h1> */}

      <div className="gap-4 w-full max-w-5xl h-[80%] flex flex-col md:flex-row bg-white/30 backdrop-blur-lg rounded-2xl shadow-xl overflow-hidden p-4">
        <div className="flex-col w-1/2">
          <div className="p-16 h-90">
            <Camera />
            <img
              src={profile?.profile_image || "https://i.pinimg.com/736x/d2/9e/52/d29e52c8cfec7320b1fe09c8421c4156.jpg"}
              className="w-60 h-60 shadow object-cover rounded"
            />
          </div>


          <label className="flex gap-4 shadow-xl p-4 w-50 ml-22 cursor-pointer hover:bg-violet-100 items-center">
            <Upload />
            <p className="text-md font-bold">Upload Image</p>

            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageUpload(e.target.files[0])}
              className="hidden"
            />
          </label>

        </div>

        <div className=" w-80 p-4 flex flex-col gap-3 rounded mt-14 ">

          <div className="flex flex-col">
            <label className="font-semibold">Name :</label>
            <input type="text" className={`shadow p-2 rounded ${isEdit ? "border border-cyan-500" : "border border-transparent"}`} disabled={!isEdit} value={profile?.name || ""} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
          </div>

          <div className="flex flex-col">
            <label className="font-semibold">Email :</label>
            <input type="text" className="shadow p-2 rounded" disabled value={profile.email || ""} />
          </div>

          <div className="flex flex-col">
            <label className="font-semibold">Phone :</label>
            <input type="text" className={`shadow p-2 rounded ${isEdit ? "border border-cyan-500" : "border border-transparent"}`} disabled={!isEdit} value={profile?.phone || ""} onChange={e => setProfile({ ...profile, phone: e.target.value })} />
          </div>

          <div className="flex flex-col">
            <label className="font-semibold">Address :</label>
            <input type="text" className={`shadow p-2 rounded ${isEdit ? "border border-cyan-500" : "border border-transparent"}`} disabled={!isEdit} value={profile?.address || ""} onChange={e => setProfile({ ...profile, address: e.target.value })} />
          </div>

          <div className='flex gap-4'>
            <button onClick={enableEdit} className='cursor-pointer shadow rounded p-3 w-40 bg-gradient-to-r from-cyan-500 to-emerald-500 text-white font-semibold text-xl'>Edit Profile</button>
            <button onClick={submit} className='cursor-pointer shadow rounded  p-3 w-40 bg-gradient-to-r from-cyan-500 to-emerald-500 text-white font-semibold text-xl'>Save</button>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Profile;
