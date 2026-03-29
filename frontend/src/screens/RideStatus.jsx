import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Star, MapPin, Navigation, Phone, MessageSquare } from 'lucide-react';
import Map from '../components/Map';

export default function RideStatus() {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="container mx-auto px-4 py-8 flex flex-col md:flex-row gap-8 h-[calc(100vh-4rem)] max-w-7xl font-sans"
    >
      <div className="w-full md:w-1/3 bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
        
        <div>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
            Ride in Progress
          </h2>
          
          <div className="bg-gray-950 border border-gray-800 rounded-xl p-4 mb-6 flex items-center justify-between">
            <div className="flex gap-4 items-center">
              <div className="bg-blue-500/20 p-3 rounded-full text-blue-400">
                <User size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-lg flex items-center gap-2">Alex <span className="text-sm bg-gray-800 px-2 py-0.5 rounded text-gray-300 flex items-center gap-1"><Star size={12} className="text-amber-400"/> 4.9</span></h3>
                <p className="text-gray-400 text-sm">Tesla Model 3 • ABC 1234</p>
              </div>
            </div>
          </div>

          <div className="space-y-4 mb-8">
            <div className="flex items-start gap-4">
              <MapPin className="text-blue-400 mt-1" size={20} />
              <div>
                <p className="text-sm text-gray-400">Pickup</p>
                <p className="font-medium">Central Park, NY</p>
              </div>
            </div>
            <div className="w-0.5 h-6 bg-gray-800 ml-[9px] -my-2"></div>
            <div className="flex items-start gap-4">
              <Navigation className="text-emerald-400 mt-1" size={20} />
              <div>
                <p className="text-sm text-gray-400">Dropoff</p>
                <p className="font-medium">Times Square, NY</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex gap-4">
            <button className="flex-1 bg-gray-800 hover:bg-gray-700 py-3 rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer">
              <Phone size={18} /> Call
            </button>
            <button className="flex-1 bg-gray-800 hover:bg-gray-700 py-3 rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer">
              <MessageSquare size={18} /> Message
            </button>
          </div>
          
          <button 
            onClick={() => navigate('/payment')}
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-4 rounded-xl transition-colors cursor-pointer"
          >
            Complete Ride
          </button>
        </div>

      </div>

      <div className="w-full md:w-2/3 h-full min-h-[400px]">
        <Map 
          center={[40.7690, -73.9760]} 
          pickup={[40.7812, -73.9665]} 
          dropoff={[40.7580, -73.9855]}
          driver={[40.7690, -73.9760]}
        />
      </div>
    </motion.div>
  );
}
