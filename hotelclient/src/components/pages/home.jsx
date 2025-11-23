import React, { useState } from 'react';
import {
  Calendar,
  Users,
  Hotel,
  ArrowRight,
  Bed,
  Utensils,
  // Changed Spa to Bath and SwimmingPool to Pool to match Lucide exports
  Bath, 
  Wifi,
  Pool,
} from 'lucide-react';
// ============================================================================
// INLINE SVG ICON COMPONENTS (Replaces lucide-react)
// Using inline SVGs ensures no external dependencies are needed.
// ============================================================================


const SvgSpaIcon = ({ size, className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size || 32} height={size || 32} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 2a10 10 0 0 0-9.84 8.74h19.68A10 10 0 0 0 12 2z"></path>
    <path d="M12 22a10 10 0 0 0 9.84-8.74H2.16A10 10 0 0 0 12 22z"></path>
    <path d="M12 7l1 5h-2l1 5"></path>
    <circle cx="12" cy="12" r="1"></circle>
  </svg>
);


const SvgPoolIcon = ({ size, className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size || 24} height={size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M5 7l.216.54c.596 1.49 1.94 2.56 3.52 2.82l.4.06c1.58-.26 2.92-1.33 3.52-2.82L13 7"></path>
    <path d="M12 16c2.28 0 4-1.72 4-4s-1.72-4-4-4-4 1.72-4 4 1.72 4 4 4z"></path>
    <path d="M3 20h18"></path>
  </svg>
);


// ============================================================================
// REUSABLE COMPONENTS
// ============================================================================

const FeatureCard = ({ Icon, title, description }) => (
  <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 transition-transform duration-300 hover:shadow-xl hover:-translate-y-1">
    <div className="w-16 h-16 bg-yellow-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
      <Icon size={32} className="text-white" />
    </div>
    <h4 className="text-xl font-bold text-indigo-900 mb-2">{title}</h4>
    <p className="text-gray-600">{description}</p>
  </div>
);

// Custom alert function to replace window.alert
function alert(message) {
    const notification = document.createElement('div');
    notification.innerHTML = `
        <div class="fixed top-4 right-4 bg-yellow-600 text-white p-4 rounded-lg shadow-xl z-[9999] transition-opacity duration-300 opacity-0" style="min-width: 250px;">
            <p class="font-semibold">Notice:</p>
            <p>${message}</p>
        </div>
    `;
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => notification.firstChild.style.opacity = '1', 10);
    
    // Animate out and remove
    setTimeout(() => {
        notification.firstChild.style.opacity = '0';
        setTimeout(() => document.body.removeChild(notification), 300);
    }, 3000);
}


// ============================================================================
// MAIN APP COMPONENT
// ============================================================================

export default function HomePage()  {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);

  const handleBookingSearch = (e) => {
    e.preventDefault();
    console.log('Searching for availability:', { checkIn, checkOut, guests });
    // Simulated search action
    alert('Simulated Search initiated! Looking for rooms...');
  };

  return (
    <div className="min-h-screen bg-gray-50 antialiased font-sans">
      
      {/* 1. Hero Section & Booking Form */}
      <header className="relative h-[60vh] md:h-[80vh] overflow-hidden">
        {/* Background Image Placeholder */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-all duration-500" 
          style={{ 
            backgroundImage: `url('https://placehold.co/1920x1080/0f172a/f5f5f4?text=Luxury+King+Hotel+Lobby')`,
            backgroundAttachment: 'fixed'
          }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-indigo-900 opacity-70"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center items-center text-center">
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white mb-4 animate-fadeInDown drop-shadow-lg">
            Experience Royal Comfort
          </h2>
          <p className="text-xl sm:text-2xl text-gray-200 mb-8 max-w-2xl animate-fadeInUp drop-shadow-md">
            The pinnacle of luxury in the heart of the city. Your majestic escape awaits.
          </p>
          <a 
            href="#" 
            className="bg-yellow-600 hover:bg-yellow-500 text-indigo-900 text-lg font-bold py-3 px-8 rounded-full shadow-xl transition duration-300 transform hover:scale-105 flex items-center space-x-2"
          >
            <span>VIEW OUR OFFERS</span>
            <ArrowRight size={20} className="text-indigo-900" />
          </a>
        </div>
      </header>
      
      {/* Booking Widget (Positioned over the hero image boundary) */}
      <section className="relative -mt-16 sm:-mt-20 z-40 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <form onSubmit={handleBookingSearch} className="bg-white p-6 md:p-8 rounded-xl shadow-2xl border-t-4 border-yellow-600 flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0">
          
          <div className="flex-1">
            <label htmlFor="checkIn" className="text-xs font-semibold uppercase text-indigo-800 flex items-center mb-1">
              <Calendar size={14} className="mr-2 text-yellow-600" /> Check-In
            </label>
            <input
              type="date"
              id="checkIn"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-yellow-600 focus:border-yellow-600 transition duration-150"
            />
          </div>

          <div className="flex-1">
            <label htmlFor="checkOut" className="text-xs font-semibold uppercase text-indigo-800 flex items-center mb-1">
              <Calendar size={14} className="mr-2 text-yellow-600" /> Check-Out
            </label>
            <input
              type="date"
              id="checkOut"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-yellow-600 focus:border-yellow-600 transition duration-150"
            />
          </div>

          <div className="w-full md:w-1/5">
            <label htmlFor="guests" className="text-xs font-semibold uppercase text-indigo-800 flex items-center mb-1">
              <Users size={14} className="mr-2 text-yellow-600" /> Guests
            </label>
            <input
              type="number"
              id="guests"
              value={guests}
              onChange={(e) => setGuests(parseInt(e.target.value) || 1)}
              min="1"
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-yellow-600 focus:border-yellow-600 transition duration-150"
            />
          </div>

          <button 
            type="submit" 
            className="w-full md:w-auto mt-2 md:mt-0 bg-indigo-900 hover:bg-indigo-800 text-white font-bold py-3 px-6 rounded-lg transition duration-300 transform hover:shadow-lg flex items-center justify-center space-x-2"
          >
            <Hotel size={20} className="text-white" />
            <span>CHECK AVAILABILITY</span>
          </button>
        </form>
      </section>

      {/* 2. Welcome/About Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-4xl font-bold text-indigo-900 mb-4">Welcome to King Hotel</h3>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Where personalized service meets five-star elegance. Discover spacious rooms, world-class dining, and amenities designed for royalty.
          </p>

          {/* Feature Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              Icon={Bed} 
              title="Luxurious Rooms" 
              description="Each room is an oasis of calm, featuring premium bedding and stunning city views."
            />
            <FeatureCard 
              Icon={Utensils} 
              title="Fine Dining" 
              description="Our award-winning chefs craft exquisite culinary experiences across three unique restaurants."
            />
            <FeatureCard 
              Icon={SvgSpaIcon} 
              title="Spa & Wellness" 
              description="Rejuvenate your senses with bespoke treatments in our state-of-the-art spa facility."
            />
          </div>
        </div>
      </section>

      {/* 3. Secondary Call to Action / Image Feature */}
      <section className="bg-indigo-900 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-yellow-600 mb-2">Exclusive Benefits</p>
            <h3 className="text-4xl font-bold text-white mb-6">Enjoy Complimentary Amenities</h3>
            <ul className="space-y-4 text-gray-200 text-lg">
              <li className="flex items-center">
                <Wifi size={24} className="text-yellow-600 mr-3"/>
                High-Speed Fiber Optic Wi-Fi
              </li>
              <li className="flex items-center">
                <Utensils size={24} className="text-yellow-600 mr-3"/>
                Complimentary Gourmet Breakfast
              </li>
              <li className="flex items-center">
                <SvgPoolIcon size={24} className="text-yellow-600 mr-3"/>
                Access to Olympic-size Indoor Pool
              </li>
            </ul>
            <a 
              href="#" 
              className="mt-8 inline-block bg-yellow-600 hover:bg-yellow-500 text-indigo-900 font-bold py-3 px-6 rounded-lg transition duration-300 transform hover:scale-105 shadow-xl"
            >
              EXPLORE ALL AMENITIES
            </a>
          </div>

          {/* Image Placeholder */}
          <div className="relative rounded-xl overflow-hidden shadow-2xl h-80">
            <img 
              src="https://placehold.co/600x400/1e293b/94a3b8?text=Indoor+Pool+View" 
              alt="Indoor Pool at King Hotel" 
              className="w-full h-full object-cover transition duration-500 hover:scale-105"
              onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/600x400/1e293b/94a3b8?text=Pool"; }}
            />
          </div>
        </div>
      </section>

      {/* Tailwind CSS Script for Mobile-First Animations and Aesthetics */}
      <style>{`
        .animate-fadeInDown {
            animation: fadeInDown 1s ease-out;
        }
        .animate-fadeInUp {
            animation: fadeInUp 1s ease-out 0.3s backwards;
        }
        @keyframes fadeInDown {
            from { opacity: 0; transform: translateY(-20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      
    </div>
  );
};


