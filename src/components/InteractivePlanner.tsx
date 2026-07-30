import React, { useState } from 'react';
import { Sparkles, Calendar, Coffee, Mountain, Utensils, Shield, Compass, ArrowRight, Check } from 'lucide-react';

const VIBES = [
  { id: 'food', label: 'Culinary & Cafes', icon: Utensils },
  { id: 'hikes', label: 'Scenic Hikes', icon: Mountain },
  { id: 'coffee', label: 'Hidden Cafes', icon: Coffee },
  { id: 'nocrowds', label: 'Avoid Crowds', icon: Shield },
  { id: 'culture', label: 'Art & Heritage', icon: Compass },
];

export const InteractivePlanner: React.FC = () => {
  const [destination, setDestination] = useState<string>('Kyoto, Japan');
  const [days, setDays] = useState<number>(5);
  const [selectedVibes, setSelectedVibes] = useState<string[]>(['food', 'coffee', 'nocrowds']);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generatedItinerary, setGeneratedItinerary] = useState<any[] | null>(null);

  const toggleVibe = (id: string) => {
    setSelectedVibes((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    setGeneratedItinerary(null);

    setTimeout(() => {
      setIsGenerating(false);
      setGeneratedItinerary([
        {
          day: 1,
          title: 'Arrival & Quiet Evening in Gion',
          time: '5:30 PM - 8:30 PM',
          items: [
            'Check-in at traditional Machiya townhouse',
            'Hidden alley walk along Shirakawa Canal',
            'Hand-drip coffee & matcha sweets at Kissa So-so (Off-peak)',
          ],
        },
        {
          day: 2,
          title: 'Early Bamboo Trails & Riverside Cafe',
          time: '6:30 AM - 1:00 PM',
          items: [
            'Early-bird Arashiyama Bamboo Grove hike (Zero tourist buses)',
            'Riverside breakfast at % Arabica Arashiyama',
            'Private Tenryu-ji garden stroll',
          ],
        },
        {
          day: 3,
          title: 'Mountain Tea Plantations in Uji',
          time: '9:00 AM - 3:00 PM',
          items: [
            'Express train to Uji tea region',
            'Ancestral matcha grinding workshop',
            'Lunch at organic soba house by Uji River',
          ],
        },
      ]);
    }, 1500);
  };

  return (
    <section id="planner" className="relative py-28 px-6 bg-[#0a0a0a] text-white overflow-hidden">
      {/* Glow background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-wandor-prompt/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-[1100px] mx-auto">
        <div className="text-center max-w-[700px] mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-4 backdrop-blur-sm border border-white/10">
            <Sparkles className="w-3.5 h-3.5" /> Interactive Demo
          </div>
          <h2 className="font-sans text-4xl md:text-5xl font-medium tracking-tight mb-4">
            Try the Wandor AI Planner Live
          </h2>
          <p className="font-sans text-white/60 text-lg">
            Customize your parameters below and watch Wandor generate your custom itinerary in real time.
          </p>
        </div>

        {/* Builder Box */}
        <div className="bg-white/5 backdrop-blur-2xl border border-white/15 rounded-[36px] p-8 md:p-12 shadow-2xl mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
            {/* Destination Input */}
            <div className="lg:col-span-6 space-y-2 text-left">
              <label className="text-xs font-bold uppercase tracking-wider text-white/70">
                Where are you heading?
              </label>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="e.g. Kyoto, Amalfi Coast, Swiss Alps"
                className="w-full bg-white/10 border border-white/20 rounded-2xl px-5 py-4 text-white text-base focus:outline-none focus:border-white focus:bg-white/15 transition-all"
              />
            </div>

            {/* Duration Slider */}
            <div className="lg:col-span-6 space-y-2 text-left">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold uppercase tracking-wider text-white/70">
                  Trip Duration
                </label>
                <span className="text-sm font-semibold text-amber-300 flex items-center gap-1">
                  <Calendar className="w-4 h-4" /> {days} Days
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={14}
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-amber-400 mt-4"
              />
              <div className="flex justify-between text-[11px] text-white/40 pt-1">
                <span>1 Day</span>
                <span>7 Days</span>
                <span>14 Days</span>
              </div>
            </div>
          </div>

          {/* Vibe Selection */}
          <div className="space-y-3 mb-8 text-left">
            <label className="text-xs font-bold uppercase tracking-wider text-white/70 block">
              What do you love? (Select Vibes)
            </label>
            <div className="flex flex-wrap gap-3">
              {VIBES.map((vibe) => {
                const Icon = vibe.icon;
                const isSelected = selectedVibes.includes(vibe.id);
                return (
                  <button
                    key={vibe.id}
                    onClick={() => toggleVibe(vibe.id)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-medium border transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-white text-black border-white shadow-lg'
                        : 'bg-white/5 text-white/70 border-white/10 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {vibe.label}
                    {isSelected && <Check className="w-3 h-3 text-emerald-600" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Button */}
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full bg-gradient-to-r from-amber-500 via-wandor-prompt to-amber-600 text-white font-sans text-base font-semibold uppercase tracking-wider py-5 rounded-2xl shadow-xl hover:opacity-95 active:scale-[0.99] transition-all flex items-center justify-center gap-3 cursor-pointer disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <Sparkles className="w-5 h-5 animate-spin" />
                Synthesizing AI Itinerary for {destination}...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Generate Sample Itinerary
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </div>

        {/* Results Container */}
        {generatedItinerary && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-400">
            <h3 className="font-sans text-2xl font-bold text-left mb-6 text-amber-300">
              ✨ Personalized Itinerary Preview for {destination} ({days} Days)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              {generatedItinerary.map((d) => (
                <div
                  key={d.day}
                  className="bg-white/10 border border-white/15 rounded-3xl p-6 backdrop-blur-lg flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded-full">
                        Day {d.day}
                      </span>
                      <span className="text-xs text-white/50">{d.time}</span>
                    </div>
                    <h4 className="font-sans text-lg font-bold text-white mb-4">
                      {d.title}
                    </h4>
                    <ul className="space-y-2.5">
                      {d.items.map((item: string, i: number) => (
                        <li key={i} className="text-xs text-white/80 flex items-start gap-2 leading-relaxed">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
