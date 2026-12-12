import {MotionConfig} from 'motion/react';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {Navbar} from './components/Navbar';
import {ServiceCatalog} from './components/ServiceCatalog';

export function App() {
  const scrollToCatalog = () => {
    const el = document.getElementById('catalogo');
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#07090D] text-white">
        <Navbar />

        <main>
          <HeroSection onExploreCatalog={scrollToCatalog} />
          <ServiceCatalog />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
