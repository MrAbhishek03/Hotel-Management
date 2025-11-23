import React, { useState } from 'react';
import { Link } from "react-router-dom";
// We assume lucide-react is available for clean icons
import { Menu, X, Hotel, User, LogIn, LogOut, Home, KeyRound, Crown } from 'lucide-react'; 

import { useAuth } from "../store/auth.jsx";

// Component for a single navigation link (handles both desktop links and buttons)
const NavItem = ({ to, name, icon: Icon, onClick, isButton = false, primaryStyle = false, closeMenu }) => {
  const baseClasses = "flex items-center text-center font-medium py-3 px-4 rounded-xl transition-all duration-300 transform hover:scale-[1.03] active:scale-95 whitespace-nowrap";
  
  if (isButton) {
    // Primary Button (Login/Logout)
    if (primaryStyle) {
      return (
        <Link 
          to={to} 
          onClick={onClick ? () => { onClick(); closeMenu(); } : closeMenu}
          className={`${baseClasses} bg-amber-500 text-gray-900 hover:bg-amber-400 shadow-md hover:shadow-lg justify-center`}
        >
          <Icon className="h-5 w-5 mr-2 hidden md:inline-block" />
          {name}
        </Link>
      );
    }
    // Secondary Button (Register/Profile)
    return (
      <Link 
        to={to} 
        onClick={closeMenu}
        className={`${baseClasses} border border-amber-500 text-amber-500 hover:bg-gray-800 hover:text-white justify-center`}
      >
        <Icon className="h-5 w-5 mr-2 hidden md:inline-block" />
        {name}
      </Link>
    );
  }

  // Standard Navigation Link
  return (
    <Link 
      to={to} 
      onClick={closeMenu}
      className={`${baseClasses} text-gray-300 hover:text-amber-400 hover:bg-gray-800 md:inline-flex md:py-2 md:px-3 md:hover:bg-transparent md:hover:text-amber-500`}
    >
      <Icon className="h-5 w-5 mr-2 md:hidden" /> {/* Show icon only on mobile */}
      {name}
    </Link>
  );
};


export default function Navbar() {
  // Mock 'logout' function for demonstration, assume it is available in useAuth
  const mockLogout = () => console.log('Simulated Logout'); 
  
  const { accessToken, logout = mockLogout } = useAuth(); // Assume logout function is provided by useAuth
  const isLoggedIn = !!accessToken;
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => { setIsMenuOpen(!isMenuOpen); };
  const closeMenu = () => { setIsMenuOpen(false); };
  
  // Handlers
  const handleLogout = (e) => {
    e.preventDefault(); // Prevent default link behavior if needed
    logout(); // Call the actual logout function from the auth context
    closeMenu();
  };

  // Define the core links (always visible)
  const coreLinks = [
    { name: "Home", to: "/", icon: Home },
    { name: "Hotels", to: "/hotels", icon: Hotel },
    { name: "Booking", to: "/booking", icon: KeyRound },
  ];

  // Define the dynamic authentication links
  const authLinks = isLoggedIn
    ? [
        { name: "Profile", to: "/profile", icon: User, isButton: true },
        { name: "Logout", to: "/logout", icon: LogOut, isButton: true, primaryStyle: true, onClick: handleLogout },
      ]
    : [
        { name: "Register", to: "/signup", icon: User, isButton: true },
        { name: "Login", to: "/login", icon: LogIn, isButton: true, primaryStyle: true },
      ];

  return (
    <nav className="bg-gray-900 shadow-xl sticky top-0 z-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Left Side: Logo and Brand Name */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center group">
              <Crown className="h-8 w-8 text-amber-500 transform transition-transform duration-500 group-hover:rotate-12" />
              <span className="ml-3 text-3xl font-extrabold text-white tracking-wider">
                KING <span className="text-amber-500">HOTEL</span>
              </span>
            </Link>
          </div>

          {/* Center/Right: Desktop Navigation Links (Hidden on mobile) */}
          <div className="hidden md:flex items-center space-x-6">
            
            {/* Core Links */}
            <div className="flex space-x-1">
              {coreLinks.map((link) => (
                <NavItem key={link.name} {...link} closeMenu={closeMenu} />
              ))}
            </div>

            {/* Dynamic Auth Buttons */}
            <div className="flex space-x-3 ml-4">
              {authLinks.map((link) => (
                <NavItem key={link.name} {...link} closeMenu={closeMenu} />
              ))}
            </div>
            
          </div>

          {/* Mobile Menu Button (Visible on mobile) */}
          <div className="flex md:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-amber-500 transition-transform duration-200"
              aria-expanded={isMenuOpen}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6 transform rotate-90 transition-transform duration-300" />
              ) : (
                <Menu className="h-6 w-6 transform rotate-0 transition-transform duration-300" />
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel (Animated Dropdown) */}
      <div 
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isMenuOpen ? 'max-h-96 opacity-100 py-2' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-2 pt-2 pb-3 space-y-2 sm:px-3">
          {/* Map through all links for mobile display */}
          {[...coreLinks, ...authLinks].map((link) => (
            <NavItem 
              key={link.name} 
              {...link} 
              closeMenu={closeMenu}
              // Force mobile buttons to be full width and look like links inside the menu
              isButton={false} 
            />
          ))}
          <div className="text-center pt-2 text-xs font-semibold text-gray-500">
             Status: {isLoggedIn ? 'Authenticated User' : 'Guest Access'}
          </div>
        </div>
      </div>
    </nav>
  );
}