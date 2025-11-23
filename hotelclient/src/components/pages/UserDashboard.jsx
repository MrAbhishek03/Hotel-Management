import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../store/auth';
import { Link } from 'react-router-dom';

import { 
  User, 
  Mail, 
  Calendar, 
  Users, 
  Pencil ,
  Banknote, 
  CreditCard, 
  Hotel, 
  Clock, 
  CheckCircle, 
  Circle, // Used for pending/failed status
  Zap, // New icon for dashboard glow
} from 'lucide-react';

// --- Configuration and Mock Data ---




const UserDashboard = () => {

  const {accessToken}=useAuth()
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Function to mask the Aadhar number
  const maskAdhar = (adhar) => {
    if (!adhar || adhar.length < 9) return '';
    // Format: XXXX-XXXX-1234
    return `XXXX-XXXX-${adhar.slice(-4)}`;
  };

  useEffect(() => {
    const fetchData = async () => {
      
      // If no token is present, simulate an error
      if (!accessToken) {
        setLoading(false);
        // Fallback to mock data for a better preview if no token is available
        console.error("No access token found. Using mock data for preview.");        
        return;
      }

      try {
        const response = await axios.get("http://127.0.0.1:8000/user/userdashboard/", {
          headers: {
            Authorization: `Bearer ${accessToken}`, 
          },
        });
        setUserData(response.data);
        console.log(response.data)
      } catch (e) {
        // Set error state and fall back to mock data if the API call fails
        console.error("API Fetch Error:", e);
        setError("Error fetching user data. Check console for details.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []); // Empty dependency array ensures this runs once on mount

  // --- Conditional Renders ---

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
        <div className="flex items-center space-x-3 text-xl font-semibold text-indigo-400 animate-pulse">
          <Zap className="h-6 w-6" />
          <span>Loading dashboard...</span>
        </div>
      </div>
    );
  }

  // Use error state for a clean user message, even if using mock data as fallback
  if (!userData) {
     return (
        <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white p-4">
            <div className="text-center p-6 bg-gray-800 rounded-xl shadow-2xl">
                <p className="text-xl font-semibold text-red-400 mb-4">Error: Data retrieval failed.</p>
                <p className="text-gray-400">Please ensure you are logged in or check the network connection.</p>
            </div>
        </div>
    );
  }

  // --- Main Dashboard Render ---

  return (
    // Responsive container with dark background
    <div className="min-h-screen bg-gray-900 py-10 px-4 sm:px-6 lg:px-8 font-inter">
      <script src="https://cdn.tailwindcss.com"></script>
      <style>{`
        /* Custom scrollbar for a sleek look */
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #1f2937; }
        ::-webkit-scrollbar-thumb { background: #4f46e5; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #6366f1; }
      `}</style>

      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header Section */}
        <div className="flex items-center space-x-4 p-4 rounded-xl bg-gray-800 shadow-2xl ring-2 ring-indigo-500/50">
          <div className="p-4 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full shadow-lg">
            <User className="text-white h-7 w-7 sm:h-8 sm:w-8" />
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Welcome, <span className="text-indigo-400">{userData.name}</span>!
          </h1>
        </div>

        {/* User Information Card */}
        <div className="bg-gray-800 rounded-3xl p-6 md:p-10 shadow-xl ring-2 ring-purple-500/50 hover:ring-purple-400 transition duration-300">
          <h2 className="text-2xl font-bold text-purple-400 mb-8 flex items-center gap-3 border-b border-gray-700 pb-4">
            <User className="w-7 h-7" />
            Account Details
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-gray-300">
            {/* Email */}
            <div className="flex flex-col p-4 bg-gray-700 rounded-xl border-l-4 border-indigo-400 shadow-md">
              <span className="text-sm font-medium text-indigo-300 mb-1">Email Address</span>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-indigo-400 flex-shrink-0" />
                  <span className="truncate text-base">{userData.email}</span>
                </div>
                {/* Update Symbol (Pencil Icon) */}
                <Link 
                    to="/reset-email"
                    className="p-1 rounded-full text-indigo-300 hover:text-indigo-100 hover:bg-indigo-500/20 transition duration-150"
                    title="Update Email Address"
                >
                    <Pencil className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Aadhar */}
            <div className="flex flex-col p-4 bg-gray-700 rounded-xl border-l-4 border-indigo-400 shadow-md">
              <span className="text-sm font-medium text-indigo-300 mb-1">Aadhar ID</span>
              <div className="flex items-center gap-3">
                <CreditCard className="w-5 h-5 text-indigo-400 flex-shrink-0" />
                <span className="text-base font-mono">{maskAdhar(userData.adhar)}</span>
              </div>
            </div>

            {/* Role */}
            <div className="flex flex-col p-4 bg-gray-700 rounded-xl border-l-4 border-indigo-400 shadow-md">
              <span className="text-sm font-medium text-indigo-300 mb-1">User Role</span>
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-indigo-400 flex-shrink-0" />
                <span className="text-base font-semibold text-green-300">{userData.role}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bookings Section */}
        <div className="bg-gray-800 rounded-3xl p-6 md:p-10 shadow-xl ring-2 ring-emerald-500/50">
          <h2 className="text-2xl font-bold text-emerald-400 mb-8 flex items-center gap-3 border-b border-gray-700 pb-4">
            <Hotel className="w-7 h-7" />
            My Bookings
          </h2>

          {userData.booking && userData.booking.length > 0 ? (
            <div className="space-y-8">
              {userData.booking.map((booking) => (
                <div 
                  key={booking.id} 
                  className="bg-gray-700 p-6 rounded-2xl border border-gray-600 shadow-lg 
                             transform transition-transform duration-300 hover:scale-[1.01] hover:shadow-2xl"
                >
                  <h3 className="text-xl font-bold text-white mb-4 border-b border-gray-600 pb-3">{booking.number_of_guests}</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 text-gray-300">
                    
                    {/* Check-in */}
                    <div className="flex items-center gap-3 bg-gray-600 p-3 rounded-lg">
                      <Calendar className="w-5 h-5 text-yellow-400" />
                      <div>
                          <span className='text-xs text-yellow-300 block'>Check-in</span>
                          <span className='font-medium'>{booking.check_in}</span>
                      </div>
                    </div>

                    {/* Check-out */}
                    <div className="flex items-center gap-3 bg-gray-600 p-3 rounded-lg">
                      <Calendar className="w-5 h-5 text-yellow-400" />
                      <div>
                          <span className='text-xs text-yellow-300 block'>Check-out</span>
                          <span className='font-medium'>{booking.check_out}</span>
                      </div>
                    </div>

                    {/* Room */}
                    <div className="flex items-center gap-3 bg-gray-600 p-3 rounded-lg">
                      <Hotel className="w-5 h-5 text-cyan-400" />
                      <div>
                          <span className='text-xs text-cyan-300 block'>Room Number</span>
                          <span className='font-medium'>{booking.room}</span>
                      </div>
                    </div>

                    {/* Guests */}
                    <div className="flex items-center gap-3 bg-gray-600 p-3 rounded-lg">
                      <Users className="w-5 h-5 text-cyan-400" />
                      <div>
                          <span className='text-xs text-cyan-300 block'>Guests</span>
                          <span className='font-medium'>{booking.number_of_guests}</span>
                      </div>
                    </div>
                  </div>

                  {/* Payment Details */}
                  <div className="mt-6 pt-4 border-t border-gray-600">
                    <h4 className="text-lg font-semibold text-white flex items-center gap-2 mb-4">
                      <Banknote className="w-5 h-5 text-pink-400" />
                      Payment Summary
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-300">
                      
                      {/* Amount */}
                      <div className="flex items-center gap-3">
                        <Clock className="w-5 h-5 text-pink-400" />
                        <span className='font-medium text-lg'>Amount: <span className='text-white'>₹{booking.payment.amount}</span></span>
                      </div>

                      {/* Status */}
                      <div className="flex items-center gap-3">
                        {booking.payment.status === 'success' ? (
                          <CheckCircle className="w-5 h-5 text-green-400" />
                        ) : (
                          <Circle className="w-5 h-5 text-red-400 fill-red-400/20" />
                        )}
                        <span 
                          className={`font-bold text-lg ${
                            booking.payment.status === 'success' ? 'text-green-400' : 'text-red-400'
                          }`}
                        >
                          Status: {booking.payment.status}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            // No Bookings Message
            <div className="text-center text-gray-400 py-12 border border-dashed border-gray-700 rounded-xl">
              <Hotel className="w-10 h-10 mx-auto mb-4 text-emerald-500/50" />
              <p className="text-lg">You have no current or past bookings.</p>
              <p className="text-sm mt-2 text-gray-500">Time to plan your next trip!</p>
            </div>
          )}
        </div>
        {/* Error Notification */}
        {error && (
            <div className="fixed bottom-4 right-4 bg-red-800 text-white p-4 rounded-lg shadow-xl border-l-4 border-red-400">
                <p className="font-semibold">Error Alert:</p>
                <p className="text-sm">{error}</p>
                <p className="text-xs mt-1">(Using mock data for preview.)</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;