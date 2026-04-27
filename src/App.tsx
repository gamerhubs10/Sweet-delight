/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, Instagram, Facebook, Mail, MapPin, ChevronRight, Menu, X, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import OptimizedImage from './components/OptimizedImage';
import { CAKES, CATEGORIES } from './constants/cakes';

const WHATSAPP_LINK = "https://wa.me/923313848408?text=Hi%20I%20want%20to%20order%20a%20cake";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <nav className="fixed top-0 w-full z-50 bg-brand-cream/95 backdrop-blur-md border-b border-brand-beige">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <Link to="/" className="flex flex-col group">
          <span className="text-2xl font-serif font-bold text-brand-brown leading-tight tracking-tight">Sweet Delights</span>
          <span className="text-[9px] uppercase tracking-[0.3em] text-brand-accent font-semibold group-hover:text-brand-brown transition-colors">Karachi Boutique Bakery</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          <Link to="/" className={`nav-link text-xs ${pathname === '/' ? 'text-brand-brown font-bold' : ''}`}>Gallery</Link>
          <Link to="/cakes" className={`nav-link text-xs ${pathname === '/cakes' ? 'text-brand-brown font-bold' : ''}`}>Catalogue</Link>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary py-2.5 px-7 text-xs">
            Send Inquiry
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button className="md:hidden text-brand-brown p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-brand-cream border-b border-brand-beige overflow-hidden md:hidden shadow-2xl"
          >
            <div className="p-8 flex flex-col gap-8">
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="nav-link text-lg">Home Gallery</Link>
              <Link to="/cakes" onClick={() => setIsMenuOpen(false)} className="nav-link text-lg">Full Catalogue</Link>
              <a href={WHATSAPP_LINK} className="btn-primary w-full py-4 text-sm">Order on WhatsApp</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="bg-brand-brown text-white py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 border-b border-white/5 pb-16 mb-12">
        <div className="md:col-span-2">
          <h3 className="text-3xl text-brand-cream mb-6 font-serif tracking-tight font-bold">Sweet Delights Karachi</h3>
          <p className="text-brand-cream/60 leading-relaxed mb-8 max-w-sm">
            Providing Karachi with authentic, home-baked cakes made from the heart. Every order is baked fresh to ensure the highest quality for your celebrations.
          </p>
          <div className="flex gap-5">
            <Instagram className="cursor-pointer hover:text-brand-pink transition-colors opacity-70 hover:opacity-100" size={20} />
            <Facebook className="cursor-pointer hover:text-brand-pink transition-colors opacity-70 hover:opacity-100" size={20} />
          </div>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-brand-cream/40 mb-8 font-sans">Navigation</h4>
          <ul className="space-y-4 text-brand-cream/70 text-sm">
            <li><Link to="/" className="hover:text-brand-cream transition-colors">Home Gallery</Link></li>
            <li><Link to="/cakes" className="hover:text-brand-cream transition-colors">Full Catalogue</Link></li>
            <li><a href={WHATSAPP_LINK} className="hover:text-brand-cream transition-colors">Order on WhatsApp</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-brand-cream/40 mb-8 font-sans">Contact Boutique</h4>
          <ul className="space-y-4 text-brand-cream/70 text-sm">
            <li className="flex items-center gap-3"><MapPin size={16} className="text-brand-accent" /> Serving Karachi, Pakistan</li>
            <li className="flex items-center gap-3"><Mail size={16} className="text-brand-accent" /> orders@sweetdelights.pk</li>
            <li className="flex items-center gap-3 font-semibold text-brand-cream"><MessageCircle size={16} className="text-brand-accent" /> +92 331 3848408</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-[10px] text-white/20 uppercase tracking-[0.3em] font-bold gap-4">
        <span>© 2024 Sweet Delights Karachi</span>
        <span>Authentic Homemade Excellence Only</span>
      </div>
    </footer>
  );
}

function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="pt-48 pb-32 px-6 bg-brand-cream relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-beige/20 -skew-x-12 pointer-events-none" />
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-3 border border-brand-accent/30 py-1.5 px-4 rounded-full mb-8">
               <span className="w-2 h-2 bg-brand-brown rounded-full animate-pulse" />
               <span className="text-brand-brown uppercase tracking-[0.2em] text-[10px] font-bold">Home-Based Karachi Bakery</span>
            </div>
            <h1 className="text-5xl md:text-8xl mb-8 leading-[1.1] tracking-tight font-bold">
              Fresh Homemade <br />Cakes in <span className="italic font-normal text-brand-accent">Karachi</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-12 max-w-lg leading-relaxed font-light">
              We specialize in creating premium handcrafted cakes for your most cherished moments. Experience traditional recipes made with fresh, quality ingredients.
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary py-5 px-12 text-lg shadow-2xl hover:shadow-brand-brown/20 group">
                Begin Your Order <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <Link to="/cakes" className="btn-outline py-5 px-12 text-lg">
                View Gallery
              </Link>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            className="relative"
          >
             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 pt-12">
                   <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-sm border-2 border-white">
                      <OptimizedImage src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=600" alt="Cake Detail" className="w-full h-full object-cover" />
                   </div>
                   <div className="aspect-square rounded-2xl overflow-hidden shadow-sm border-2 border-white">
                      <OptimizedImage src="https://images.unsplash.com/photo-1586788680434-30d324671b12?auto=format&fit=crop&q=80&w=600" alt="Cake Detail" className="w-full h-full object-cover" />
                   </div>
                </div>
                <div className="space-y-4">
                   <div className="aspect-square rounded-2xl overflow-hidden shadow-sm border-2 border-white">
                      <OptimizedImage src="https://images.unsplash.com/photo-1616030846238-c3a44837f7a1?auto=format&fit=crop&q=80&w=600" alt="Cake Detail" className="w-full h-full object-cover" />
                   </div>
                   <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-sm border-2 border-white">
                      <OptimizedImage src="https://images.unsplash.com/photo-1571506191039-bc78b3072456?auto=format&fit=crop&q=80&w=600" alt="Cake Detail" className="w-full h-full object-cover" />
                   </div>
                </div>
             </div>
             <div className="absolute -bottom-10 -right-10 w-44 h-44 bg-brand-pink rounded-full blur-3xl opacity-30 -z-10" />
          </motion.div>
        </div>
      </section>

      {/* Trust Quote / Local Announcement */}
      <section className="bg-brand-brown py-16 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="flex items-center gap-6">
             <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
                <MapPin size={24} className="text-brand-pink" />
             </div>
             <div>
                <p className="text-brand-pink uppercase tracking-widest text-xs font-bold mb-1">Service Availability</p>
                <h3 className="text-white text-2xl font-serif">Serving Karachi Exclusively</h3>
             </div>
          </div>
          <p className="text-white/60 max-w-md text-sm md:text-right leading-relaxed font-light italic">
             "We take pride in our local heritage. Every cake is baked with fresh ingredients from our local Karachi markets and delivered with precision across the city."
          </p>
        </div>
      </section>

      {/* Featured Preview */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
            <div className="max-w-xl">
              <span className="text-brand-accent uppercase tracking-widest text-[10px] font-bold block mb-4">Our Signature Items</span>
              <h2 className="text-4xl md:text-5xl leading-tight mb-4">A Taste of <span className="italic text-brand-brown/50">Excellence</span></h2>
              <p className="text-gray-500 font-light leading-relaxed">Hand-selected bestsellers that have come to define our boutique bakery experience in Karachi.</p>
            </div>
            <Link to="/cakes" className="group flex items-center gap-3 text-brand-brown font-bold uppercase tracking-widest text-xs border-b-2 border-brand-brown pb-2 hover:gap-5 transition-all">
              Go to Full Catalogue <ArrowRight size={16} />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
            {CAKES.slice(0, 3).map((cake) => (
              <div key={cake.id} className="group flex flex-col">
                <div className="aspect-[4/5] rounded-3xl overflow-hidden mb-10 shadow-xl group-hover:shadow-2xl transition-all duration-500 bg-brand-cream ring-1 ring-brand-beige">
                  <OptimizedImage src={cake.image} alt={cake.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="px-2">
                   <div className="flex items-center gap-4 mb-4">
                      <span className="w-10 h-[1px] bg-brand-accent" />
                      <span className="text-[10px] text-brand-accent uppercase tracking-widest font-bold font-sans">{cake.category}</span>
                   </div>
                   <h3 className="text-2xl mb-3 font-bold">{cake.name}</h3>
                   <p className="text-sm text-gray-500 mb-6 font-light leading-relaxed line-clamp-2">{cake.description}</p>
                   <div className="flex items-center justify-between pt-6 border-t border-brand-beige">
                      <span className="text-brand-brown font-bold text-lg">{cake.price}</span>
                      <a href={WHATSAPP_LINK} className="text-xs font-bold uppercase tracking-widest text-brand-brown hover:text-brand-light-brown transition-colors">Order Now</a>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Professional About */}
      <section className="py-32 px-6 bg-brand-cream border-y border-brand-beige">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
           <div className="order-2 md:order-1">
              <div className="aspect-square rounded-[3rem] overflow-hidden grayscale-[30%] hover:grayscale-0 transition-all duration-1000 shadow-2xl">
                 <OptimizedImage src="https://images.unsplash.com/photo-1495147466023-ac5c588e2e94?auto=format&fit=crop&q=80&w=1000" alt="Bakery Process" className="w-full h-full object-cover" />
              </div>
           </div>
           <div className="order-1 md:order-2">
              <span className="text-brand-accent uppercase tracking-widest text-[10px] font-bold block mb-4 text-center md:text-left">Our Philosophy</span>
              <h2 className="text-4xl md:text-6xl mb-10 leading-tight text-center md:text-left italic">From Our Home <br />To Your <span className="font-bold underline decoration-brand-pink underline-offset-8">Hearts</span></h2>
              <div className="space-y-8 text-gray-600 font-light leading-loose text-lg">
                 <p>
                    Sweet Delights began with a single chocolate fudge cake baked for a family birthday. Today, we bring that same attention to detail and authentic home-style warmth to every cake we deliver in Karachi.
                 </p>
                 <p className="border-l-4 border-brand-accent pl-8 italic">
                    "We believe a cake is more than just a dessert; it's the centerpiece of a memory. That's why we never compromise on quality, using only the finest ingredients."
                 </p>
                 <div className="grid grid-cols-2 gap-8 pt-8">
                    <div>
                       <p className="text-3xl text-brand-brown font-bold font-serif mb-2">100%</p>
                       <p className="text-[10px] uppercase tracking-widest text-brand-accent font-bold">Natural Ingredients</p>
                    </div>
                    <div>
                       <p className="text-3xl text-brand-brown font-bold font-serif mb-2">Fresh</p>
                       <p className="text-[10px] uppercase tracking-widest text-brand-accent font-bold">Baked Daily</p>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Bespoke / Custom CTA */}
      <section className="py-40 px-6 bg-white relative overflow-hidden">
         <div className="max-w-4xl mx-auto text-center relative z-10">
            <h2 className="text-5xl md:text-8xl font-serif text-brand-brown mb-12">Create Your <span className="italic font-normal">Bespoke</span> <br />Celebration Cake</h2>
            <p className="text-xl text-gray-500 mb-16 max-w-2xl mx-auto font-light leading-relaxed">
               For weddings, major milestones, or specific custom designs, our team is ready to collaborate with you. Let's bring your vision to life.
            </p>
            <div className="flex justify-center flex-col sm:flex-row gap-6">
               <a href={WHATSAPP_LINK} className="btn-primary py-6 px-16 text-xl shadow-2xl">
                  Message for Custom Quote
               </a>
            </div>
         </div>
         {/* Artistic background blur elements */}
         <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-brand-pink rounded-full blur-[120px] opacity-20 pointer-events-none" />
         <div className="absolute top-1/2 right-0 -translate-y-1/2 w-64 h-64 bg-brand-beige rounded-full blur-[120px] opacity-30 pointer-events-none" />
      </section>
    </main>
  );
}

function CakesPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredCakes = activeCategory === "All" 
    ? CAKES 
    : CAKES.filter(c => c.category === activeCategory);

  return (
    <div className="pt-48 pb-32 px-6 min-h-screen bg-brand-cream">
      <div className="max-w-7xl mx-auto">
        <header className="mb-24 text-center max-w-3xl mx-auto">
          <span className="text-brand-accent uppercase tracking-widest text-[10px] font-bold block mb-4">Catalogue Boutique</span>
          <h1 className="text-4xl md:text-7xl mb-8 leading-tight tracking-tight">Discover Our Full <br /><span className="italic font-normal">Collections</span></h1>
          <p className="text-gray-500 text-lg font-light leading-relaxed">
            From timeless classics like our signature chocolate fudge to artistic bespoke creations, browse through our extensive range of premium homemade cakes.
          </p>
        </header>

        {/* Filter Navigation */}
        <div className="flex flex-wrap justify-center gap-3 mb-24 sticky top-24 z-10 bg-brand-cream/80 backdrop-blur-sm py-4">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`category-pill ${
                activeCategory === cat ? 'category-pill-active' : 'category-pill-inactive'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Comprehensive Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-24 gap-x-12">
          <AnimatePresence mode="popLayout">
            {filteredCakes.map((cake) => (
              <motion.div
                layout
                key={cake.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className="group flex flex-col"
              >
                <div className="aspect-[4/5] rounded-[2rem] overflow-hidden mb-10 shadow-lg group-hover:shadow-2xl transition-all duration-700 bg-white ring-1 ring-brand-beige scale-[1.01]">
                  <OptimizedImage src={cake.image} alt={cake.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.5s]" />
                </div>
                <div className="px-2">
                   <div className="flex items-center gap-3 mb-5">
                      <span className="w-8 h-[1px] bg-brand-accent/50" />
                      <span className="text-[10px] text-brand-accent uppercase tracking-widest font-bold tracking-widest">{cake.category}</span>
                   </div>
                   <h3 className="text-2xl mb-4 font-bold tracking-tight">{cake.name}</h3>
                   <p className="text-sm text-gray-500 mb-8 font-light leading-relaxed">{cake.description}</p>
                   <div className="flex items-center justify-between pt-6 border-t border-brand-brown/5">
                      <span className="text-brand-brown font-bold text-lg tracking-tight font-serif italic">{cake.price}</span>
                      <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary py-2 px-6 text-[10px] tracking-widest uppercase font-bold">Inquire</a>
                   </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredCakes.length === 0 && (
           <div className="py-40 text-center">
              <p className="text-gray-400 font-serif italic text-2xl">No cakes found in this category. Explore our other collections.</p>
           </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-brand-cream selection:bg-brand-pink selection:text-brand-brown">
        <Navbar />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cakes" element={<CakesPage />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}
