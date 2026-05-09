"use client";
import React, { createContext, useContext, useState } from 'react';

interface College {
  id: number;
  name: string;
  location: string;
  fees: number;
  rating: number;
}

interface CompareContextType {
  selectedColleges: College[];
  addToCompare: (college: College) => void;
  removeFromCompare: (id: number) => void;
  clearCompare: () => void; // 🔥 Added this to the interface
}

const CompareContext = createContext<CompareContextType | undefined>(undefined);

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const [selectedColleges, setSelectedColleges] = useState<College[]>([]);

  const addToCompare = (college: College) => {
    if (selectedColleges.length < 3 && !selectedColleges.find(c => c.id === college.id)) {
      setSelectedColleges([...selectedColleges, college]);
    }
  };

  const removeFromCompare = (id: number) => {
    setSelectedColleges(selectedColleges.filter(c => c.id !== id));
  };

  // 🔥 Moved inside so it can access setSelectedColleges
  const clearCompare = () => {
    setSelectedColleges([]);
  };

  return (
    <CompareContext.Provider value={{ selectedColleges, addToCompare, removeFromCompare, clearCompare }}>
      {children}
    </CompareContext.Provider>
  );
}

export const useCompare = () => {
  const context = useContext(CompareContext);
  if (!context) throw new Error("useCompare must be used within a CompareProvider");
  return context;
};