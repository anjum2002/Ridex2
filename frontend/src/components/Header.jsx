import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Car, Wallet, Menu } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Header() {
  const location = useLocation();
  const connectWallet = async () => {
    if (window.ethereum) {
      await window.ethereum.request({ method: 'eth_requestAccounts' });
    } else {
      alert("Please install MetaMask!");
    }
  };

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/70 backdrop-blur-3xl border-b border-white/[0.05] shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 text-xl font-bold text-white group">
          <div className="w-9 h-9 rounded-[12px] bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:shadow-emerald-500/30 transition-shadow">
            <Car size={18} className="text-white drop-shadow-sm" />
          </div>
          <span className="tracking-tight text-xl font-extrabold text-[#f0f0f0]">Ride<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">X</span></span>
        </Link>

        <div className="flex items-center gap-4">
          <button 
            onClick={connectWallet}
            className="hidden md:flex items-center gap-2 bg-white/5 hover:bg-white/10 transition-all duration-300 px-5 py-2.5 rounded-[14px] text-sm font-semibold border border-white/10 shadow-sm cursor-pointer"
          >
            <Wallet size={16} className="text-blue-400" />
            Connect Wallet
          </button>
          <button className="md:hidden p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 cursor-pointer transition-colors">
            <Menu size={22} className="text-gray-300" />
          </button>
        </div>
      </div>
    </motion.header>
  );
}
