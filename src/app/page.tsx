"use client";
import { useEffect, useState } from 'react'; // Add these
import Link from 'next/link';
import { Search, ShieldCheck, GraduationCap, ArrowRight, Sparkles, Trophy } from 'lucide-react';

export default function LandingPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check if user is logged in on mount
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
  }, []);

  return (
    <div className="min-h-[85vh] flex flex-col items-center justify-center p-6 bg-gradient-to-b from-white to-blue-50">
      <div className="text-center max-w-4xl">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-bold mb-8 animate-pulse">
          <Sparkles size={16} /> New: AI Rank Predictor 2026
        </div>

        <h1 className="text-6xl md:text-8xl font-black text-gray-900 mb-8 tracking-tighter leading-tight">
          Find Your <span className="text-blue-600">Perfect</span> <br/>Engineering Fit.
        </h1>
        
        <p className="text-xl text-gray-600 mb-12 leading-relaxed max-w-2xl mx-auto">
          The ultimate discovery platform for students. Explore institutions, 
          compare top choices, and predict your admission chances based on JEE ranks.
        </p>

        {/* 🔥 DYNAMIC BUTTON SECTION 🔥 */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Link href="/explore" className="group px-10 py-5 bg-blue-600 text-white rounded-2xl font-bold text-xl hover:bg-blue-700 transition-all flex items-center gap-3 shadow-2xl shadow-blue-200 active:scale-95">
            Explore Colleges <Search size={22} />
          </Link>
          
          {isLoggedIn ? (
            // If logged in, show the Predictor button instead of Login
            <Link href="/predictor" className="px-10 py-5 bg-green-600 text-white rounded-2xl font-bold text-xl hover:bg-green-700 transition-all flex items-center gap-3 shadow-xl active:scale-95">
              Go to Predictor <Trophy size={22} />
            </Link>
          ) : (
            // If not logged in, show the Sign In button
            <Link href="/login" className="px-10 py-5 bg-white text-gray-900 border-2 border-gray-100 rounded-2xl font-bold text-xl hover:border-blue-600 hover:text-blue-600 transition-all flex items-center gap-3 shadow-sm active:scale-95">
              Sign In / Register <ShieldCheck size={22} />
            </Link>
          )}
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div className="p-8 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-4"><Search size={24} /></div>
            <h3 className="font-black text-xl mb-2">Explore</h3>
            <p className="text-gray-500 text-sm">Access the verified database of colleges with updated 2026 fee structures.</p>
          </div>
          <div className="p-8 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm">
            <div className="w-12 h-12 bg-yellow-50 text-yellow-600 rounded-2xl flex items-center justify-center mb-4"><Trophy size={24} /></div>
            <h3 className="font-black text-xl mb-2">Predict</h3>
            <p className="text-gray-500 text-sm">Login to map your JEE rank to realistic admission goals across NITs and IITs.</p>
          </div>
          <div className="p-8 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm">
            <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mb-4"><ArrowRight size={24} /></div>
            <h3 className="font-black text-xl mb-2">Compare</h3>
            <p className="text-gray-500 text-sm">Unlock side-by-side matrices to weigh infrastructure, fees, and ratings.</p>
          </div>
        </div>
      </div>
    </div>
  );
}