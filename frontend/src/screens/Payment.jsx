import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, ShieldCheck, ArrowLeft, Download } from 'lucide-react';

export default function Payment() {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      className="flex-1 flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] p-4 font-sans"
    >
      <div className="bg-gray-900 border border-gray-800 p-8 rounded-3xl shadow-2xl flex flex-col items-center max-w-md w-full text-center relative overflow-hidden">
        
        {/* Success background effect */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-400 to-emerald-600"></div>

        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="mb-6 relative"
        >
          <div className="absolute inset-0 bg-emerald-500 rounded-full blur-xl opacity-30"></div>
          <CheckCircle2 className="w-20 h-20 text-emerald-400 relative z-10" />
        </motion.div>
        
        <h2 className="text-3xl font-bold mb-2">Ride Completed</h2>
        <p className="text-gray-400 mb-8">Escrow funds have been successfully released to the driver's wallet.</p>
        
        <div className="w-full bg-gray-950 border border-gray-800 rounded-xl p-6 mb-8 text-left space-y-4">
          <div className="flex justify-between items-center border-b border-gray-800 pb-4">
            <span className="text-gray-400">Total Paid</span>
            <span className="text-2xl font-bold text-white">12.5 POL</span>
          </div>
          
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-500">Transaction hash</span>
            <a href="#" className="text-blue-400 hover:text-blue-300 truncate w-32 md:w-48 text-right underline underline-offset-2">
              0xabc123...def456
            </a>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-500">Verification</span>
            <span className="flex items-center gap-1 text-emerald-400"><ShieldCheck size={14} /> Secured on Polygon</span>
          </div>
        </div>
        
        <div className="flex gap-4 w-full">
          <button 
            onClick={() => navigate('/')}
            className="flex-1 bg-gray-800 hover:bg-gray-700 text-white font-semibold py-3 rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-2"
          >
            <ArrowLeft size={18} /> Home
          </button>
          <button 
            className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-2"
          >
            <Download size={18} /> Receipt
          </button>
        </div>

      </div>
    </motion.div>
  );
}
