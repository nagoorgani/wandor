import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQS = [
  {
    q: 'How does Wandor avoid crowds at popular tourist spots?',
    a: 'Wandor integrates live foot-traffic sensors, historical ticketing data, and seasonal tourist flow heatmaps. It automatically schedules high-traffic landmarks during off-peak morning or dusk windows.',
  },
  {
    q: 'Can I upload Pinterest screenshots, mood boards, or PDFs?',
    a: 'Yes! Wandor uses multimodal AI vision model analysis to parse location names, cafe aesthetic notes, and activity lists directly from images or documents and integrates them into your itinerary.',
  },
  {
    q: 'What happens if it rains or my flight is delayed?',
    a: 'Wandor’s dynamic routing engine detects weather shifts or flight status changes and silently reorganizes your schedule, swapping outdoor hikes for indoor artisan markets or museum tours.',
  },
  {
    q: 'Can I export my itinerary to Google Maps or Apple Wallet?',
    a: 'Absolutely. Every generated itinerary can be exported with 1-click to Google Maps, Apple Maps, offline PDF, or added directly to your calendar.',
  },
  {
    q: 'Can I plan trips with friends or family members?',
    a: 'Yes. With the Wanderer Pro or VIP plan, you can generate a shared trip link where friends can vote on activities, add custom stops, and sync schedules in real time.',
  },
];

export const FAQ: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faqs" className="relative py-28 px-6 bg-white border-t border-black/5">
      <div className="max-w-[900px] mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/5 text-wandor-dark text-xs font-semibold uppercase tracking-wider mb-4">
            <HelpCircle className="w-3.5 h-3.5" /> Answers & Details
          </div>
          <h2 className="font-sans text-4xl md:text-5xl font-medium text-wandor-text tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <p className="font-sans text-wandor-muted text-lg">
            Everything you need to know about Wandor's AI trip planner.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="bg-[#fafafa] border border-black/5 rounded-2xl overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full p-6 text-left flex justify-between items-center gap-4 cursor-pointer hover:bg-black/5 transition-colors"
                >
                  <span className="font-sans text-lg font-semibold text-wandor-text">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-wandor-muted transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-wandor-prompt' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 pt-2 text-wandor-muted text-base leading-relaxed border-t border-black/5 animate-in fade-in duration-200">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
