import React, { useState } from 'react';
import { Check, Sparkles, Zap } from 'lucide-react';

export const Pricing: React.FC = () => {
  const [isAnnual, setIsAnnual] = useState<boolean>(true);

  const PLANS = [
    {
      name: 'Explorer',
      priceMonthly: '$0',
      priceAnnual: '$0',
      description: 'Ideal for trying out AI travel route generation for single weekend trips.',
      features: [
        '1 Active AI itinerary',
        'Basic crowd avoidance window',
        'Standard weather updates',
        'Web access only',
      ],
      popular: false,
      buttonText: 'Get Started Free',
    },
    {
      name: 'Wanderer Pro',
      priceMonthly: '$14',
      priceAnnual: '$11',
      description: 'Perfect for frequent travelers who want smart rerouting and offline sync.',
      features: [
        'Unlimited AI itineraries',
        'Real-time crowd density heatmaps',
        'Multimodal photo & PDF vibe extractor',
        'Offline map & itinerary sync',
        'Auto weather & rain rerouting',
      ],
      popular: true,
      buttonText: 'Start 7-Day Free Trial',
    },
    {
      name: 'GlobeTrotter VIP',
      priceMonthly: '$29',
      priceAnnual: '$23',
      description: 'Designed for luxury & complex multi-destination group expeditions.',
      features: [
        'Everything in Wanderer Pro',
        'Priority high-speed AI processing',
        '1-on-1 human concierge verification',
        'Exclusive boutique hotel discounts',
        'Shared group trip editing',
      ],
      popular: false,
      buttonText: 'Join GlobeTrotter VIP',
    },
  ];

  return (
    <section id="pricing" className="relative py-28 px-6 bg-[#fafafa]">
      <div className="max-w-[1240px] mx-auto">
        {/* Title */}
        <div className="text-center max-w-[700px] mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/5 text-wandor-dark text-xs font-semibold uppercase tracking-wider mb-4">
            <Zap className="w-3.5 h-3.5" /> Simple Transparent Pricing
          </div>
          <h2 className="font-sans text-4xl md:text-5xl font-medium text-wandor-text tracking-tight mb-6">
            Invest in Journeys You'll Remember
          </h2>
          <p className="font-sans text-wandor-muted text-lg leading-relaxed mb-8">
            Choose the plan that fits your travel style. Cancel or adjust anytime.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center bg-black/5 p-1.5 rounded-full border border-black/10">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                !isAnnual ? 'bg-white text-wandor-text shadow-sm' : 'text-wandor-muted hover:text-wandor-text'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                isAnnual ? 'bg-wandor-dark text-white shadow-sm' : 'text-wandor-muted hover:text-wandor-text'
              }`}
            >
              Annual Billing
              <span className="bg-amber-400 text-black text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PLANS.map((plan, idx) => (
            <div
              key={idx}
              className={`rounded-[36px] p-8 md:p-10 flex flex-col justify-between transition-all duration-300 relative ${
                plan.popular
                  ? 'bg-wandor-dark text-white shadow-2xl scale-[1.03] border-2 border-wandor-prompt'
                  : 'bg-white text-wandor-text border border-black/10 shadow-sm hover:shadow-lg'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-wandor-prompt text-white text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full flex items-center gap-1 shadow-md">
                  <Sparkles className="w-3.5 h-3.5" /> Most Popular
                </div>
              )}

              <div>
                <h3 className="font-sans text-2xl font-bold mb-2">{plan.name}</h3>
                <p className={`text-xs leading-relaxed mb-6 ${plan.popular ? 'text-white/70' : 'text-wandor-muted'}`}>
                  {plan.description}
                </p>

                <div className="flex items-baseline gap-1 mb-8">
                  <span className="font-sans text-5xl font-extrabold tracking-tight">
                    {isAnnual ? plan.priceAnnual : plan.priceMonthly}
                  </span>
                  <span className={`text-xs ${plan.popular ? 'text-white/60' : 'text-wandor-muted'}`}>
                    / month {isAnnual && '(billed annually)'}
                  </span>
                </div>

                <div className="space-y-3.5 mb-8">
                  {plan.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-3 text-xs font-medium">
                      <div
                        className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                          plan.popular ? 'bg-wandor-prompt text-white' : 'bg-black/5 text-wandor-text'
                        }`}
                      >
                        <Check className="w-3 h-3" />
                      </div>
                      <span className={plan.popular ? 'text-white/90' : 'text-wandor-text'}>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                className={`w-full py-4 rounded-full font-sans text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  plan.popular
                    ? 'bg-amber-400 text-black hover:bg-amber-300 shadow-md'
                    : 'bg-wandor-dark text-white hover:bg-[#333]'
                }`}
              >
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
