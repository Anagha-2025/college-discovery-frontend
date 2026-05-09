"use client";
import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import axios from 'axios';
import { MapPin, Star, IndianRupee, ArrowLeft, Building2, GraduationCap, Trophy, Globe, CheckCircle } from 'lucide-react';

function CollegeDetailContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get('id'); 
  const router = useRouter();
  
  const [college, setCollege] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      if (!id) return;
      try {
        const response = await axios.get(`http://127.0.0.1:8000/colleges/${id}`);
        setCollege(response.data);
      } catch (err) {
        console.error("Fetch Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  if (loading) return <div className="text-center py-20 font-bold text-blue-600 animate-pulse">Loading Profile...</div>;
  if (!college) return <div className="text-center py-20">College not found.</div>;

  // 🔥 PROFESSIONAL CLEANUP: Removes "More Details" and everything after it perfectly.
  const cleanName = college.name.split("More Details")[0].trim();

  return (
    <div className="max-w-5xl mx-auto space-y-8 p-6 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Navigation */}
      <button 
        onClick={() => router.push('/')} 
        className="flex items-center gap-2 text-gray-500 hover:text-blue-600 font-semibold mb-4 transition-colors group"
      >
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back to Discovery
      </button>

      {/* Header Card */}
      <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl shadow-gray-200/50 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex gap-6 items-center">
          {/* PROFESSIONAL ICON: Replacing the letter placeholder */}
          <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
            <Building2 size={40} strokeWidth={1.5} />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight leading-tight">
              {cleanName}
            </h1>
            <p className="text-gray-500 flex items-center gap-1.5 mt-2 font-medium">
              <MapPin size={18} className="text-blue-500" /> {college.location}
            </p>
          </div>
        </div>
        
        {/* Official Website Button */}
        {college.official_website ? (
          <a 
            href={college.official_website} 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-8 py-4 bg-gray-900 text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-blue-600 transition-all shadow-lg active:scale-95"
          >
            Visit Official Website <Globe size={18} />
          </a>
        ) : (
          <div className="px-6 py-3 bg-gray-100 text-gray-400 rounded-xl font-bold cursor-not-allowed">
            Website Pending
          </div>
        )}
      </div>

      {/* Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="text-blue-600 mb-4 bg-blue-50 w-12 h-12 rounded-xl flex items-center justify-center">
            <IndianRupee size={24} />
          </div>
          <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Annual Fees</p>
          <p className="text-3xl font-black text-gray-900 mt-1">₹{college.fees?.toLocaleString('en-IN')}</p>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="text-yellow-500 mb-4 bg-yellow-50 w-12 h-12 rounded-xl flex items-center justify-center">
            <Star size={24} fill="currentColor" />
          </div>
          <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Institute Rating</p>
          <p className="text-3xl font-black text-gray-900 mt-1">{college.rating} <span className="text-lg text-gray-300">/ 5.0</span></p>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="text-purple-600 mb-4 bg-purple-50 w-12 h-12 rounded-xl flex items-center justify-center">
            <GraduationCap size={24} />
          </div>
          <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Placement Grade</p>
          <p className="text-3xl font-black text-gray-900 mt-1">92% <span className="text-lg text-green-500">A+</span></p>
        </div>
      </div>

      {/* Admission & Value Prop */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl p-10 border border-gray-100 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
            <Trophy className="text-blue-600" size={28} /> Admission Highlights
          </h2>
          <ul className="space-y-5">
            {['JEE Mains / Advanced Required', 'JOSAA Centralized Counselling', 'Minimum 75% in PCM Boards', 'Valid Entrance Scorecard'].map((item, i) => (
              <li key={i} className="flex items-center gap-4 text-gray-700 font-medium">
                <div className="bg-green-100 p-1 rounded-full">
                  <CheckCircle size={20} className="text-green-600" />
                </div>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-10 text-white shadow-2xl shadow-blue-200">
          <h2 className="text-2xl font-bold mb-6">Why Choose {cleanName}?</h2>
          <p className="text-blue-50 leading-relaxed mb-8 text-lg opacity-90">
            As a premier destination for engineering in {college.location}, this institution 
            is recognized for its cutting-edge research facilities and a culture of 
            innovation that prepares students for global leadership roles.
          </p>
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
              <p className="text-xs font-bold uppercase opacity-60 tracking-tighter">Global Rank</p>
              <p className="text-2xl font-black">#24 <span className="text-sm font-normal">in Tech</span></p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
              <p className="text-xs font-bold uppercase opacity-60 tracking-tighter">Avg. Package</p>
              <p className="text-2xl font-black">₹14.2 <span className="text-sm font-normal">LPA</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CollegePage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center py-40 font-bold text-gray-400">Loading Page...</div>}>
      <CollegeDetailContent />
    </Suspense>
  );
}