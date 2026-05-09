"use client";
import { useEffect, useState } from 'react';
import axios from 'axios';
import CollegeCard from '../../components/CollegeCard'; 
import { Search } from 'lucide-react';

export default function ExplorePage() {
  const [colleges, setColleges] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  // 1. Define the URL correctly at the top of the component
  const baseUrl = "https://college-discovery-api-lx03.onrender.com"; 

  useEffect(() => {
    const fetchColleges = async () => {
      try {
        setLoading(true);
        
        // 2. Use the baseUrl variable here so it hits Render, NOT localhost
        const response = await axios.get(`${baseUrl}/colleges`, {
          params: { search: searchTerm }
        });
        
        setColleges(response.data);
      } catch (error) {
        console.error("Error fetching colleges:", error);
      } finally {
        setLoading(false);
      }
    };

    const delayDebounceFn = setTimeout(() => {
      fetchColleges();
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]); // Re-run when searchTerm changes

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-10">
      <div className="text-center space-y-4 py-10">
        <h1 className="text-4xl font-black text-gray-900">Explore Institutions</h1>
        <p className="text-gray-500">Discover and shortlist the best engineering colleges in India.</p>
      </div>

      <div className="max-w-2xl mx-auto relative group">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-blue-500 transition-colors">
          <Search size={20} />
        </div>
        <input
          type="text"
          placeholder="Search by college name (e.g. Bombay, Delhi)..."
          className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-2xl shadow-sm focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all outline-none text-lg"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="text-center py-20 font-bold text-gray-400 animate-pulse">Filtering through database...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {colleges.map((college: any) => (
            <CollegeCard key={college.id} college={college} />
          ))}
          {colleges.length === 0 && (
            <div className="col-span-full text-center py-20 text-gray-500 italic bg-gray-50 rounded-3xl border-2 border-dashed border-gray-100">
              No colleges found matching "{searchTerm}"
            </div>
          )}
        </div>
      )}
    </div>
  );
}