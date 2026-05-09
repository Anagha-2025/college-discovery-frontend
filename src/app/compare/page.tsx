"use client";
import { useCompare } from '../../context/CompareContext';
import { IndianRupee, Star, MapPin, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function ComparePage() {
  const { selectedColleges, removeFromCompare } = useCompare();
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert("Please login to access the Comparison Matrix.");
      router.push('/login');
    }
  }, [router]);

  if (selectedColleges.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-900">No colleges selected</h2>
        <p className="text-gray-500 mt-2">Go back to explore and select institutions.</p>
        <Link href="/explore" className="inline-block mt-6 px-6 py-3 bg-blue-600 text-white rounded-xl font-bold">
          Explore Colleges
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Comparison Matrix</h1>
        <p className="text-gray-500 font-medium">Side-by-side analysis of your top {selectedColleges.length} choices</p>
      </div>

      <div className="overflow-x-auto rounded-3xl border border-gray-100 shadow-xl">
        <table className="w-full bg-white border-collapse">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/50">
              <th className="p-8 text-left text-gray-400 font-bold uppercase tracking-widest text-xs w-1/4">Criteria</th>
              {selectedColleges.map((college) => (
                <th key={college.id} className="p-8 text-left w-1/4 relative min-w-[250px]">
                  <button 
                    onClick={() => removeFromCompare(college.id)}
                    className="absolute top-4 right-4 p-1.5 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white rounded-full transition-all"
                  >
                    <X size={14} />
                  </button>
                  <div className="text-blue-600 font-black text-lg leading-tight">
                    {college.name.replace(/More Details.*/gi, '').trim()}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            <tr>
              <td className="p-8 font-bold text-gray-900 bg-gray-50/30">Location</td>
              {selectedColleges.map((college) => (
                <td key={college.id} className="p-8 text-gray-600 font-medium">
                  <div className="flex items-center gap-2"><MapPin size={16} className="text-blue-500"/> {college.location}</div>
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-8 font-bold text-gray-900 bg-gray-50/30">Annual Fees</td>
              {selectedColleges.map((college) => (
                <td key={college.id} className="p-8 font-black text-gray-900 text-xl">
                  <div className="flex items-center"><IndianRupee size={20}/> {college.fees.toLocaleString('en-IN')}</div>
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-8 font-bold text-gray-900 bg-gray-50/30">Rating</td>
              {selectedColleges.map((college) => (
                <td key={college.id} className="p-8">
                  <div className="flex items-center gap-1.5 text-yellow-600 font-black text-xl">
                    <Star size={20} fill="currentColor" /> {college.rating}
                  </div>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}