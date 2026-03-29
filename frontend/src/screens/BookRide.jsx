import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Sparkles } from 'lucide-react';
import Map from '../components/Map';

export default function BookRide() {
  const navigate = useNavigate();
  const [pickup, setPickup] = useState('Central Park, NY');
  const [dropoff, setDropoff] = useState('Times Square, NY');

  const handleBook = (e) => {
    e.preventDefault();
    navigate('/matching');
  };

  return (
    <div className="relative w-full h-[calc(100vh-4rem)] flex overflow-hidden">
      {/* Map Background */}
      <div className="absolute inset-0 z-0">
        <Map center={[40.7690, -73.9760]} pickup={[40.7812, -73.9665]} dropoff={[40.7580, -73.9855]} className="absolute inset-0 w-full h-full" />
      </div>

      {/* Centered Glassmorphism Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="relative z-10 m-auto w-full max-w-lg px-4 pointer-events-none drop-shadow-2xl"
      >
        <div className="bg-[#0a0a0a]/85 backdrop-blur-3xl border border-white/10 rounded-[2rem] p-8 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] pointer-events-auto">
          
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold tracking-tight mb-2 text-white drop-shadow-sm">Where to?</h2>
            <p className="text-gray-400 text-sm font-medium">Request a ride, hop in, and go.</p>
          </div>
          
          <form onSubmit={handleBook} className="space-y-6">
            <div className="space-y-5 relative bg-white/[0.03] p-6 rounded-[2rem] border border-white/5 shadow-inner">
              <div className="absolute left-[41px] top-14 bottom-14 w-[3px] rounded-full bg-gradient-to-b from-blue-500 to-emerald-400 z-0"></div>
              
              <div className="relative z-10">
                <label className="block text-[11px] font-bold text-gray-500 mb-2 uppercase tracking-widest pl-2">Pickup Location</label>
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-blue-500/10 rounded-xl flex items-center justify-center group-focus-within:bg-blue-500/20 transition-all duration-300">
                    <MapPin className="text-blue-400" size={16} />
                  </div>
                  <input 
                    type="text" 
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value)}
                    className="w-full bg-[#111111]/80 border border-white/5 rounded-2xl py-4 pl-16 pr-4 text-[17px] text-white font-medium focus:outline-none focus:border-blue-500/50 focus:bg-[#1a1a1a]/90 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-sm"
                    placeholder="Enter pickup location"
                  />
                </div>
              </div>

              <div className="relative z-10 pt-2">
                <label className="block text-[11px] font-bold text-gray-500 mb-2 uppercase tracking-widest pl-2">Dropoff Location</label>
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-emerald-500/10 rounded-xl flex items-center justify-center group-focus-within:bg-emerald-500/20 transition-all duration-300">
                    <Navigation className="text-emerald-400" size={16} />
                  </div>
                  <input 
                    type="text" 
                    value={dropoff}
                    onChange={(e) => setDropoff(e.target.value)}
                    className="w-full bg-[#111111]/80 border border-white/5 rounded-2xl py-4 pl-16 pr-4 text-[17px] text-white font-medium focus:outline-none focus:border-emerald-500/50 focus:bg-[#1a1a1a]/90 focus:ring-4 focus:ring-emerald-500/10 transition-all shadow-sm"
                    placeholder="Enter destination"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between bg-gradient-to-r from-blue-500/10 to-emerald-500/10 border border-white/10 rounded-2xl p-5 mb-8 shadow-inner relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/20 blur-[50px] rounded-full"></div>
              <div className="relative flex items-center gap-3 z-10">
                <div className="p-2.5 bg-[#111]/50 rounded-[14px] border border-white/5 shadow-sm">
                  <Sparkles className="text-amber-300" size={20} />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-gray-400 tracking-wide">ESTIMATED FARE</span>
                  <span className="text-[13px] text-emerald-400 font-bold tracking-wide">Network Secured</span>
                </div>
              </div>
              <span className="relative z-10 text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-emerald-300 drop-shadow-sm">
                12.5 POL
              </span>
            </div>

            <button 
              type="submit"
              className="group relative w-full flex justify-center py-5 px-4 rounded-2xl text-[19px] font-black tracking-wide text-white bg-white/5 hover:bg-white/10 overflow-hidden transition-all duration-300 border border-white/10 shadow-2xl shadow-blue-500/20 hover:shadow-emerald-500/30 cursor-pointer"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-blue-600 via-blue-500 to-emerald-500 opacity-90 group-hover:opacity-100 transition-opacity"></div>
              <span className="relative z-10 shadow-black drop-shadow-lg flex items-center gap-2">
                Continue Booking
              </span>
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
