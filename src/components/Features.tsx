import React, { useState } from 'react';
import { Cpu, ShieldCheck, Zap, Layers, Sparkles, CheckCircle2 } from 'lucide-react';

export const Features: React.FC = () => {
  const [activeTab, setActiveTab] = useState<number>(0);

  const STEPS = [
    {
      icon: Cpu,
      title: '1. Instant Vibe Processing',
      subtitle: 'Multimodal AI analysis of photos & notes',
      description: 'Upload Pinterest boards, travel PDFs, or simply type your dream aesthetic. Wandor extracts hidden cafes, scenic vantage points, and mood parameters instantly.',
      badge: 'Multimodal Engine',
      stats: 'Analyzes 10,000+ travel signals per second',
      widget: (
        <div className="space-y-3 font-sans">
          <div className="flex items-center gap-3 p-3 bg-white/80 rounded-xl border border-black/5 shadow-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-semibold text-wandor-text">Analyzing uploaded screenshot (Japan_autumn.pdf)...</span>
          </div>
          <div className="p-4 bg-white rounded-xl border border-black/10 shadow-sm space-y-2 text-left">
            <div className="text-xs font-bold uppercase text-wandor-prompt tracking-wider">Extracted Preferences</div>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="text-xs bg-[#f4ebe4] text-wandor-prompt px-2.5 py-1 rounded-full font-medium">📷 Foggy morning hikes</span>
              <span className="text-xs bg-[#f4ebe4] text-wandor-prompt px-2.5 py-1 rounded-full font-medium">☕ Hand-drip coffee</span>
              <span className="text-xs bg-[#f4ebe4] text-wandor-prompt px-2.5 py-1 rounded-full font-medium">🚫 No tourist buses</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      icon: ShieldCheck,
      title: '2. Smart Crowd Avoidance',
      subtitle: 'Real-time density heatmaps & route optimization',
      description: 'Never stand in line for 2 hours again. Wandor calculates foot traffic peaks and routes you to famous landmarks at quiet off-peak windows.',
      badge: 'Density Intelligence',
      stats: '78% average reduction in wait times',
      widget: (
        <div className="space-y-3 font-sans">
          <div className="p-4 bg-white rounded-xl border border-black/10 shadow-sm text-left">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-semibold text-wandor-text">Fushimi Inari Taisha</span>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">Optimal Window: 6:30 AM</span>
            </div>
            <div className="h-3 bg-gray-100 rounded-full overflow-hidden flex gap-0.5">
              <div className="w-[15%] bg-emerald-500 h-full" title="Low crowd (6am - 8am)" />
              <div className="w-[45%] bg-amber-500 h-full" title="Medium crowd (9am - 1pm)" />
              <div className="w-[40%] bg-rose-500 h-full" title="High crowd (2pm - 6pm)" />
            </div>
            <div className="flex justify-between text-[10px] text-wandor-muted mt-1.5 font-medium">
              <span>6 AM (Low)</span>
              <span>12 PM (Peak)</span>
              <span>6 PM (Moderate)</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      icon: Zap,
      title: '3. Live Adaptive Itinerary',
      subtitle: 'Instant weather & delay rerouting',
      description: 'Rain predicted for your mountain hike? Wandor silently shifts your schedule, swapping outdoor hikes for cozy covered artisan markets without missing a beat.',
      badge: 'Dynamic Rerouting',
      stats: 'Seamless 3-second auto-adjustments',
      widget: (
        <div className="space-y-3 font-sans text-left">
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 text-xs font-medium flex items-center gap-2">
            <span className="text-amber-600 font-bold">⚠️ Rain Alert (2 PM):</span> Mountain hike shifted to Day 4.
          </div>
          <div className="p-3.5 bg-white rounded-xl border border-black/10 shadow-sm flex items-center justify-between text-xs font-semibold text-wandor-text">
            <span>New Activity: Covered Nishiki Food Market</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
        </div>
      ),
    },
  ];

  return (
    <section id="features" className="relative py-28 px-6 bg-white overflow-hidden">
      <div className="max-w-[1240px] mx-auto">
        {/* Title */}
        <div className="text-center max-w-[720px] mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/5 text-wandor-dark text-xs font-semibold uppercase tracking-wider mb-4">
            <Layers className="w-3.5 h-3.5" /> Built Different
          </div>
          <h2 className="font-sans text-4xl md:text-5xl font-medium text-wandor-text tracking-tight mb-6">
            Travel Planning, Re-engineered with Intelligence
          </h2>
          <p className="font-sans text-wandor-muted text-lg leading-relaxed">
            Forget generic travel blogs and rigid packages. Wandor builds a living, breathing schedule tailored down to your micro-preferences.
          </p>
        </div>

        {/* Interactive Feature Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column Tabs */}
          <div className="lg:col-span-6 space-y-4">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isActive = activeTab === idx;
              return (
                <div
                  key={idx}
                  onClick={() => setActiveTab(idx)}
                  className={`p-6 rounded-3xl border transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#fbf7f4] border-[#e7d2c3] shadow-md scale-[1.01]'
                      : 'bg-white border-black/5 hover:border-black/15 hover:bg-gray-50/50'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-2xl ${isActive ? 'bg-wandor-prompt text-white' : 'bg-black/5 text-wandor-text'}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-wandor-prompt mb-1 block">
                        {step.badge}
                      </span>
                      <h3 className="font-sans text-xl font-bold text-wandor-text mb-1">
                        {step.title}
                      </h3>
                      <p className="font-sans text-wandor-muted text-sm leading-relaxed">
                        {step.subtitle}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column Dynamic Interactive Widget Preview */}
          <div className="lg:col-span-6">
            <div className="bg-[#111111] text-white p-8 md:p-10 rounded-[36px] shadow-2xl border border-white/10 relative overflow-hidden">
              {/* Glow accent */}
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-wandor-prompt/30 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 space-y-6">
                <div className="flex justify-between items-center pb-4 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-amber-400" />
                    <span className="font-sans font-semibold text-sm tracking-wide">
                      {STEPS[activeTab].badge}
                    </span>
                  </div>
                  <span className="text-xs text-white/50 font-mono">
                    LIVE SIMULATION
                  </span>
                </div>

                <h4 className="font-sans text-2xl font-bold text-white">
                  {STEPS[activeTab].title}
                </h4>

                <p className="text-white/70 text-sm leading-relaxed">
                  {STEPS[activeTab].description}
                </p>

                {/* Simulated Widget Content */}
                <div className="pt-2">
                  {STEPS[activeTab].widget}
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/50">
                  <span>{STEPS[activeTab].stats}</span>
                  <span className="text-amber-400 font-medium">99.4% User Satisfaction</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
