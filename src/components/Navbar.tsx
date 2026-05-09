"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { School, LogOut, User, Trophy } from 'lucide-react';
import { useCompare } from '../context/CompareContext';

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState<string | null>(null);
  const router = useRouter();
  const pathname = usePathname();
  
  // Destructure clearCompare correctly from context
  const { clearCompare } = useCompare();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const name = localStorage.getItem('userName');
    setIsLoggedIn(!!token);
    setUserName(name);
  }, [pathname]);

  const handleLogout = () => {
    localStorage.clear();
    if (clearCompare) clearCompare(); // Safety check
    setIsLoggedIn(false);
    setUserName(null);
    router.push('/');
  };

  return (
    <nav className="flex justify-between items-center py-4 px-8 bg-white border-b sticky top-0 z-50 shadow-sm">
      <Link href="/" className="flex items-center gap-2 group">
        <div className="bg-blue-600 p-1.5 rounded-lg text-white group-hover:rotate-6 transition-transform">
          <School size={20} />
        </div>
        <span className="text-2xl font-black text-blue-600 tracking-tighter">CollegePath</span>
      </Link>
      
      <div className="flex items-center gap-6">
        <Link href="/explore" className="text-gray-600 font-bold hover:text-blue-600 transition">Explore</Link>
        
        {isLoggedIn && (
          <>
            <Link href="/predictor" className="text-gray-600 font-bold hover:text-blue-600 flex items-center gap-1 transition">
              <Trophy size={16} className="text-yellow-500" /> Predictor
            </Link>
            <Link href="/compare" className="text-gray-600 font-bold hover:text-blue-600 transition">Compare</Link>
          </>
        )}

        {isLoggedIn ? (
          <div className="flex items-center gap-4 border-l pl-6">
            <div className="text-right hidden sm:block">
              <p className="text-[10px] text-gray-400 font-bold uppercase leading-none">Logged in as</p>
              <p className="text-sm font-black text-gray-900">{userName || 'User'}</p>
            </div>
            <button 
              onClick={handleLogout} 
              className="p-2.5 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-all active:scale-95 shadow-sm"
            >
              <LogOut size={20}/>
            </button>
          </div>
        ) : (
          <Link 
            href="/login" 
            className="px-8 py-2.5 bg-gray-900 text-white rounded-xl font-bold hover:bg-blue-600 transition shadow-lg active:scale-95"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
}