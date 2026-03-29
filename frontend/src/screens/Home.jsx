import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Zap, Globe } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 md:py-20 flex flex-col md:flex-row items-center gap-12">
      <motion.div 
        className="flex-1 space-y-8"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
          Decentralized <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
            Ride Sharing
          </span>
        </h1>
        <p className="text-xl text-gray-400 max-w-lg">
          Experience the future of mobility. No middlemen, lower fees, and completely powered by the Polygon blockchain.
        </p>
        
        <button 
          onClick={() => navigate('/book')}
          className="group flex items-center gap-3 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all shadow-[0_0_30px_-5px_#3b82f6] hover:shadow-[0_0_40px_-5px_#3b82f6] cursor-pointer"
        >
          Book a Ride Now
          <ArrowRight className="group-hover:translate-x-1 transition-transform" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 border-t border-gray-800">
          <div className="space-y-2">
            <ShieldCheck className="text-emerald-400" size={32} />
            <h3 className="font-semibold text-lg">Secure Escrow</h3>
            <p className="text-gray-400 text-sm">Smart contracts handle transactions.</p>
          </div>
          <div className="space-y-2">
            <Zap className="text-amber-400" size={32} />
            <h3 className="font-semibold text-lg">Lightning Fast</h3>
            <p className="text-gray-400 text-sm">Powered by Polygon network.</p>
          </div>
          <div className="space-y-2">
            <Globe className="text-blue-400" size={32} />
            <h3 className="font-semibold text-lg">Global Reach</h3>
            <p className="text-gray-400 text-sm">Connect anywhere in the world.</p>
          </div>
        </div>
      </motion.div>

      <motion.div 
        className="flex-1 w-full"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="relative w-full aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-gray-800 bg-gray-900 flex items-center justify-center group">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-emerald-500/20 opacity-50"></div>
          <img 
            src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80" 
            alt="City rides" 
            className="object-cover w-full h-full opacity-60 group-hover:opacity-80 transition-opacity duration-700"
          />
        </div>
      </motion.div>
    </div>
  );
}
