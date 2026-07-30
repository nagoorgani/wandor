import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState<string>('');
  const [subscribed, setSubscribed] = useState<boolean>(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-[#050505] text-white pt-20 pb-12 px-6 border-t border-white/10">
      <div className="max-w-[1240px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <span className="font-display text-4xl text-white select-none block">
              wandor
            </span>
            <p className="text-white/60 text-sm max-w-[360px] leading-relaxed">
              Where will you go next? Wandor turns your travel dreams, mood boards, and aesthetic preferences into custom crowd-free itineraries.
            </p>
          </div>

          {/* Nav Column 1 */}
          <div className="md:col-span-2 space-y-3 text-sm">
            <div className="font-semibold text-xs uppercase tracking-wider text-white/40 mb-2">Explore</div>
            <ul className="space-y-2 text-white/70">
              <li><a href="#discover" className="hover:text-amber-400 transition-colors">Destinations</a></li>
              <li><a href="#features" className="hover:text-amber-400 transition-colors">AI Features</a></li>
              <li><a href="#planner" className="hover:text-amber-400 transition-colors">Try Demo</a></li>
              <li><a href="#pricing" className="hover:text-amber-400 transition-colors">Pricing</a></li>
            </ul>
          </div>

          {/* Nav Column 2 */}
          <div className="md:col-span-2 space-y-3 text-sm">
            <div className="font-semibold text-xs uppercase tracking-wider text-white/40 mb-2">Legal & Support</div>
            <ul className="space-y-2 text-white/70">
              <li><a href="#faqs" className="hover:text-amber-400 transition-colors">FAQs</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Support Center</a></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="md:col-span-3 space-y-4">
            <div className="font-semibold text-xs uppercase tracking-wider text-white/40">Weekly Travel Digest</div>
            <p className="text-xs text-white/60 leading-relaxed">
              Get secret crowd-free routes and newly discovered hidden gems delivered every Friday.
            </p>
            {subscribed ? (
              <div className="p-3 bg-emerald-500/20 border border-emerald-500/40 rounded-xl text-emerald-300 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> You're subscribed to the digest!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white/10 border border-white/15 rounded-xl px-3.5 py-2 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-white w-full"
                />
                <button
                  type="submit"
                  className="bg-white text-black px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-amber-400 transition-colors cursor-pointer flex items-center gap-1 flex-shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-white/40 gap-4">
          <div>© {new Date().getFullYear()} Wandor AI Inc. All rights reserved.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Twitter / X</a>
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">TikTok</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
