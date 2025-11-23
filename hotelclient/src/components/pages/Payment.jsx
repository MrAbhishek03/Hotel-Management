import React, { useState, useCallback, useMemo } from 'react';
import { CreditCard, Calendar, User, Lock, Loader, CheckCircle, XCircle, Banknote, Landmark } from 'lucide-react';
import { useNavigate} from "react-router-dom";
import { useAuth } from '../store/auth';
import axios from "axios"
import toast from 'react-hot-toast';






const PAYMENT_METHODS = [
    { id: 'card', name: 'Card', icon: CreditCard },
    { id: 'upi', name: 'UPI', icon: Banknote },
    { id: 'netbanking', name: 'Net Banking', icon: Landmark },
    { id: 'cash', name: 'Cash', icon: Lock },
];

const MOCK_BANKS = [
    'State Bank of India',
    'HDFC Bank',
    'ICICI Bank',
    'Axis Bank',
    'Punjab National Bank',
];


// --- Helper Functions ---

/**
 * Formats a number to a currency string.
 */
const formatCurrency = (amount, currency) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency,
    }).format(amount);
};

/**
 * Simple client-side card number formatting (adds spaces).
 */
const formatCardNumber = (value) => {
    const digits = value.replace(/\D/g, '');
    return digits.match(/.{1,4}/g)?.join(' ') || digits;
};


/**
 * Payment Gateway Component for The King Hotel
 */
export default function Payment (){
    // useAppConfig();
    const navigate = useNavigate();
    const {bookingData,accessToken}=useAuth()
    

    const initialBookingDetails = {
    roomType: 'Royal King Suite',
    nights: bookingData.numberOfDaysStaye,
    checkIn: bookingData.check_in,
    checkOut: 'Oct 31, 2025',
    currency: 'IND',
    totalAmount: bookingData.amount,
};

    const [paymentDetails] = useState(initialBookingDetails);
    const [selectedMethod, setSelectedMethod] = useState('card');
    const [formData, setFormData] = useState({
        // Card fields
        cardNumber: '',
        cardholderName: '',
        expiryMonth: '',
        expiryYear: '',
        cvv: '',
        // UPI field
        upiId: '',
        // Net Banking field
        bank: '',
    });
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState(null); // 'success', 'error', 'pending'
    const data={
        check_in:bookingData.check_in,
        check_out:bookingData.check_out,
        amount:bookingData.amount,
        method:"upi",
        number_of_guests:2
    }

    const InputHandel=async(e)=>{
        e.preventDefault()
        console.log(data)
        await axios.post("http://127.0.0.1:8000/user/roombooking/",data,{
            header:{
                Authorization:`Bearer ${accessToken}`
            },
        }).then((res)=>{
            toast.success(res.data.message,{position:'top-right'})
            navigate("/")
        }).catch((err)=>{
            const errorMessage=err.response?.sdata?.mess || err.message || "Somthing went wrong"
            toast.error(errorMessage,{position:'top-right'})
        })
    }


    /**
     * Handles form input changes.
     */
    const handleInputChange = useCallback((e) => {
        const { name, value } = e.target;
        let processedValue = value;

        // Apply max lengths for specific fields
        if (name === 'cvv' && processedValue.length > 4) {
            processedValue = processedValue.slice(0, 4);
        } else if ((name === 'expiryMonth' || name === 'expiryYear') && processedValue.length > 2) {
            processedValue = processedValue.slice(0, 2);
        }

        setFormData(prev => ({
            ...prev,
            [name]: processedValue,
        }));
    }, []);

    /**
     * Simulated function to process the payment based on the selected method.
     */
    const processPayment = useCallback(async () => {
        // Clear previous status
        setStatus(null);

        // --- Validation Logic ---
        let isValid = true;
        let errorMessage = 'Please fill in all required details.';

        if (selectedMethod === 'card') {
            if (Object.values(formData).slice(0, 5).some(v => v.trim() === '')) {
                isValid = false;
            }
        } else if (selectedMethod === 'upi') {
            if (!formData.upiId.trim().includes('@')) {
                isValid = false;
                errorMessage = 'Please enter a valid UPI ID (e.g., example@bankname).';
            }
        } else if (selectedMethod === 'netbanking') {
            if (!formData.bank) {
                isValid = false;
                errorMessage = 'Please select a bank for Net Banking.';
            }
        } else if (selectedMethod === 'cash') {
            // Cash payment requires no input validation
            isValid = true;
        }

        if (!isValid) {
            setStatus({ type: 'error', message: errorMessage });
            return;
        }

        // --- Simulation Logic ---
        setLoading(true);
        setStatus({ type: 'pending', message: `Processing ${selectedMethod.toUpperCase()} transaction...` });

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 2500));

        setLoading(false);

        if (selectedMethod === 'cash') {
            setStatus({
                type: 'success',
                message: `Booking Confirmed! You have selected to pay ${formatCurrency(paymentDetails.totalAmount, paymentDetails.currency)} in cash at the front desk upon check-in.`,
            });
        } else {
            // Simulate API response (80% success rate for digital payments)
            const isSuccess = Math.random() > 0.2;

            if (isSuccess) {
                setStatus({
                    type: 'success',
                    message: `Payment of ${formatCurrency(paymentDetails.totalAmount, paymentDetails.currency)} was successful! Your booking is confirmed.`,
                });
                // Clear all dynamic fields on success
                setFormData({
                    cardNumber: '', cardholderName: '', expiryMonth: '', expiryYear: '', cvv: '',
                    upiId: '', bank: '',
                });
            } else {
                setStatus({
                    type: 'error',
                    message: `${selectedMethod.toUpperCase()} payment failed. Please review details or try another method.`,
                });
            }
        }
    }, [formData, paymentDetails, selectedMethod]);

    /**
     * Renders the input field component.
     */
    const InputField = useMemo(() => ({ name, label, type = 'text', icon: Icon, placeholder = '', maxLength, isSelect = false, options = [], ...props }) => {
        const displayValue = name === 'cardNumber' ? formatCardNumber(formData[name]) : formData[name];
        const inputClasses = `
            w-full py-3 px-4 ${Icon ? 'pl-10' : 'pl-4'} border border-gray-600 rounded-lg shadow-inner
            bg-gray-700 text-white placeholder-gray-400 transition-all appearance-none
            focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500
        `;

        return (
            <div className="relative mb-4 w-full">
                <label htmlFor={name} className="block text-sm font-medium text-gray-300 mb-1">
                    {label}
                </label>
                <div className="relative">
                    {Icon && <Icon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-yellow-500" />}
                    
                    {isSelect ? (
                        <select
                            id={name}
                            name={name}
                            value={formData[name]}
                            onChange={handleInputChange}
                            className={`${inputClasses} ${formData[name] === '' ? 'text-gray-400' : 'text-white'}`}
                            disabled={loading}
                            required
                            {...props}
                        >
                            <option value="" disabled>{placeholder}</option>
                            {options.map(opt => (
                                <option key={opt} value={opt} className="bg-gray-700 text-white">{opt}</option>
                            ))}
                        </select>
                    ) : (
                        <input
                            id={name}
                            name={name}
                            type={type}
                            value={displayValue}
                            onChange={handleInputChange}
                            placeholder={placeholder}
                            maxLength={maxLength}
                            className={inputClasses}
                            disabled={loading}
                            inputMode={type === 'number' || name === 'cvv' || name === 'expiryMonth' || name === 'expiryYear' ? 'numeric' : 'text'}
                            required
                            {...props}
                        />
                    )}
                </div>
            </div>
        );
    }, [formData, handleInputChange, loading]);

    /**
     * Renders the status message (success/error/pending).
     */
    const StatusMessage = useMemo(() => () => {
        if (!status) return null;

        const { type, message } = status;
        let IconComponent = null;
        let colorClass = '';

        if (type === 'success') {
            IconComponent = CheckCircle;
            colorClass = 'bg-green-600';
        } else if (type === 'error') {
            IconComponent = XCircle;
            colorClass = 'bg-red-600';
        } else if (type === 'pending') {
            IconComponent = Loader;
            colorClass = 'bg-blue-900 animate-pulse';
        }

        return (
            <div className={`flex items-center p-3 mb-4 rounded-lg text-white ${colorClass}`}>
                {IconComponent && <IconComponent className={`h-6 w-6 mr-3 ${type === 'pending' ? 'animate-spin' : ''}`} />}
                <p className="font-semibold text-sm">{message}</p>
            </div>
        );
    }, [status]);


    // --- Payment Form Renderers ---

    const CardForm = () => (
        <>
            {/* Card Number */}
            <InputField
                name="cardNumber"
                label="Card Number"
                icon={CreditCard}
                type="text"
                placeholder="xxxx xxxx xxxx xxxx"
                maxLength={19}
            />

            {/* Cardholder Name */}
            <InputField
                name="cardholderName"
                label="Cardholder Name"
                icon={User}
                type="text"
                placeholder="As on card"
            />

            {/* Expiry Date and CVV Row */}
            <div className="flex space-x-4">
                <div className="flex-1 flex space-x-2">
                    <InputField
                        name="expiryMonth"
                        label="Month"
                        icon={Calendar}
                        type="number"
                        placeholder="MM"
                        maxLength={2}
                    />
                    <InputField
                        name="expiryYear"
                        label="Year"
                        type="number"
                        placeholder="YY"
                        maxLength={2}
                        icon={null}
                    />
                </div>
                <div className="w-1/3">
                    <InputField
                        name="cvv"
                        label="CVV"
                        icon={Lock}
                        type="password"
                        placeholder="***"
                        maxLength={4}
                    />
                </div>
            </div>
        </>
    );

    const UpiForm = () => (
        <>
            <InputField
                name="upiId"
                label="Enter UPI ID (VPA)"
                icon={Banknote}
                type="email"
                placeholder="youname@bankname"
                required
            />
            <p className="text-xs text-gray-400 mt-[-10px] mb-4">
                You will receive a payment request on your UPI app (e.g., Google Pay, PhonePe).
            </p>
        </>
    );

    const NetBankingForm = () => (
        <>
            <InputField
                name="bank"
                label="Select Your Bank"
                icon={Landmark}
                placeholder="Choose bank"
                isSelect
                options={MOCK_BANKS}
                required
            />
            <div className="p-3 bg-blue-900/50 rounded-lg text-sm text-gray-300">
                You will be securely redirected to your bank's portal to complete the payment.
            </div>
        </>
    );

    const CashForm = () => (
        <div className="p-6 text-center bg-yellow-900/30 border border-yellow-700 rounded-xl">
            <Banknote className="w-8 h-8 text-yellow-400 mx-auto mb-3" />
            <p className="text-white font-semibold text-lg">Pay Cash at Hotel Desk</p>
            <p className="text-sm text-gray-300 mt-2">
                Your reservation will be confirmed now. The full payment of **{formatCurrency(paymentDetails.totalAmount, paymentDetails.currency)}** is due in cash upon your arrival at the King Hotel front desk.
            </p>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-900 font-inter p-4 flex items-center justify-center">
            <div className="w-full max-w-lg">
                
                {/* Header: The King Hotel Branding */}
                <header className="text-center mb-8">
                    <h1 className="text-4xl font-extrabold text-yellow-400 tracking-wider drop-shadow-lg">
                        The King Hotel
                    </h1>
                    <p className="text-gray-300 text-lg mt-2">Secure Payment Checkout</p>
                </header>

                {/* Main Card Container */}
                <div className="bg-gray-800 p-6 sm:p-8 rounded-2xl shadow-2xl border border-yellow-700/50">

                    {/* Booking Summary */}
                    <div className="bg-blue-950 p-5 rounded-xl mb-6 shadow-inner border border-blue-700">
                        <h2 className="text-xl font-bold text-yellow-400 mb-3">Booking Summary</h2>
                        <div className="flex justify-between pt-2 border-t border-blue-800">
                            <dt className="text-xl font-extrabold text-yellow-300">Total Amount</dt>
                            <dd className="text-2xl font-extrabold text-yellow-300">
                                {formatCurrency(paymentDetails.totalAmount, paymentDetails.currency)}
                            </dd>
                        </div>
                    </div>

                    {/* Payment Method Selection Tabs */}
                    <h3 className="text-lg font-semibold text-white mb-4 border-b border-gray-700 pb-2">
                        Select Payment Method
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
                        {PAYMENT_METHODS.map(method => (
                            <button
                                key={method.id}
                                onClick={() => {
                                    setSelectedMethod(method.id);
                                    setStatus(null); // Clear status when changing methods
                                }}
                                className={`
                                    p-2 rounded-lg text-sm font-semibold transition-all shadow-md flex flex-col items-center
                                    ${selectedMethod === method.id
                                        ? 'bg-yellow-600 text-gray-900 scale-[1.05] ring-2 ring-yellow-300'
                                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                                    }
                                `}
                                disabled={loading}
                            >
                                <method.icon className="w-5 h-5 mb-1" />
                                {method.name}
                            </button>
                        ))}
                    </div>


                    {/* Payment Form */}
                    {/* <form onSubmit={(e) => { e.preventDefault(); processPayment(); }}> */}
                    <form onSubmit={InputHandel}>
                        <StatusMessage />

                        {selectedMethod === 'card' && <CardForm />}
                        {selectedMethod === 'upi' && <UpiForm />}
                        {selectedMethod === 'netbanking' && <NetBankingForm />}
                        {selectedMethod === 'cash' && <CashForm />}

                        {/* Pay Button */}
                        <button
                            type="submit"
                            className={`
                                w-full py-3 mt-6 rounded-lg font-bold text-lg transition-all transform
                                flex items-center justify-center shadow-lg
                                ${loading
                                    ? 'bg-yellow-700 text-yellow-200 cursor-not-allowed'
                                    : 'bg-yellow-500 text-gray-900 hover:bg-yellow-400 hover:scale-[1.01] active:scale-[0.99]'
                                }
                            `}
                            disabled={loading}
                        >
                            {loading && <Loader className="w-5 h-5 mr-3 animate-spin" />}
                            {loading ? 'Processing...' : (
                                selectedMethod === 'cash' ? 'Confirm Booking (Pay Later)' : `Pay ${formatCurrency(paymentDetails.totalAmount, paymentDetails.currency)}`
                            )}
                        </button>
                    </form>

                    {/* Footer Trust Section */}
                    <div className="mt-6 pt-4 border-t border-gray-700 text-center text-sm text-gray-400">
                        <p className="flex items-center justify-center">
                            <Lock className="w-4 h-4 mr-2 text-yellow-500" />
                            Digital transactions are secured with 256-bit SSL encryption.
                        </p>
                    </div>

                </div>
            </div>
        </div>
    );
};

