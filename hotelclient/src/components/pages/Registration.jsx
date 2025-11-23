import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { useAuth } from "../store/auth";

export default function Signup() {
  const navigate = useNavigate();
  const { storeTokens } = useAuth();

  const [user, setUser] = useState({
    name: "",
    adhar: "",
    email: "",
    password: "",
  });

  const change = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const InputHandel = async (e) => {
    e.preventDefault();
    console.log(user)
    try {
      const res = await axios.post(
        "http://localhost:8000/user/register/",user
      );
      

      toast.success(res.data.message, { position: "top-right" });
      storeTokens(res.data.access, res.data.refresh);
      navigate("/");
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || "Something went wrong";
      toast.error(errorMessage, { position: "top-right" });
      console.error("Signup Error: ", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 sm:p-6">
      <div className="max-w-4xl w-full bg-white shadow-2xl rounded-xl overflow-hidden flex flex-col lg:flex-row">

        {/* Left Side: Branding and Welcome */}
        <div className="lg:w-1/2 p-8 lg:p-12 text-white flex flex-col justify-center items-center bg-gradient-to-br from-indigo-700 to-indigo-900 rounded-t-xl lg:rounded-l-xl lg:rounded-tr-none">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4 text-indigo-200" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2h2a2 2 0 012 2v5a2 2 0 01-2 2H3a2 2 0 01-2-2v-5a2 2 0 012-2h2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
          </svg>
          <h1 className="text-4xl font-extrabold mb-3 text-center">King Hotel Registration</h1>
          <p className="text-indigo-200 text-lg text-center leading-relaxed">
            Create your account to unlock exclusive member benefits, faster check-ins, and special room rates at all King Hotel locations.
          </p>
          <div className="mt-8 pt-4 border-t border-indigo-500 text-sm">
            <p className="font-medium">The pinnacle of hospitality.</p>
          </div>
        </div>

        {/* Right Side: Registration Form */}
        <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Create Your Account</h2>
          
          <form onSubmit={InputHandel} className="space-y-4">
            
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={user.name}
                onChange={change}
                placeholder="John Doe"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
              />
            </div>

            <div>
              <label htmlFor="adhar" className="block text-sm font-medium text-gray-700 mb-1">Aadhar ID (Mock Field)</label>
              <input
                type="text"
                id="adhar"
                name="adhar"
                value={user.adhar}
                onChange={change}
                placeholder="1234 5678 9012"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={user.email}
                onChange={change}
                placeholder="you@example.com"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={user.password}
                onChange={change}
                placeholder="••••••••"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white font-semibold py-3 mt-6 rounded-lg hover:bg-indigo-700 transition duration-300 shadow-md hover:shadow-lg"
            >
              Register Now
            </button>
          </form>

          {/* Login Page Link */}
          <div className="mt-8 text-center pt-6 border-t border-gray-100">
            <p className="text-sm text-gray-600">
              Already have an account? 
              <Link to="/login" className="text-indigo-600 font-medium hover:text-indigo-800 ml-1 transition duration-150">
                Log in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
