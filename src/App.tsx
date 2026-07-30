import { Hero } from '@/components/Hero';
import { Destinations } from '@/components/Destinations';
import { Features } from '@/components/Features';
import { InteractivePlanner } from '@/components/InteractivePlanner';
import { Pricing } from '@/components/Pricing';
import { FAQ } from '@/components/FAQ';
import { Footer } from '@/components/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-white text-wandor-text antialiased selection:bg-wandor-prompt selection:text-white">
      <Hero />
      <Destinations />
      <Features />
      <InteractivePlanner />
      <Pricing />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;
