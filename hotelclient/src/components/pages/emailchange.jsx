import React, { useState } from 'react';

import axios from "axios";
import toast from 'react-hot-toast';
import { Link, useNavigate } from "react-router-dom";
// Assuming lucide-react provides these icons:
import { Mail, Check, AlertCircle, Loader2 } from 'lucide-react';

// FIX: Mocking external dependency to resolve compilation error:
import {useAuth} from "../store/auth"; 



export default function EmailReset () {
  // Use the custom hook provided by the user (now mocked internally)
  const { accessToken } = useAuth();
  const navigate = useNavigate();
  
  const [currentEmail, setCurrentEmail] = useState('user.current@example.com');
  const [newEmail, setNewEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const isFormValid = newEmail.trim() !== '' && password.trim() !== '';

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isFormValid) {
      toast.error('Please fill in both the new email and your current password.', { icon: <AlertCircle className="w-5 h-5" /> });
      return;
    }

    if (newEmail.toLowerCase() === currentEmail.toLowerCase()) {
        toast.error('The new email cannot be the same as your current email.', { icon: <AlertCircle className="w-5 h-5" /> });
        return;
    }

    setIsLoading(true);

    try {
       
        const response = await axios.put("http://127.0.0.1:8000/user/emailreset/", {
            email: newEmail
        }, {
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json'
            }
        });
        
        toast.success(response.data.message, { position: "top-right" });
        navigate("/logout");
       

        


    } catch (error) {
        console.error('Email reset failed:', error);
        toast.error('Network error or service unavailable. Please try again later.', { icon: <AlertCircle className="w-5 h-5" /> });
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 sm:p-6 font-inter">
      <style>{`
        .font-inter { font-family: 'Inter', sans-serif; }
        .animate-spin { animation: spin 1s linear infinite; }
        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
      `}</style>
      
     
      <div className="fixed top-0 right-0 m-4 z-50">
          <p className="text-xs text-gray-500">Toast notifications will appear here in a live app.</p>
      </div>

      <div className="w-full max-w-md bg-white shadow-2xl rounded-xl p-6 sm:p-8 space-y-6 border border-gray-100">
        
        {/* Header */}
        <div className="text-center">
            <Mail className="w-12 h-12 text-indigo-600 mx-auto mb-4 p-2 bg-indigo-50 rounded-full"/>
          <h1 className="text-3xl font-bold text-gray-900">Change Email Address</h1>
          <p className="mt-2 text-sm text-gray-500">
            Update your account's primary contact email.
          </p>
        </div>

        {/* Current Email Display */}
        <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
            <p className="text-sm font-medium text-indigo-700">Current Email</p>
            <p className="text-lg font-semibold text-indigo-900 truncate">{currentEmail}</p>
            {/* Link is included per user request, typically used for navigation away */}
            <Link to="/settings" className="mt-2 inline-block text-xs font-medium text-indigo-600 hover:text-indigo-800 transition duration-150">
                &larr; Back to Settings
            </Link>
        </div>
        
        {/* Form */}
        <form className="space-y-5" onSubmit={handleSubmit}>
            
            {/* New Email Input */}
            <div>
                <label htmlFor="newEmail" className="block text-sm font-medium text-gray-700 mb-1">
                    New Email Address
                </label>
                <input
                    id="newEmail"
                    name="newEmail"
                    type="email"
                    autoComplete="email"
                    required
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    className="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition duration-150"
                    placeholder="Enter your new email"
                    disabled={isLoading}
                />
            </div>

            {/* Password Input */}
            <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                    Confirm with Current Password
                </label>
                <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="appearance-none block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition duration-150"
                    placeholder="Enter current password"
                    disabled={isLoading}
                />
            </div>

            {/* Submit Button */}
            <div>
                <button
                    type="submit"
                    disabled={isLoading || !isFormValid}
                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isLoading ? (
                        <div className="flex items-center space-x-2">
                            <Loader2 className="animate-spin w-5 h-5"/>
                            Sending Request...
                        </div>
                    ) : (
                        'Change Email'
                    )}
                </button>
            </div>
        </form>

      </div>
    </div>
  );
};


