import Navigation from '../../components/reusable/Headers/Navigation';
import Hero from '../../components/Home/Hero';
import CryptoTicker from '../../components/Home/Ticker';
import Features from '../../components/Home/Features';
import MarketData from '../../components/Home/MarketData';
import Stats from '../../components/Home/Stats';
import Footer from '../../components/reusable/Footer/Footer';
import { useData } from '../../hooks/useData';
import Testimonials from '../../components/testimonials/testimonials';

function Home() {
  const { data, loading} = useData();
 
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-400 mb-2">Error Loading Data</h1>
          <p className="text-gray-400">Please try refreshing the page.</p>
        </div>
      </div>
    );
  }


  return (
    <>
      {/* Main Home Gradient Section */}
      <section className="relative min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 flex flex-col items-center justify-center px-2 sm:px-3 lg:px-4 overflow-hidden">
        <Navigation />
        <Hero />
        <CryptoTicker data={data} />
        <Stats data={data} />
        <Features data={data} />
        <MarketData data={data} />

        <Testimonials />
      </section>

      {/* Footer outside the section */}
      <Footer />
    </>
  );
}

export default Home;
