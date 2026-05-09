import { CompareProvider } from '../context/CompareContext';
import Navbar from '../components/Navbar';
import CompareBar from '../components/ComparisonBar';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* This tells the browser to load the Tailwind engine immediately */}
        <script src="https://cdn.tailwindcss.com"></script>
        <style dangerouslySetInnerHTML={{ __html: `
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap');
          body { font-family: 'Inter', sans-serif !important; }
        `}} />
      </head>
      <body className="bg-slate-50 min-h-screen text-slate-900">
        <CompareProvider>
          <Navbar />
          <main className="max-w-7xl mx-auto px-6 py-8">
            {children}
          </main>
          <CompareBar />
        </CompareProvider>
      </body>
    </html>
  );
}