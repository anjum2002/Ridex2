import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

export default function Matching() {
  const navigate = useNavigate();

  useEffect(() => {
    // Simulate finding a driver after 3 seconds
    const timer = setTimeout(() => {
      navigate('/ride');
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex-1 flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] p-4 font-sans"
    >
      <div className="bg-gray-900 border border-gray-800 p-8 rounded-3xl shadow-2xl flex flex-col items-center max-w-sm w-full text-center">
        <div className="relative mb-8">
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute inset-0 bg-blue-500 rounded-full blur-xl opacity-20"
          ></motion.div>
          <div className="bg-gray-800 p-4 rounded-full relative z-10 border border-gray-700 shadow-xl">
            <Loader2 className="w-12 h-12 text-blue-400 animate-spin" />
          </div>
        </div>
        
        <h2 className="text-2xl font-bold mb-2">Connecting to Network</h2>
        <p className="text-gray-400 text-sm mb-6">
          Locating nearby drivers via Polygon smart contract and creating secure escrow...
        </p>
        
        <div className="w-full bg-gray-950 h-2 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-blue-500"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 3, ease: "linear" }}
          ></motion.div>
        </div>
      </div>
    </motion.div>
  );
}
