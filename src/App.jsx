import { useMemo, useState } from 'react';
import Destinations from './components/Destinations';
import ExperienceSection from './components/ExperienceSection';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import Interactive3DDeck from './components/Interactive3DDeck';
import ItineraryModal from './components/ItineraryModal';
import Navbar from './components/Navbar';
import Newsletter from './components/Newsletter';
import Packages from './components/Packages';
import SeasonalGuide from './components/SeasonalGuide';
import Testimonials from './components/Testimonials';
import { DESTINATIONS } from './data/travelData';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const filteredDestinations = useMemo(() => {
    return DESTINATIONS.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.country.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const handleHeroSearch = ({ query, category }) => {
    setSearchQuery(query);
    setActiveCategory(category);
  };

  const handleOpenDestination = (destination) => {
    setSelectedDestination(destination);
    setModalOpen(true);
  };

  const handleOpenPlanTrip = () => {
    setSelectedDestination(null);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f6f3ec] text-[#5a3e2b]">
      <Navbar onPlanTrip={handleOpenPlanTrip} />
      <main>
        <Hero onSearch={handleHeroSearch} />
        <Destinations
          destinations={filteredDestinations}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          onSelectDestination={handleOpenDestination}
        />
        <Interactive3DDeck onSelectDestination={handleOpenDestination} />
        <SeasonalGuide onSelectDestination={handleOpenDestination} />
        <HowItWorks />
        <ExperienceSection onPlanTrip={handleOpenPlanTrip} />
        <Packages onPlanTrip={handleOpenPlanTrip} />
        <Testimonials />
        <FaqSection onPlanTrip={handleOpenPlanTrip} />
        <Newsletter />
      </main>
      <Footer />

      <ItineraryModal
        destination={selectedDestination}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
