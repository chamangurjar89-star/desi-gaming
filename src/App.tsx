import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Search, Compass, Globe, Menu, X, Instagram, Twitter, Facebook, ArrowRight } from 'lucide-react';
import { DESTINATIONS, CATEGORIES } from './constants';
import DestinationCard from './components/DestinationCard';
import CategoryCard from './components/CategoryCard';
import AITravelPlanner from './components/AITravelPlanner';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-travel-dark rounded-xl flex items-center justify-center">
              <Compass className="text-travel-gold w-6 h-6" />
            </div>
            <span className={`text-2xl font-serif font-bold ${scrolled ? 'text-travel-dark' : 'text-white'}`}>
              Wanderlust
            </span>
          </div>

          <div className="hidden md:flex items-center gap-10">
            {['Destinations', 'Experiences', 'About', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className={`nav-link ${scrolled ? 'text-travel-dark' : 'text-white'}`}>
                {item}
              </a>
            ))}
            <button className="bg-travel-gold text-white px-6 py-2.5 rounded-full font-bold hover:bg-opacity-90 transition-all shadow-lg shadow-travel-gold/20">
              Book Now
            </button>
          </div>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-travel-dark">
            {isMenuOpen ? <X /> : <Menu className={scrolled ? 'text-travel-dark' : 'text-white'} />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div style={{ y: y1 }} className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero Background"
            className="w-full h-full object-cover brightness-50"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-travel-gold font-bold uppercase tracking-[0.3em] text-sm mb-4 block">
              Discover the Extraordinary
            </span>
            <h1 className="text-6xl md:text-8xl text-white mb-8 leading-tight">
              Your Journey <br /> <span className="italic font-normal">Starts Here</span>
            </h1>
            
            <div className="glass-card p-2 rounded-2xl md:rounded-full flex flex-col md:flex-row items-center gap-2 max-w-2xl mx-auto">
              <div className="flex-1 flex items-center gap-3 px-6 py-3 w-full">
                <Search className="text-gray-400 w-5 h-5" />
                <input 
                  type="text" 
                  placeholder="Where is your next adventure?" 
                  className="bg-transparent border-none outline-none w-full text-travel-dark placeholder:text-gray-400"
                />
              </div>
              <button className="w-full md:w-auto bg-travel-dark text-white px-10 py-4 rounded-xl md:rounded-full font-bold hover:bg-travel-gold transition-all">
                Search
              </button>
            </div>
          </motion.div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60">
          <span className="text-[10px] uppercase tracking-widest font-bold">Scroll to explore</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/60 to-transparent"></div>
        </div>
      </header>

      {/* Categories Section */}
      <section id="experiences" className="py-24 bg-travel-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-4">Travel Your Way</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Whether you're seeking adrenaline-pumping thrills or a serene escape, we have the perfect category for your next journey.
            </p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {CATEGORIES.map((cat, idx) => (
              <CategoryCard key={idx} {...cat} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section id="destinations" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <span className="text-travel-gold font-bold uppercase tracking-widest text-xs mb-2 block">Top Picks</span>
              <h2 className="text-4xl md:text-5xl">Featured Destinations</h2>
            </div>
            <div className="flex gap-4">
              <button className="px-6 py-2 rounded-full border border-gray-200 font-medium hover:border-travel-dark transition-all">
                View All
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {DESTINATIONS.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=2000" 
            alt="CTA Background"
            className="w-full h-full object-cover brightness-[0.3]"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
          <Globe className="w-16 h-16 text-travel-gold mx-auto mb-8 animate-spin-slow" />
          <h2 className="text-4xl md:text-6xl mb-8">Ready to start your next great adventure?</h2>
          <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto">
            Join 50,000+ travelers who trust Wanderlust for their global explorations. Get exclusive deals and expert tips.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto bg-travel-gold text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-opacity-90 transition-all">
              Join the Community
            </button>
            <button className="w-full sm:w-auto bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-travel-dark text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <Compass className="text-travel-gold w-8 h-8" />
                <span className="text-2xl font-serif font-bold">Wanderlust</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Making the world more accessible, one journey at a time. We specialize in curating unique travel experiences tailored to your desires.
              </p>
              <div className="flex gap-4">
                <Instagram className="w-5 h-5 text-gray-400 hover:text-travel-gold cursor-pointer" />
                <Twitter className="w-5 h-5 text-gray-400 hover:text-travel-gold cursor-pointer" />
                <Facebook className="w-5 h-5 text-gray-400 hover:text-travel-gold cursor-pointer" />
              </div>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4 text-gray-400">
                {['Destinations', 'Travel Guides', 'Booking Policy', 'Privacy Policy'].map(link => (
                  <li key={link} className="hover:text-travel-gold transition-colors cursor-pointer">{link}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Support</h4>
              <ul className="space-y-4 text-gray-400">
                {['Help Center', 'Contact Us', 'Safety Info', 'Terms of Service'].map(link => (
                  <li key={link} className="hover:text-travel-gold transition-colors cursor-pointer">{link}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Newsletter</h4>
              <p className="text-gray-400 mb-6">Get travel inspiration and offers directly in your inbox.</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Email address" 
                  className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 w-full outline-none focus:border-travel-gold"
                />
                <button className="bg-travel-gold p-2 rounded-lg hover:bg-opacity-90">
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
            <p>© 2026 Wanderlust Travel Co. All rights reserved.</p>
            <div className="flex gap-8">
              <span>English (US)</span>
              <span>USD ($)</span>
            </div>
          </div>
        </div>
      </footer>

      <AITravelPlanner />
    </div>
  );
}
