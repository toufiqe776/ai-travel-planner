import { useState } from 'react';
import { useNavigate } from 'react-router';

export default function NewTrip() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    destination: '',
    durationDays: 3,
    budgetType: 'Medium',
    interests: []
  });

  const availableInterests = [
    { id: 'Food', label: '🍲 Food & Culinary' },
    { id: 'Culture', label: '🏛️ Culture & History' },
    { id: 'Adventure', label: '🧗‍♂️ Adventure & Sports' },
    { id: 'Shopping', label: '🛍️ Shopping & Markets' }
  ];

  const handleInterestClick = (interestId) => {
    setForm(prev => ({
      ...prev,
      interests: prev.interests.includes(interestId)
        ? prev.interests.filter(i => i !== interestId)
        : [...prev.interests, interestId]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(false);
    setLoading(true);

    try {
      console.log("✈️ Sending payload package to backend:", form);

      // Explicitly headers setup without validation tokens for bypass phase
      const res = await fetch('http://localhost:5000/api/trips', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form) // Check if the object matches model expectations
      });
      
      const data = await res.json();
      console.log("📬 Server engine return data:", data);

      if (res.ok && data._id) {
        navigate(`/trip/${data._id}`);
      } else {
        alert(`Server Error (400): ${data.error || data.details || 'Bad Request Payload'}`);
      }
    } catch (err) {
      console.error("❌ Critical Fetch Network Error:", err);
      alert("Network disruption or backend port 5000 is inactive!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 antialiased selection:bg-indigo-500 selection:text-white relative overflow-hidden">
      {/* Glow Ambient Layer */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="w-full max-w-xl bg-slate-900/60 backdrop-blur-xl border border-slate-800/80 p-8 rounded-2xl shadow-2xl relative z-10">
        
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-indigo-400 bg-clip-text text-transparent">
            Plan Your Next Trip with AI
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            Let our smart agent engineer the perfect personalized itinerary for you.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Where to?
            </label>
            <input 
              type="text" 
              className="w-full bg-slate-950/80 border border-slate-800 text-slate-100 placeholder-slate-600 px-4 py-3 rounded-xl focus:outline-none focus:border-indigo-500 transition-all text-sm" 
              placeholder="e.g. Paris, Tokyo, Dubai" 
              required
              value={form.destination}
              onChange={e => setForm({...form, destination: e.target.value})} 
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Duration (Days)
              </label>
              <input 
                type="number" 
                min="1" 
                max="30"
                className="w-full bg-slate-950/80 border border-slate-800 text-slate-100 px-4 py-3 rounded-xl focus:outline-none focus:border-indigo-500 transition-all text-sm" 
                value={form.durationDays}
                onChange={e => setForm({...form, durationDays: parseInt(e.target.value) || 1})} 
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Budget Tier
              </label>
              <select 
                className="w-full bg-slate-950/80 border border-slate-800 text-slate-100 px-4 py-3 rounded-xl focus:outline-none focus:border-indigo-500 transition-all text-sm appearance-none cursor-pointer" 
                value={form.budgetType}
                onChange={e => setForm({...form, budgetType: e.target.value})}
              >
                <option value="Low">Low (Budget Friendly)</option>
                <option value="Medium">Medium (Balanced)</option>
                <option value="High">High (Luxury Experience)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-3">
              Select Your Interests
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              {availableInterests.map(item => {
                const isSelected = form.interests.includes(item.id);
                return (
                  <button 
                    key={item.id} 
                    type="button" 
                    onClick={() => handleInterestClick(item.id)}
                    className={`p-3 rounded-xl text-xs font-medium border text-left transition-all flex items-center justify-between ${
                      isSelected 
                        ? 'bg-indigo-600/10 border-indigo-500 text-indigo-400 font-semibold shadow-lg shadow-indigo-500/5' 
                        : 'bg-slate-950/40 border-slate-800/80 text-slate-400 hover:border-slate-700 hover:text-slate-300'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isSelected && <span className="text-indigo-400 text-xs">✓</span>}
                  </button>
                );
              })}
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading} 
            className="w-full mt-2 py-3.5 px-4 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold text-sm rounded-xl shadow-lg shadow-indigo-600/20 active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span>Consulting AI Travel Agent...</span>
              </>
            ) : (
              <span>✨ Generate Magic Itinerary</span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}