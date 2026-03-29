import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './screens/Home';
import BookRide from './screens/BookRide';
import Matching from './screens/Matching';
import RideStatus from './screens/RideStatus';
import Payment from './screens/Payment';
import { AnimatePresence } from 'framer-motion';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-950 flex flex-col text-white pb-20 md:pb-0 font-sans">
        <Header />
        <main className="flex-1 overflow-x-hidden pt-16">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/book" element={<BookRide />} />
              <Route path="/matching" element={<Matching />} />
              <Route path="/ride" element={<RideStatus />} />
              <Route path="/payment" element={<Payment />} />
            </Routes>
          </AnimatePresence>
        </main>
      </div>
    </Router>
  );
}

export default App;
