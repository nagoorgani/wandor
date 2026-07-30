import React, { useState } from 'react';
import { Star, MapPin, Sparkles, X, Clock, Compass } from 'lucide-react';

interface Destination {
  id: string;
  name: string;
  country: string;
  category: 'Trending' | 'Hidden Gems' | 'Culinary' | 'Scenic';
  image: string;
  rating: number;
  days: number;
  vibe: string;
  description: string;
  highlights: string[];
}

const DESTINATIONS: Destination[] = [
  {
    id: '1',
    name: 'Kyoto & Uji',
    country: 'Japan',
    category: 'Hidden Gems',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    days: 7,
    vibe: 'Peaceful & Culinary',
    description: 'Explore quiet bamboo groves at dawn, hidden matcha tea houses, and ancient forest trails away from crowded tourist routes.',
    highlights: ['Arashiyama early bird trail', 'Private tea ceremony in Uji', 'Philosophy Path cafes', 'Fushimi Inari back-trail'],
  },
  {
    id: '2',
    name: 'Amalfi Coast & Ravello',
    country: 'Italy',
    category: 'Trending',
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80',
    rating: 4.95,
    days: 6,
    vibe: 'Scenic & Luxury',
    description: 'Perched cliffside villas, lemon orchard walks, secret cove beaches accessible only by wooden speedboats.',
    highlights: ['Path of the Gods hike', 'Private boat to Capri coves', 'Cliffside dining in Ravello', 'Organic limoncello tasting'],
  },
  {
    id: '3',
    name: 'Lauterbrunnen Valley',
    country: 'Switzerland',
    category: 'Scenic',
    image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80',
    rating: 4.98,
    days: 5,
    vibe: 'Alpine & Hike',
    description: '72 roaring waterfalls nestled between dramatic alpine cliffs, car-free mountain villages, and crisp glacier air.',
    highlights: ['Mürren car-free village walk', 'Trümmelbach subterranean falls', 'Panorama trail to Kleine Scheidegg', 'Sunset alpine fondue'],
  },
  {
    id: '4',
    name: 'Oia & Akrotiri',
    country: 'Greece',
    category: 'Trending',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80',
    rating: 4.88,
    days: 4,
    vibe: 'Romantic & Sunset',
    description: 'Whitewashed subterranean suites, volcanic wine tasting, and secluded red sand beach coves.',
    highlights: ['Imerovigli caldera walk', 'Venetsanos winery tasting', 'Private catamaran sunset cruise', 'Red Beach hidden trail'],
  },
  {
    id: '5',
    name: 'Oaxaca De Juárez',
    country: 'Mexico',
    category: 'Culinary',
    image: 'https://images.unsplash.com/photo-1512813195386-6cf811ad3542?auto=format&fit=crop&w=800&q=80',
    rating: 4.92,
    days: 5,
    vibe: 'Artisan & Gastronomy',
    description: 'World-renowned mole tastings, artisanal mezcal distilleries, colonial courtyards, and vibrant indigenous markets.',
    highlights: ['Ancestral mezcal distillery tour', 'Mercado 20 de Noviembre food crawl', 'Hierve el Agua petrified falls', 'Textile artisan workshops'],
  },
  {
    id: '6',
    name: 'Torres Del Paine',
    country: 'Chile',
    category: 'Hidden Gems',
    image: 'https://images.unsplash.com/photo-1527004013197-933c4bb611b3?auto=format&fit=crop&w=800&q=80',
    rating: 4.96,
    days: 8,
    vibe: 'Wilderness & Glacier',
    description: 'Jagged granite towers, turquoise glacial lagoons, guanaco herds, and remote eco-domes under the southern stars.',
    highlights: ['Mirador Base Las Torres hike', 'French Valley panoramic trail', 'Grey Glacier ice kayak', 'Luxury eco-dome stay'],
  },
];

const CATEGORIES = ['All', 'Trending', 'Hidden Gems', 'Culinary', 'Scenic'] as const;

export const Destinations: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModal, setActiveModal] = useState<Destination | null>(null);

  const filteredDestinations = selectedCategory === 'All'
    ? DESTINATIONS
    : DESTINATIONS.filter((d) => d.category === selectedCategory);

  return (
    <section id="discover" className="relative py-28 px-6 bg-[#fafafa]">
      <div className="max-w-[1240px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f3eae4] border border-[#e2d0c5] text-wandor-prompt text-xs font-semibold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" /> Curated Routes
            </div>
            <h2 className="font-sans text-4xl md:text-5xl font-medium text-wandor-text tracking-tight">
              Curated by AI. Crafted for You.
            </h2>
          </div>
          <p className="font-sans text-wandor-muted text-lg max-w-[420px] mt-4 md:mt-0">
            Handpicked destinations optimized for crowd-avoidance, authentic food spots, and breathtaking scenery.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-3 mb-12">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2.5 rounded-full font-sans text-sm font-medium transition-all duration-200 cursor-pointer ${
                selectedCategory === category
                  ? 'bg-wandor-dark text-white shadow-md'
                  : 'bg-white text-wandor-muted border border-black/10 hover:border-black/30 hover:text-wandor-text'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDestinations.map((dest) => (
            <div
              key={dest.id}
              onClick={() => setActiveModal(dest)}
              className="group bg-white rounded-3xl overflow-hidden border border-black/5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-medium uppercase tracking-wider border border-white/20">
                  {dest.category}
                </div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-wandor-text text-xs font-semibold flex items-center gap-1 shadow-sm">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  {dest.rating}
                </div>
              </div>

              {/* Card Details */}
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-wandor-prompt uppercase tracking-wider mb-2">
                    <MapPin className="w-3.5 h-3.5" />
                    {dest.country} • {dest.days} Days
                  </div>
                  <h3 className="font-sans text-2xl font-semibold text-wandor-text mb-2 group-hover:text-wandor-prompt transition-colors">
                    {dest.name}
                  </h3>
                  <p className="font-sans text-wandor-muted text-sm line-clamp-2 leading-relaxed mb-4">
                    {dest.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-black/5 flex items-center justify-between">
                  <span className="text-xs font-medium text-black/60 bg-black/5 px-3 py-1 rounded-full">
                    {dest.vibe}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-wandor-text group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    Explore <Compass className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Itinerary Preview Modal */}
      {activeModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8 relative shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-6 right-6 w-9 h-9 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5 text-wandor-text" />
            </button>

            <div className="flex items-center gap-2 text-wandor-prompt text-xs font-semibold uppercase tracking-wider mb-2">
              <MapPin className="w-4 h-4" /> {activeModal.country}
            </div>
            <h2 className="font-sans text-3xl font-bold text-wandor-text mb-4">
              {activeModal.name} ({activeModal.days}-Day Itinerary)
            </h2>
            <p className="text-wandor-muted leading-relaxed mb-6">
              {activeModal.description}
            </p>

            <div className="bg-[#fcf9f7] border border-[#eadacf] rounded-2xl p-5 mb-6">
              <h4 className="font-semibold text-wandor-prompt mb-3 text-sm uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="w-4 h-4" /> Highlights & Smart Crowd Avoidance
              </h4>
              <ul className="space-y-2.5">
                {activeModal.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm text-wandor-text">
                    <span className="w-6 h-6 rounded-full bg-wandor-prompt/10 text-wandor-prompt flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {idx + 1}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-black/10">
              <div className="flex items-center gap-2 text-xs font-medium text-wandor-muted">
                <Clock className="w-4 h-4" /> Optimized for autumn crowds
              </div>
              <button
                onClick={() => {
                  setActiveModal(null);
                  const el = document.getElementById('planner');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-wandor-dark text-white px-6 py-3 rounded-full text-sm font-semibold uppercase tracking-wider hover:bg-[#333] transition-all cursor-pointer"
              >
                Customize Route
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
