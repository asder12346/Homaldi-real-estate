import { useEffect } from 'react';
import Properties from '../components/Properties';

export default function AllPropertiesPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="pt-32 pb-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">All Properties</h1>
        <div className="w-24 h-1 bg-accent mb-6" />
        <p className="text-lg text-slate-600 max-w-2xl">
          Browse our complete portfolio of premium real estate developments across the country.
        </p>
      </div>
      <Properties showHeader={false} />
    </main>
  );
}
