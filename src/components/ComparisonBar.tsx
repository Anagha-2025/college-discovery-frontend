"use client";
import { useCompare } from '../context/CompareContext';
import { X, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function ComparisonBar() {
  const pathname = usePathname();
  const { selectedColleges, removeFromCompare } = useCompare();

  // 🚫 DEFINE FORBIDDEN PAGES: The bar will hide on these routes
  const forbiddenPaths = ['/compare', '/login', '/signup'];
  
  const isForbidden = forbiddenPaths.includes(pathname);

  // Hide if no colleges selected OR if we are on a forbidden page
  if (selectedColleges.length === 0 || isForbidden) return null;

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-full max-w-2xl px-4 animate-in slide-in-from-bottom-10 duration-300">
      <div className="bg-gray-900 text-white rounded-2xl shadow-2xl p-4 flex items-center justify-between border border-gray-700 backdrop-blur-md bg-opacity-95">
        <div className="flex items-center gap-4">
          <div className="flex -space-x-2">
            {selectedColleges.map((college) => (
              <div key={college.id} className="relative group">
                <div className="w-10 h-10 bg-blue-600 rounded-full border-2 border-gray-900 flex items-center justify-center text-xs font-bold uppercase shadow-lg">
                  {college.name.charAt(0)}
                </div>
                <button 
                  onClick={() => removeFromCompare(college.id)}
                  className="absolute -top-1 -right-1 bg-red-500 rounded-full p-0.5 hover:bg-red-600 transition shadow-md active:scale-90"
                >
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>
          <p className="text-sm font-semibold tracking-tight">
            {selectedColleges.length} {selectedColleges.length === 1 ? 'College' : 'Colleges'} Selected
          </p>
        </div>

        <Link 
          href="/compare"
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-6 py-2.5 rounded-xl font-bold text-sm transition-all shadow-lg shadow-blue-500/20 active:scale-95"
        >
          Compare Now
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}