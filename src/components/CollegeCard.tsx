"use client";
import { MapPin, Star, IndianRupee, ExternalLink, Building2 } from 'lucide-react';
import { useCompare } from '../context/CompareContext';
import Link from 'next/link';
import { useRouter } from 'next/navigation'; // Added for redirect

interface CollegeProps {
  college: {
    id: number;
    name: string;
    location: string;
    fees: number;
    rating: number;
  };
}

export default function CollegeCard({ college }: CollegeProps) {
  const { addToCompare, selectedColleges } = useCompare();
  const router = useRouter(); // Initialize router
  
  const cleanName = college.name.split("More Details")[0].trim();
  const isSelected = selectedColleges.some((c) => c.id === college.id);

  // 🔥 RESTRICTED ACCESS LOGIC: Put this inside the component
  const handleCompareClick = () => {
    const token = localStorage.getItem('token');
    
    if (!token) {
      alert("Please login to use the Compare feature!");
      router.push('/login');
      return;
    }

    if (selectedColleges.length >= 3) {
      alert("You can only compare up to 3 colleges at a time.");
      return;
    }

    addToCompare(college);
  };

  return (
    <div className="group bg-white rounded-2xl border border-gray-200 p-5 hover:shadow-xl hover:border-blue-200 transition-all duration-300 flex flex-col h-full">
      <div className="flex justify-between items-start mb-4">
        <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 shadow-inner">
          <Building2 size={24} strokeWidth={1.5} />
        </div>
        <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg text-yellow-700 text-xs font-bold">
          <Star size={14} fill="currentColor" />
          {college.rating}
        </div>
      </div>

      <div className="mb-4 flex-grow">
        <h3 className="text-lg font-bold text-gray-900 leading-tight group-hover:text-blue-600 transition">
          {cleanName}
        </h3>
        <Link 
          href={`/college?id=${college.id}`}
          className="inline-flex items-center gap-1 text-blue-500 text-xs font-semibold mt-2 hover:text-blue-700 transition"
        >
          View Full Details <ExternalLink size={12} />
        </Link>
      </div>
      
      <div className="flex items-center gap-1 text-gray-500 text-sm mb-6">
        <MapPin size={14} />
        {college.location}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-50">
        <div>
          <p className="text-xs text-gray-400 uppercase font-semibold">Average Fees</p>
          <div className="flex items-center font-bold text-gray-900">
            <IndianRupee size={14} />
            {college.fees.toLocaleString('en-IN')}
          </div>
        </div>
        
        {/* Updated Button to use handleCompareClick */}
        <button 
          onClick={handleCompareClick}
          disabled={isSelected}
          className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
            isSelected 
            ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
            : 'bg-blue-600 text-white hover:bg-blue-700 hover:scale-105 shadow-md active:scale-95'
          }`}
        >
          {isSelected ? 'Added' : 'Compare'}
        </button>
      </div>
    </div>
  );
}