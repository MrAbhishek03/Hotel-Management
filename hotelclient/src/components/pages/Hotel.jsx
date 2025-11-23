import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
// --- Data & Constants ---

const facilitiesData = [
  { name: 'King Size Premium Bedding', icon: (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /><path d="M5 21v-4a2 2 0 012-2h10a2 2 0 012 2v4M5 14h14M12 11a3 3 0 100-6 3 3 0 000 6z" /></svg>
  )},
  { name: 'Complimentary High-Speed Wi-Fi', icon: (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V7a2 2 0 012-2h14a2 2 0 012 2v3a2 2 0 01-2 2M5 12h14M5 12a2 2 0 01-2 2v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 01-2-2m-2-4h-4m-4 0H5" /></svg>
  )},
  { name: 'Ensuite Marble Bathroom', icon: (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
  )},
  { name: '55" 4K Smart Television', icon: (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1.5 1h7.5L15 20l-.75-3m-6 0h6m-6 0v-4a3 3 0 013-3h.586a1 1 0 00.707-.293l4.586-4.586A1 1 0 0018 5h-2.172a1 1 0 00-.707.293l-4.586 4.586a1 1 0 01-.707.293H12M4 7h16" /></svg>
  )},
  { name: 'Stocked Personal Mini Bar', icon: (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.303 3-6s-1.343-6-3-6m0 12c-1.657 0-3-4.303-3-6s1.343-6 3-6" /></svg>
  )},
  { name: '24-Hour Dedicated Concierge', icon: (props) => (
    <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
  )},
];

const roomImages = [
  'https://placehold.co/800x600/1e293b/ffffff?text=King+Hotel+Master+Bedroom',
  'https://placehold.co/800x600/475569/ffffff?text=King+Hotel+Bathroom+Design',
  'https://placehold.co/800x600/0f172a/ffffff?text=King+Hotel+Balcony+View',
];

// --- Utility Components ---

/**
 * Renders an inline SVG icon for a facility item.
 * @param {object} props - The component props.
 * @param {string} props.name - The name of the facility.
 * @param {React.ReactNode} props.icon - The SVG icon component.
 * @param {boolean} props.isVisible - State for controlling animation.
 * @param {number} props.index - Index for staggered animation delay.
 */
const FacilityItem = ({ name, icon: Icon, isVisible, index }) => (
  <div
    className={`
      p-4 md:p-6 bg-white/5 backdrop-blur-sm rounded-xl shadow-lg
      hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 ease-in-out
      flex items-center space-x-4 border border-slate-700
      transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}
    `}
    style={{ transitionDelay: `${index * 150 + 500}ms` }}
  >
    <div className="w-8 h-8 text-amber-400 flex-shrink-0">
      <Icon className="w-full h-full" />
    </div>
    <span className="text-white font-medium text-sm md:text-base">{name}</span>
  </div>
);

/**
 * Renders a clickable, animated image card for the room gallery.
 * @param {object} props - The component props.
 * @param {string} props.url - The URL for the placeholder image.
 * @param {number} props.index - The index for staggered animation delay.
 */
const RoomCard = ({ url, index }) => (
  <div
    className={`
      col-span-1 h-64 sm:h-80 bg-gray-700 rounded-xl overflow-hidden
      shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-500 ease-out cursor-pointer
      transform opacity-0 translate-y-8
      animate-fade-in
    `}
    style={{
      backgroundImage: `url(${url})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      animationDelay: `${index * 200 + 800}ms`,
    }}
  >
    {/* Overlay for aesthetic glow/protection */}
    <div className="w-full h-full bg-black/20 hover:bg-transparent transition-all duration-500"></div>
  </div>
);

// --- Main App Component ---

export default function Hotel() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger initial fade-in animation on mount
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 font-sans text-white" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Tailwind Custom Utility for Keyframe Animation */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
          opacity: 0;
        }
        html {
          scroll-behavior: smooth;
        }
      `}</style>

      {/* --- Header / Hero Section --- */}
      <header
        className={`
          relative h-96 md:h-[60vh] flex items-center justify-center text-center
          transition-opacity duration-1000 ease-in
          ${isVisible ? 'opacity-100' : 'opacity-0'}
          bg-cover bg-center
        `}
        // Updated placeholder image text for "King Hotel"
        style={{ backgroundImage: 'url(https://placehold.co/1200x600/0f172a/ffffff?text=KING+HOTEL+LUXURY+ESTATE)' }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="z-10 px-4">
          <h1 className="text-4xl sm:text-7xl font-extrabold tracking-tight mb-4 animate-fade-in text-amber-400" style={{ animationDelay: '200ms' }}>
            👑 King Hotel
          </h1>
          <p className="text-lg sm:text-2xl text-white font-light animate-fade-in" style={{ animationDelay: '400ms' }}>
            Where Royalty Resides. Experience Opulence.
          </p>
          <a
            href="#rooms"
            className="mt-6 inline-block px-8 py-3 bg-amber-500 text-gray-900 font-bold rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 hover:bg-amber-400 animate-fade-in"
            style={{ animationDelay: '600ms' }}
          >
            View Suites
          </a>
        </div>
      </header>

      <main className="container mx-auto p-4 md:p-8">

        {/* --- About Hotel Section (Animated Fade-In) --- */}
        <section
          className={`
            my-16 md:my-24 p-6 md:p-10 bg-gray-800/80 rounded-2xl shadow-2xl
            transition-all duration-1000 ease-out transform
            ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
          `}
        >
          <h2 className="text-3xl font-bold text-amber-400 mb-6 border-b border-amber-700 pb-2">
            About The King Hotel
          </h2>
          <p className="text-gray-300 leading-relaxed text-base md:text-lg">
            **The King Hotel** is the epitome of grandeur and comfort. We are committed to providing a truly regal experience,
            where every guest is treated like royalty. Our establishment combines classic architectural elegance with cutting-edge
            modern amenities. From the magnificent lobbies to the secluded private terraces, every space in The King Hotel
            is designed to immerse you in an atmosphere of exclusive luxury and unparalleled service.
          </p>
          <p className="mt-4 text-gray-400 text-sm italic">
            "Your crown awaits at the most luxurious destination."
          </p>
        </section>

        {/* --- Room Facilities Section (Staggered Animated Grid) --- */}
        <section className="my-16 md:my-24">
          <h2 className="text-3xl font-bold text-amber-400 mb-8 text-center">
            Exclusive Amenities for Your Comfort
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilitiesData.map((facility, index) => (
              <FacilityItem
                key={facility.name}
                name={facility.name}
                icon={facility.icon}
                isVisible={isVisible}
                index={index}
              />
            ))}
          </div>
        </section>

        {/* --- Beautiful Room & Bed Gallery (Animated Cards) --- */}
        <section id="rooms" className="my-16 md:my-24">
          <h2 className="text-3xl font-bold text-amber-400 mb-8 text-center">
            Our Beautifully Designed Suites
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
            Experience rooms designed for ultimate relaxation, featuring custom-made beds, exquisite interiors, and stunning panoramic views.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="col-span-1 md:col-span-2">
              <RoomCard url={roomImages[0]} index={0} />
              <p className="mt-4 text-sm text-center text-gray-400">The Royal King Bed and Interior</p>
            </div>
            <div>
              <RoomCard url={roomImages[1]} index={1} />
              <p className="mt-4 text-sm text-center text-gray-400">Opulent Bathroom Suite</p>
            </div>
            <div className="md:col-span-1 md:row-start-2">
              <RoomCard url={roomImages[2]} index={2} />
              <p className="mt-4 text-sm text-center text-gray-400">Sunset Balcony View</p>
            </div>
            <div className="col-span-1 md:col-span-2 md:row-start-2">
              <RoomCard url={'https://placehold.co/800x600/334155/ffffff?text=Regal+Living+Space'} index={3} />
              <p className="mt-4 text-sm text-center text-gray-400">Regal Living Space</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link to='/booking' className="px-10 py-4 bg-amber-600 text-gray-900 font-semibold text-lg rounded-full shadow-xl transition-all duration-300 transform hover:scale-105 hover:bg-amber-500 active:ring-4 active:ring-amber-500/50">
              Book Your Royal Stay
            </Link>
          </div>
        </section>
      </main>

      {/* --- Footer --- */}
      <footer className="bg-gray-800 p-6 text-center text-gray-500 mt-12">
        <p className="text-sm">&copy; {new Date().getFullYear()} **King Hotel**. All Rights Reserved. | Designed for Immersive Experience.</p>
      </footer>
    </div>
  );
};


