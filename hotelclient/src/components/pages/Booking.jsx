import React, { useState, useMemo } from 'react';
// Assuming the user has this file path and structure
import { useAuth } from "../store/auth";
import { useNavigate} from "react-router-dom";
// The main App component for the King Hotel Booking Page
export default function Booking () {
    // 1. State Management and Auth Hook
    const [checkIn, setCheckIn] = useState('');
    const [checkOut, setCheckOut] = useState('');
    const [roomType, setRoomType] = useState('Executive Suite');
    const [statusMessage, setStatusMessage] = useState({ text: '', type: '' });
    const {setBookingData} =useAuth()
    const navigate = useNavigate();
    // Destructure the necessary function from the custom hook
    // const { setBookingData } = useAuth(); // Uncomment this line when running in your environment!
    // Mocking useAuth for a runnable example in this environment:
    // const setBookingData = (data) => console.log("Booking Data Sent to Store:", data); 

    // 2. Pre-defined, luxurious room options (now including numerical price)
    const roomOptions = [
        { name: 'Standard Deluxe', basePrice: 899, displayPrice: '₹899/night' },
        { name: 'Executive Suite', basePrice: 1499, displayPrice: '₹1499/night' },
        { name: 'Presidential Penthouse', basePrice: 2999, displayPrice: '₹2999/night' },
    ];

    // Helper to get today's date in YYYY-MM-DD format for date input minimum $
    const getTodayDate = () => {
        const d = new Date();
        let month = '' + (d.getMonth() + 1);
        let day = '' + d.getDate();
        const year = d.getFullYear();

        if (month.length < 2) month = '0' + month;
        if (day.length < 2) day = '0' + day;

        return [year, month, day].join('-');
    };

    // Calculate the minimum valid date for Check-Out (must be at least one day after Check-In)
    const minCheckOutDate = useMemo(() => {
        if (!checkIn) return getTodayDate();
        
        const inDate = new Date(checkIn);
        // Add one day to the check-in date
        inDate.setDate(inDate.getDate() + 1); 
        
        let month = '' + (inDate.getMonth() + 1);
        let day = '' + inDate.getDate();
        const year = inDate.getFullYear();

        if (month.length < 2) month = '0' + month;
        if (day.length < 2) day = '0' + day;

        return [year, month, day].join('-');
    }, [checkIn]);

    // 3. Calculation for Number of Days Stayed (Derived State)
    const numberOfDaysStayed = useMemo(() => {
        if (checkIn && checkOut) {
            const inDate = new Date(checkIn);
            const outDate = new Date(checkOut);
            
            // --- FIX: Ensure date objects are valid before calling getTime() ---
            if (isNaN(inDate.getTime()) || isNaN(outDate.getTime())) {
                // If either date is invalid, return 0 to prevent NaN propagation
                return 0; 
            }
            
            // Check if checkout is valid (must be after checkin)
            if (outDate > inDate) {
                // Calculate the difference in milliseconds
                const timeDiff = outDate.getTime() - inDate.getTime();
                // Convert milliseconds to days (1000ms * 60s * 60min * 24hr)
                const dayDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
                return dayDiff;
            }
        }
        return 0;
    }, [checkIn, checkOut]);

    // 4. Calculation for Total Price (Derived State)
    const currentPrice = useMemo(() => {
        const selectedRoom = roomOptions.find(room => room.name === roomType);
        if (!selectedRoom || numberOfDaysStayed === 0) {
            return 0;
        }
        // Since numberOfDaysStayed is now guaranteed to be 0 or a positive number,
        // and basePrice is a number, this calculation will not result in NaN.
        return selectedRoom.basePrice * numberOfDaysStayed;
    }, [roomType, numberOfDaysStayed]);


    // 5. Validation Logic
    const isFormValid = numberOfDaysStayed > 0;

    // 6. Submission Handler
    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (!isFormValid) {
            setStatusMessage({ 
                text: 'Error: Please select valid Check-In and Check-Out dates.', 
                type: 'error' 
            });
            return;
        }

        // --- 1. Call the setBookingData function from useAuth ---
        setBookingData({
            check_in: checkIn,
            check_out: checkOut,
            amount: currentPrice, // The total price calculated
            numberOfDaysStaye: numberOfDaysStayed, // The number of days calculated
            roomType: roomType
        });
        navigate("/booking/payment");
        // --- 2. Show Success Message ---
        const message = `Success! Your ${numberOfDaysStayed} night stay in the ${roomType} is reserved for ₹${currentPrice.toLocaleString('en-US')}.`;
        
        setStatusMessage({ text: message, type: 'success' });
    };

    // 7. Reusable Input/Select Component (for elegant styling)
    const BookingField = ({ label, type = 'text', value, onChange, min, children }) => (
        <div className="mb-6">
            <label className="block text-gray-300 text-sm font-semibold mb-2">
                {label}
            </label>
            {children ? (
                children
            ) : (
                <input
                    type={type}
                    value={value}
                    onChange={onChange}
                    min={min}
                    required={label.includes('Check') ? true : false}
                    // Styling for a premium, dark input field
                    className="w-full px-4 py-3 border border-yellow-500/20 bg-gray-700 text-white rounded-xl shadow-lg focus:outline-none focus:ring-2 focus:ring-yellow-500/80 transition duration-300 appearance-none placeholder-gray-400"
                />
            )}
        </div>
    );
    
    // 8. Main Render
    return (
        // Main container with a dark, full-screen background and Inter font
        <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4 sm:p-8 font-[Inter,sans-serif]">
            <div className="w-full max-w-md bg-gray-800/90 backdrop-blur-sm p-8 sm:p-10 rounded-3xl 
                        shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-yellow-600/30">
                
                {/* Header Section */}
                <div className="text-center mb-10">
                    <h1 className="text-5xl font-extrabold tracking-wider text-yellow-400 mb-1 drop-shadow-lg">
                        KING HOTEL
                    </h1>
                    <p className="text-gray-300 text-lg font-light italic border-b border-yellow-700/50 pb-3">
                        The Royal Way to Stay
                    </p>
                </div>

                {/* Status Message Display (for success or error) */}
                {statusMessage.text && (
                    <div className={`p-4 mb-6 rounded-xl font-medium transition-all duration-300 ${
                        statusMessage.type === 'success' 
                            ? 'bg-green-600 text-white' 
                            : 'bg-red-600 text-white'
                    } shadow-md`}>
                        {statusMessage.text}
                    </div>
                )}

                {/* Booking Form */}
                <form onSubmit={handleSubmit}>
                    
                    {/* Date Inputs - Responsive Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Check-In Date */}
                        <BookingField 
                            label="Check-In Date" 
                            type="date" 
                            value={checkIn} 
                            onChange={(e) => {
                                setCheckIn(e.target.value);
                                setStatusMessage({ text: '', type: '' });
                            }}
                            min={getTodayDate()}
                        />
                        
                        {/* Check-Out Date */}
                        <BookingField 
                            label="Check-Out Date" 
                            type="date" 
                            value={checkOut} 
                            onChange={(e) => {
                                setCheckOut(e.target.value);
                                setStatusMessage({ text: '', type: '' });
                            }}
                            min={minCheckOutDate}
                        />
                    </div>

                    {/* Room Type (Optional) */}
                    <BookingField label="Select Room Type (Optional)">
                        <select
                            value={roomType}
                            onChange={(e) => setRoomType(e.target.value)}
                            className="w-full px-4 py-3 border border-yellow-500/20 bg-gray-700 text-white rounded-xl shadow-lg focus:outline-none focus:ring-2 focus:ring-yellow-500/80 transition duration-300 cursor-pointer appearance-none"
                            style={{ 
                                backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3e%3cpath fill='none' stroke='%23fde047' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M2 5l6 6 6-6'/%3e%3c/svg%3e")`,
                                backgroundRepeat: 'no-repeat',
                                backgroundPosition: 'right 0.75rem center',
                                backgroundSize: '1em 1em',
                                paddingRight: '2.5rem'
                            }}
                        >
                            {roomOptions.map((room) => (
                                <option 
                                    key={room.name} 
                                    value={room.name}
                                    className="bg-gray-900 text-white p-2"
                                >
                                    {room.name} - {room.displayPrice}
                                </option>
                            ))}
                        </select>
                    </BookingField>
                    
                    {/* Summary Card: Days and Price Display */}
                    <div className="mt-8 p-4 bg-gray-900/50 border border-yellow-600/50 rounded-xl shadow-inner">
                        <div className="flex justify-between items-center py-1">
                            <p className="text-gray-400 text-sm">Nights Selected</p>
                            <p className="text-white text-lg font-bold">{numberOfDaysStayed} {numberOfDaysStayed === 1 ? 'Night' : 'Nights'}</p>
                        </div>
                        <div className="flex justify-between items-center py-1 border-t border-yellow-700/30 pt-2">
                            <p className="text-yellow-400 text-xl font-semibold">Total Price</p>
                            <p className="text-yellow-400 text-2xl font-extrabold">
                                {/* The toLocaleString() call automatically handles the case where currentPrice is 0 or a number */}
                                ₹{currentPrice.toLocaleString('en-US')}
                            </p>
                        </div>
                    </div>


                    {/* Submit Button - Gold/Yellow accent when active */}
                    <button
                        type="submit"
                        disabled={!isFormValid}
                        className={`w-full mt-8 py-4 font-extrabold text-lg rounded-xl shadow-2xl transition duration-300 ease-in-out transform hover:scale-[1.01] ${
                            isFormValid 
                                ? 'bg-yellow-600 text-gray-900 hover:bg-yellow-500 shadow-yellow-500/50' 
                                : 'bg-gray-700 text-gray-500 cursor-not-allowed shadow-none'
                        }`}
                    >
                        Confirm Royal Reservation
                    </button>
                    
                    {/* Footer Note */}
                    <p className="text-xs text-gray-500 mt-4 text-center">
                        Your luxury experience awaits. All prices are calculated upon valid date selection.
                    </p>
                </form>
            </div>
        </div>
    );
};


