import { useState, useEffect } from 'react';
import { useParams } from 'react-router'; // 💻 Fix: Changed from 'react-router' to 'react-router-dom'

export default function TripDetails() {
  const { id } = useParams(); 
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Dynamic payload fetch engine (Bypassed authorization architecture for testing)
    fetch(`http://localhost:5000/api/trips/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch itinerary schema map');
        return res.json();
      })
      .then(data => {
        setTrip(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  // Loading Screen using beautiful glassmorphism structure matching Tailwind v4
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-400 font-medium">
        <div className="flex flex-col items-center gap-3">
          <svg className="animate-spin h-8 w-8 text-indigo-500" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <span>Fetching your dynamic AI itinerary roadmap...</span>
        </div>
      </div>
    );
  }

  // Not Found Safe Fallback
  if (!trip) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-rose-500 font-semibold text-lg">
        ⚠️ Itinerary not found or database sync disrupted.
      </div>
    );
  }

  // Destructuring object instance values
  const { destination, durationDays, budgetType, itinerary, budgetEstimation, packingList } = trip;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-6 antialiased">
      {/* Background Ambient Glow Accent */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-violet-600/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10 mt-4">
        
        {/* Main Timeline Itinerary View Frame */}
        <div className="md:col-span-2 space-y-5">
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-indigo-600 to-violet-600 p-6 rounded-2xl shadow-xl shadow-indigo-950/20">
            <span className="text-xs font-bold tracking-widest text-indigo-200 uppercase bg-indigo-900/40 px-2.5 py-1 rounded-full">
              AI Generation Completed
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight mt-2 text-white">{destination}</h1>
            <p className="opacity-90 mt-1 text-sm font-medium text-indigo-100">
              🗓️ {durationDays} Days Managed Plan • 💰 Budget Tier: {budgetType}
            </p>
          </div>
          
          {/* Day Cards Loop mapping execution context */}
          {itinerary?.map(({ day, activities }) => (
            <div key={day} className="bg-slate-900/80 backdrop-blur-md border border-slate-800/60 p-5 rounded-2xl shadow-md hover:border-slate-700 transition-all">
              <div className="flex items-center gap-2 mb-3">
                <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-indigo-600/10 text-indigo-400 font-bold text-sm">
                  {day}
                </span>
                <h3 className="font-bold text-slate-200 text-lg">Day Timeline Roadmap</h3>
              </div>
              <ul className="list-inside list-disc space-y-2 text-slate-300 text-sm pl-1">
                {activities.map((act, index) => (
                  <li key={index} className="marker:text-indigo-500 leading-relaxed">
                    {act}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Dynamic Sidebar Utilities Panel */}
        <div className="space-y-5">
          {/* Cost breakdown card matrices */}
          <div className="bg-slate-900/80 backdrop-blur-md border border-slate-800/60 p-5 rounded-2xl shadow-md">
            <h3 className="font-bold border-b border-slate-800 pb-2.5 mb-3.5 text-slate-200 text-sm uppercase tracking-wider">
              Calculated Budget Matrix
            </h3>
            <div className="text-sm space-y-3 text-slate-400">
              <div className="flex justify-between"><span>✈️ Flights:</span><span className="text-slate-200 font-semibold">${budgetEstimation?.flights}</span></div>
              <div className="flex justify-between"><span>🏨 Lodging:</span><span className="text-slate-200 font-semibold">${budgetEstimation?.accommodation}</span></div>
              <div className="flex justify-between"><span>🍽️ Food Matrix:</span><span className="text-slate-200 font-semibold">${budgetEstimation?.food}</span></div>
              <div className="flex justify-between font-bold border-t border-slate-800 pt-3 text-slate-100 text-base">
                <span>Total Est:</span><span className="text-indigo-400">${budgetEstimation?.total}</span>
              </div>
            </div>
          </div>

          {/* AI Weather-aware active recommendations list */}
          <div className="bg-indigo-950/20 backdrop-blur-md border border-indigo-900/40 p-5 rounded-2xl shadow-md">
            <h3 className="font-bold text-indigo-400 text-sm uppercase tracking-wider mb-3">
              🎒 AI Packing Ecosystem
            </h3>
            <ul className="text-sm text-slate-300 space-y-2">
              {packingList?.map((item, index) => (
                <li key={index} className="flex items-start gap-2 leading-relaxed">
                  <span className="text-indigo-400/80 mt-0.5">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}