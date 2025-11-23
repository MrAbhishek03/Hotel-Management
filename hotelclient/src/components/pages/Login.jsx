import React, { useState } from 'react';
import axios from "axios"
import toast from 'react-hot-toast';
import { Link ,useNavigate} from "react-router-dom";

import {useAuth} from "../store/auth"



// --- MAIN LOGIN COMPONENT ---
export default function Login() {
  const navigate = useNavigate();
  const { storeTokens } = useAuth();
  

  // State initialization (Fixing the user's original syntax)
  const [data, setData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Handler to update form state (Fixing the user's original syntax)
  const handleChange = (e) => {
    const { name, value } = e.target;
    setData(prevData => ({ ...prevData, [name]: value }));
  };

  // Form submission logic (Adapting the user's original async logic)
  const inputHandle = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // ** User's original axios call (Mocked below) **
      
      await axios.post("http://localhost:8000/user/login/", data).then((res) => {
          toast.success(res.data.message, { position: "top-right" });
          storeTokens(res.data.access, res.data.refresh);
          navigate("/home");
      });
      


    } catch (err) {
      // Handling both mock error and potential real error structure
      const errorMessage = err.message || "An unexpected error occurred during login.";
      setError(errorMessage);
      toast.error(errorMessage);
      console.error("Login Error: ", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 font-sans p-4">
      <div className="bg-white shadow-2xl rounded-xl w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 overflow-hidden">

        {/* --- LEFT BOX: SIGNUP PROMOTION --- */}
        <div className="hidden md:flex flex-col justify-center items-center p-8 lg:p-12 text-white bg-gradient-to-br from-indigo-600 to-purple-700 space-y-6">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold mb-2 tracking-tight">
              New Here?
            </h2>
            <p className="text-indigo-200 text-lg">
              Sign up today to start managing your account and discover all our features.
            </p>
          </div>

          <Link
            to="/signup"
            className="w-full max-w-xs text-center py-3 px-6 border border-white text-white font-semibold rounded-full hover:bg-white hover:text-indigo-600 transition duration-300 transform hover:scale-[1.02] shadow-lg"
          >
            Create an Account
          </Link>

          {/* Icon/Decoration */}
          <svg className="w-20 h-20 text-indigo-300/50 mt-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3v-1m18-7V8a3 3 0 00-3-3h-3.586a1 1 0 01-.707-.293l-3.414-3.414A1 1 0 009.586 1H6a3 3 0 00-3 3v1" />
          </svg>
        </div>

        {/* --- RIGHT BOX: LOGIN FORM --- */}
        <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-16">
          <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center md:text-left">
            Welcome Back
          </h1>
          <p className="text-gray-500 mb-8 text-center md:text-left">
            Enter your credentials to access your account.
          </p>

          <form onSubmit={inputHandle} className="space-y-6">

            {/* Email Input */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={data.email}
                onChange={handleChange}
                required
                placeholder="you@example.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
              />
            </div>

            {/* Password Input */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={data.password}
                onChange={handleChange}
                required
                placeholder="••••••••"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
              />
            </div>

            {/* Forgot Password Link */}
            <div className="flex justify-end -mt-3">
              <Link
                to="/reset-password"
                className="text-sm font-medium text-indigo-600 hover:text-indigo-500 transition duration-150"
              >
                Forgot your password?
              </Link>
            </div>

            {/* Error Message */}
            {error && (
              <div className="text-sm text-red-600 bg-red-50 p-3 rounded-lg border border-red-200">
                {error}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-lg text-sm font-medium text-white transition duration-300 ${
                loading
                  ? 'bg-indigo-400 cursor-not-allowed'
                  : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-xl'
              }`}
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Logging In...
                </>
              ) : (
                'Log In'
              )}
            </button>

            {/* Signup Link for Mobile */}
            <div className="mt-6 text-center md:hidden">
              <p className="text-sm text-gray-600">
                Don't have an account?{' '}
                <Link to="/signup" className="font-medium text-indigo-600 hover:text-indigo-500">
                  Sign up here
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
