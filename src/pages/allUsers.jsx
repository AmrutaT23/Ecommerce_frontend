import React, { useEffect, useMemo } from "react";
import { useAdminEcommerce } from "../contexts/AdminContext";

const AllUsers = () => {
  const { users} = useAdminEcommerce();

  const filteredUsers = useMemo(() => {
    if (!Array.isArray(users)) return [];

    return users.filter(user => {
      
      const role = String(user.role || "").toLowerCase().trim();

     
      if (role === "admin") return false;

      return true;
    });
  }, [users]);

  return (
    <div className="min-h-screen px-8 py-8 bg-gradient-to-r from-slate-500 to-slate-800 w-full">
      <div className="bg-white p-10 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold mb-8">All Users</h1>

        <div className="grid grid-cols-[60px_250px_260px_160px_1fr] font-semibold text-gray-500 border-b pb-3">
          <p>ID</p>
          <p>USER</p>
          <p>EMAIL</p>
          <p>PHONE</p>
          <p>ADDRESS</p>
        </div>

        {filteredUsers.length === 0 ? (
          <div className="text-center py-10 text-gray-500">
            No Users Found
          </div>
        ) : (
          filteredUsers.map(user => (
            <div
              key={user.id}
              className="grid grid-cols-[60px_250px_260px_160px_1fr] items-center border-b py-4"
            >
              <div className="font-semibold">{user.id}</div>

              <div className="flex items-center gap-4">
                <img
                  src={
                    user.profile_image ||
                    "https://i.pinimg.com/736x/d2/9e/52/d29e52c8cfec7320b1fe09c8421c4156.jpg"
                  }
                  alt={user.name}
                  className="w-12 h-12 rounded-full object-cover border"
                />
                <span className="font-medium">{user.name}</span>
              </div>

              <div>{user.email}</div>
              <div>{user.phone || "-"}</div>
              <div>{user.address || "-"}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AllUsers;
