import React from "react";
import leftImg from "../assets/leftImage.jpg";
import { useEcommerce } from "../contexts/EcommerceContext";
import { useNavigate } from "react-router-dom";
import PasswordChecklist from "react-password-checklist";

const Login = () => {
  const navigate = useNavigate();

  const {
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
    handleHide,
    type,
    icon,
    check,
    setIsCheck,
  } = useEcommerce();

  const onSubmit = async (e) => {
    e.preventDefault();

    if (showSignUp) {
      await handleSignUp();
    } else {
      const role = await handleLogin();

      if (!role) return;

      if (role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/");
      }
    }
  };

  return (
    <div className="w-full h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-6xl h-[80%] flex flex-col md:flex-row bg-white/30 backdrop-blur-lg rounded-2xl shadow-xl overflow-hidden">

        {/* Left Image */}
        <div className="w-full md:w-1/2 h-64 md:h-auto">
          <img src={leftImg} alt="Side" className="w-full h-full object-cover" />
        </div>

        {/* Form */}
        <div className="w-full md:w-1/2 flex flex-col justify-center items-center p-8">
          <h1 className="text-3xl font-bold mb-6">
            {showSignUp ? "Create Account" : "Welcome Back"}
          </h1>

          <form onSubmit={onSubmit} className="w-full max-w-sm flex flex-col gap-4">

            {/* Email */}
            <div>
              <label className="mb-1 text-gray-700 font-medium">Email</label>
              <input
                value={getEmail}
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2 rounded-lg border"
                onChange={(e) => setGetEmail(e.target.value)}
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="mb-1 text-gray-700 font-medium">Password</label>
              <input
                value={getPassword}
                type="password"
                placeholder="Enter your password"
                className="w-full px-4 py-2 rounded-lg border"
                onChange={(e) => setGetPassword(e.target.value)}
                required
              />
            </div>

            {/* Signup only */}
            {showSignUp && (
              <>
                <PasswordChecklist
                  rules={["minLength", "specialChar", "number", "capital"]}
                  minLength={8}
                  value={getPassword}
                  onChange={(isValid) => setIsCheck(isValid)}
                  className="text-sm"
                />

                <div className="relative">
                  <label className="mb-1 text-gray-700 font-medium">
                    Confirm Password
                  </label>
                  <input
                    value={confirm}
                    type={type}
                    placeholder="Confirm password"
                    className="w-full px-4 py-2 rounded-lg border"
                    onChange={(e) => setConfirm(e.target.value)}
                    required
                  />
                  <span
                    className="absolute right-3 top-9 cursor-pointer"
                    onClick={handleHide}
                  >
                    {icon}
                  </span>
                </div>
              </>
            )}

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
            >
              {showSignUp ? "Sign Up" : "Login"}
            </button>
          </form>

          <p className="mt-4 text-gray-600">
            {showSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
            <span className="text-blue-600 cursor-pointer" onClick={toggleForm}>
              {showSignUp ? "Login" : "Sign Up"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
