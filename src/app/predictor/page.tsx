"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { Trophy, Building2, MapPin, ExternalLink, AlertTriangle } from 'lucide-react';
import Link from 'next/link';

export default function RankPredictor() {
  const [rank, setRank] = useState('');
  const [matchedColleges, setMatchedColleges] = useState([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (!localStorage.getItem('token')) {
      router.push('/login');
    }
  }, [router]);

  const handlePredict = async () => {
    const userRank = parseFloat(rank);
    if (isNaN(userRank)) return;

    setLoading(true);
    try {
      // 🔥 PRODUCTION URL
      const response = await axios.get('https://college-discovery-api-lx03.onrender.com/colleges');
      
      const filtered = response.data.filter((college: any) => {
        const name = college.name.toUpperCase();
        if (name.includes("BOMBAY") || name.includes("MADRAS") || name.includes("DELHI")) {
          return userRank <= 2000;
        }
        if (name.includes("IIT")) {
          return userRank <= 10000;
        }
        if (name.includes("NIT") || name.includes("IIIT")) {
          return userRank <= 40000;
        }
        return userRank <= 100000; 
      });

      const sorted = filtered.sort((a: any, b: any) => b.rating - a.rating);
      setMatchedColleges(sorted);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-10">
      <div className="bg-blue-600 rounded-[3rem] p-12 text-white shadow-2xl text-center">
          <h1 className="text-5xl font-black mb-4 flex items-center justify-center gap-3">
            <Trophy className="text-yellow-400" size={48} /> Predictor 2026
          </h1>
          <p className="text-blue-100 text-lg mb-8 max-w-xl mx-auto">
            Find institutions matching your AIR rank.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto bg-white/10 p-2 rounded-[2rem] backdrop-blur-md">
            <input 
              type="number" 
              placeholder="Enter AIR Rank" 
              className="flex-1 px-8 py-5 rounded-2xl text-gray-900 font-bold outline-none"
              value={rank}
              onChange={(e) => setRank(e.target.value)}
            />
            <button 
              onClick={handlePredict}
              className="bg-gray-900 hover:bg-black text-white px-10 py-5 rounded-2xl font-black transition-all"
            >
              Predict
            </button>
          </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {matchedColleges.map((college: any) => (
          <Link 
            key={college.id} 
            href={`/college?id=${college.id}`}
            className="group bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-2xl transition-all"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
                <Building2 size={28} />
              </div>
              <span className="text-[10px] font-black uppercase text-green-600 bg-green-50 px-3 py-1.5 rounded-full">
                Eligible
              </span>
            </div>
            <h3 className="font-black text-xl text-gray-900 mb-2">
              {college.name.replace(/More Details.*/gi, '').trim()}
            </h3>
            <div className="flex items-center gap-2 text-gray-400 text-sm mb-6">
              <MapPin size={16} /> {college.location}
            </div>
            <div className="pt-6 border-t border-gray-50 flex justify-between items-center text-sm font-bold text-blue-500">
              <span>View Profile</span>
              <ExternalLink size={16} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}