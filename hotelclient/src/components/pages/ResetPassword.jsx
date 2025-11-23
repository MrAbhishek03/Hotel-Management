import React, { useState } from 'react';
import { Mail, Lock, RefreshCw } from 'lucide-react';
import { Link,useNavigate } from "react-router-dom";
import axios from "axios"
import toast from 'react-hot-toast';



// Mock API endpoint (replace with your actual API)


const PasswordReset = () => {
  const navigate = useNavigate(); 
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null); // { type: 'success' | 'error', text: string }

  // Simple validation for password rules
  const validateForm = () => {
    setMessage(null);
    if (password !== confirmPassword) {
      setMessage({ type: 'error', text: "Passwords don't match." });
      return false;
    }
    if (password.length < 8) {
      setMessage({ type: 'error', text: "Password must be at least 8 characters long." });
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const data = {
    email: email,
    password: password,
    
  }

    try {
      // ** User's original axios call (Mocked below) **
      
      
      await axios.put('http://127.0.0.1:8000/user/passwordreset/', data).then((res) => {
          console.log(res)
          toast.success(res.data.message, { position: "top-right" });
          navigate("/login");
      });
      


    } catch (err) {
      // Handling both mock error and potential real error structure
      const errorMessage = err.message || "An unexpected error occurred during Reset Password.";
      // setError(errorMessage);
      toast.error(errorMessage);
      console.error("Login Error: ", err);
    }

    console.log(`Attempting password reset for: ${email}`);
    
    // Simulate API delay and result
    await new Promise(resolve => setTimeout(resolve, 2000)); 

    // Simulation logic: Success if email is not 'test@fail.com', otherwise fail
    const isSuccess = email !== 'test@fail.com';

    setLoading(false);
    
    if (isSuccess) {
      setMessage({ 
        type: 'success', 
        text: 'Success! Your password has been updated. You can now log in.' 
      });
      // Clear fields on success
      setEmail('');
      setPassword('');
      setConfirmPassword('');
    } else {
      setMessage({ 
        type: 'error', 
        text: 'Error: Could not reset password. Please check your email and try again.' 
      });
    }
    // --- End: Simulated Password Reset Logic ---
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 p-4 font-inter">
      <script src="https://cdn.tailwindcss.com"></script>
      <style>{`
        /* Minimal custom styling for focus effect */
        .input-focus-ring:focus {
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.5); /* indigo-500 with opacity */
          border-color: #6366f1;
        }
      `}</style>
      
      <div className="w-full max-w-md bg-gray-800 rounded-3xl p-8 shadow-2xl ring-2 ring-indigo-500/30">
        
        {/* Header */}
        <div className="text-center mb-8">
          <Lock className="w-12 h-12 mx-auto text-indigo-400 mb-3 p-2 bg-gray-700 rounded-full" />
          <h2 className="text-3xl font-extrabold text-white">Reset Your Password</h2>
          <p className="mt-2 text-sm text-gray-400">Enter your email and a new password.</p>
        </div>

        

        {/* Reset Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Email Input */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Mail className="w-5 h-5 text-indigo-400" />
              </div>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-700 text-white rounded-xl border border-gray-600 focus:outline-none input-focus-ring transition duration-200"
              />
            </div>
          </div>
          
          {/* New Password Input */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">New Password (min 8 chars)</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Lock className="w-5 h-5 text-indigo-400" />
              </div>
              <input
                id="password"
                name="password"
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-700 text-white rounded-xl border border-gray-600 focus:outline-none input-focus-ring transition duration-200"
              />
            </div>
          </div>

          {/* Confirm Password Input */}
          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-300 mb-2">Confirm New Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Lock className="w-5 h-5 text-indigo-400" />
              </div>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                required
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-700 text-white rounded-xl border border-gray-600 focus:outline-none input-focus-ring transition duration-200"
              />
            </div>
          </div>
          
          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full flex justify-center items-center py-3 px-4 border border-transparent 
                       rounded-xl shadow-sm text-lg font-semibold text-white 
                       bg-gradient-to-r from-indigo-600 to-purple-600 
                       hover:from-indigo-700 hover:to-purple-700 focus:outline-none 
                       focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 
                       focus:ring-offset-gray-900 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                Processing...
              </>
            ) : (
              'Reset Password'
            )}
          </button>
        </form>

        {/* Footer Link */}
        <div className="mt-8 text-center">
          <Link to="/login" className="text-sm font-medium text-indigo-400 hover:text-indigo-300 transition duration-200">
            Remembered your password? Go back to Login.
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PasswordReset;