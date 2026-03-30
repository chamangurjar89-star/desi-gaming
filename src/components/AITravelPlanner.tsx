import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plane, MapPin, Calendar, Users, Sparkles, Loader2, X } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { generateItinerary } from '../services/geminiService';
import { ItineraryRequest } from '../types';

export default function AITravelPlanner() {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [formData, setFormData] = useState<ItineraryRequest>({
    destination: '',
    duration: 3,
    budget: 'Moderate',
    travelers: 2,
    interests: []
  });

  const interestsList = ['Nature', 'History', 'Food', 'Adventure', 'Relaxation', 'Shopping', 'Nightlife', 'Art'];

  const handleInterestToggle = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const itinerary = await generateItinerary(formData);
    setResult(itinerary);
    setLoading(false);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 bg-travel-dark text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform z-50 flex items-center gap-2 group"
      >
        <Sparkles className="w-6 h-6 text-travel-gold group-hover:animate-pulse" />
        <span className="font-medium pr-2">AI Planner</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-travel-light w-full max-w-4xl max-h-[90vh] rounded-3xl overflow-hidden shadow-2xl flex flex-col"
            >
              <div className="p-6 border-bottom flex justify-between items-center bg-travel-dark text-white">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-6 h-6 text-travel-gold" />
                  <h2 className="text-2xl font-serif">AI Trip Designer</h2>
                </div>
                <button onClick={() => setIsOpen(false)} className="hover:text-travel-gold transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8">
                {!result ? (
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold uppercase tracking-wider text-gray-500 flex items-center gap-2">
                          <MapPin className="w-4 h-4" /> Destination
                        </label>
                        <input
                          required
                          type="text"
                          placeholder="Where to?"
                          className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-travel-gold outline-none transition-all"
                          value={formData.destination}
                          onChange={e => setFormData({ ...formData, destination: e.target.value })}
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-semibold uppercase tracking-wider text-gray-500 flex items-center gap-2">
                          <Calendar className="w-4 h-4" /> Duration (Days)
                        </label>
                        <input
                          type="number"
                          min="1"
                          max="30"
                          className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-travel-gold outline-none transition-all"
                          value={formData.duration}
                          onChange={e => setFormData({ ...formData, duration: parseInt(e.target.value) })}
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-semibold uppercase tracking-wider text-gray-500 flex items-center gap-2">
                          <Users className="w-4 h-4" /> Travelers
                        </label>
                        <input
                          type="number"
                          min="1"
                          className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-travel-gold outline-none transition-all"
                          value={formData.travelers}
                          onChange={e => setFormData({ ...formData, travelers: parseInt(e.target.value) })}
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-semibold uppercase tracking-wider text-gray-500">Budget Level</label>
                        <select
                          className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-travel-gold outline-none transition-all appearance-none bg-white"
                          value={formData.budget}
                          onChange={e => setFormData({ ...formData, budget: e.target.value })}
                        >
                          <option>Budget</option>
                          <option>Moderate</option>
                          <option>Luxury</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <label className="text-sm font-semibold uppercase tracking-wider text-gray-500">Your Interests</label>
                      <div className="flex flex-wrap gap-2">
                        {interestsList.map(interest => (
                          <button
                            key={interest}
                            type="button"
                            onClick={() => handleInterestToggle(interest)}
                            className={`px-4 py-2 rounded-full border transition-all ${
                              formData.interests.includes(interest)
                                ? 'bg-travel-dark text-white border-travel-dark'
                                : 'bg-white text-gray-600 border-gray-200 hover:border-travel-gold'
                            }`}
                          >
                            {interest}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      disabled={loading}
                      type="submit"
                      className="w-full bg-travel-gold text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-opacity-90 transition-all flex items-center justify-center gap-2"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-6 h-6 animate-spin" />
                          Crafting your journey...
                        </>
                      ) : (
                        <>
                          <Plane className="w-6 h-6" />
                          Generate Itinerary
                        </>
                      )}
                    </button>
                  </form>
                ) : (
                  <div className="prose prose-lg max-w-none">
                    <ReactMarkdown>{result}</ReactMarkdown>
                    <button
                      onClick={() => setResult(null)}
                      className="mt-8 text-travel-gold font-bold hover:underline"
                    >
                      ← Plan another trip
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
