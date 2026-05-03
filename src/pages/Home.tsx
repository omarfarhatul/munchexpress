import React, { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import VendorCard from '../components/ui/VendorCard';
import { CUISINES, VENDORS, PRODUCTS } from '../constants/mockData';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, MapPin, Search as SearchIcon, Star, Plus } from 'lucide-react';
import { cn } from '../lib/utils';
import { useCart } from '../contexts/CartContext';

export default function Home() {
  const { addToCart } = useCart();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const q = params.get('search');
    if (q) {
      setSearchQuery(q);
      // Optional: scroll to restaurants section if search is present
    }
  }, [location.search]);
  const [activeCategory, setActiveCategory] = useState('Delivery');
  const [selectedCuisine, setSelectedCuisine] = useState<string | null>(null);

  const filteredVendors = useMemo(() => {
    return VENDORS.filter(vendor => {
      const matchesSearch = vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           vendor.categories.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCuisine = selectedCuisine ? vendor.categories.some(c => c.toLowerCase().includes(selectedCuisine.toLowerCase())) : true;
      return matchesSearch && matchesCuisine;
    });
  }, [searchQuery, selectedCuisine]);

  return (
    <div className="min-h-screen bg-gray-50/30">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        
        {/* Hero Section */}
        <section className="relative h-[260px] md:h-[320px] overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-sm flex flex-col justify-center items-center text-center px-12">
          <div className="absolute inset-0 bg-[#f9f9f9] overflow-hidden">
              <div className="absolute -right-20 -top-20 w-80 h-80 bg-pink-100 rounded-full blur-3xl opacity-30"></div>
              <div className="absolute left-10 bottom-0 w-64 h-64 bg-orange-50 rounded-full blur-2xl opacity-30"></div>
          </div>
          <div className="relative z-10 space-y-6 max-w-3xl w-full">
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-gray-900 leading-tight">
              Food and groceries delivered from your favorites
            </h1>
            <div className="w-full max-w-2xl bg-white rounded-xl shadow-xl border border-gray-100 p-1.5 flex gap-2 mx-auto">
              <div className="flex-1 relative">
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Enter your delivery address or restaurant name" 
                  className="w-full pl-10 pr-4 py-3 outline-none text-gray-700 placeholder-gray-400 font-medium bg-transparent"
                />
                <SearchIcon className="w-5 h-5 absolute left-3 top-3.5 text-gray-400" />
              </div>
              <button className="bg-[#E21B70] text-white px-8 py-3 rounded-lg font-bold hover:bg-[#c21760] transition-all whitespace-nowrap active:scale-95 shadow-lg shadow-[#E21B70]/20">
                Search
              </button>
            </div>
          </div>
        </section>

        {/* Quick Categories */}
        <section className="flex flex-wrap md:flex-nowrap justify-between items-center gap-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex gap-8 overflow-x-auto no-scrollbar py-2">
            {[
              { label: 'Food', icon: '🍔', bg: 'bg-[#FFE6F1]' },
              { label: 'Grocery', icon: '🛒', bg: 'bg-[#E6F7FF]' },
              { label: 'Pharmacy', icon: '💊', bg: 'bg-[#F0FFF4]' },
              { label: 'Desserts', icon: '🧁', bg: 'bg-[#FFF9E6]' },
            ].map((cat) => (
              <div 
                key={cat.label} 
                onClick={() => setSearchQuery(cat.label)}
                className="flex flex-col items-center gap-2 group cursor-pointer"
              >
                <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform", cat.bg)}>
                  <span className="text-3xl">{cat.icon}</span>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 group-hover:text-[#E21B70] transition-colors">{cat.label}</span>
              </div>
            ))}
          </div>

          <div className="bg-[#E21B70] text-white px-6 py-4 rounded-xl flex items-center gap-4 cursor-pointer hover:shadow-lg transition-all active:scale-95 group">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold opacity-80 uppercase tracking-tighter">Become a Vendor</span>
              <span className="text-sm font-bold">Join the Network</span>
            </div>
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </div>
        </section>

        {/* Featured Sections (Cuisines) */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-gray-900 tracking-tight">Top Cuisines</h2>
            <button 
              onClick={() => setSelectedCuisine(null)}
              className="text-[#E21B70] font-bold text-xs uppercase tracking-widest hover:underline px-2 py-1"
            >
              Clear filters
            </button>
          </div>
          <div className="flex space-x-6 overflow-x-auto no-scrollbar -mx-1 px-1">
            {CUISINES.map((cuisine) => (
              <motion.div 
                key={cuisine.id}
                whileHover={{ y: -4 }}
                onClick={() => setSelectedCuisine(cuisine.name)}
                className={cn(
                  "flex flex-col items-center space-y-3 cursor-pointer group min-w-[100px] transition-all",
                  selectedCuisine === cuisine.name ? "opacity-100" : "opacity-70 hover:opacity-100"
                )}
              >
                <div className={cn(
                  "w-20 h-20 rounded-2xl overflow-hidden border transition-all shadow-sm",
                  selectedCuisine === cuisine.name ? "border-[#E21B70] ring-2 ring-[#E21B70]/20" : "border-gray-100 group-hover:border-[#E21B70]/30"
                )}>
                  <img src={cuisine.image} alt={cuisine.name} className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all" referrerPolicy="no-referrer" />
                </div>
                <span className={cn(
                  "text-xs font-bold transition-colors",
                  selectedCuisine === cuisine.name ? "text-[#E21B70]" : "text-gray-600 group-hover:text-gray-900"
                )}>{cuisine.name}</span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Popular Dishes Section */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-gray-900 tracking-tight">Popular Dishes</h2>
            <div className="flex gap-2">
               <button className="p-2 bg-white border border-gray-100 rounded-lg text-gray-400 hover:text-gray-900 hover:bg-gray-50 transition-colors shadow-sm"><ChevronRight className="w-4 h-4 rotate-180" /></button>
               <button className="p-2 bg-white border border-gray-100 rounded-lg text-gray-400 hover:text-gray-900 hover:bg-gray-50 transition-colors shadow-sm"><ChevronRight className="w-4 h-4" /></button>
            </div>
          </div>
          <div className="flex space-x-6 overflow-x-auto no-scrollbar pb-4 -mx-1 px-1">
            {PRODUCTS.slice(2, 12).map((product) => (
              <motion.div 
                key={product.id}
                whileHover={{ y: -4 }}
                className="min-w-[200px] bg-white rounded-3xl border border-gray-100 p-4 shadow-sm group cursor-pointer hover:shadow-xl hover:shadow-[#E21B70]/5 transition-all"
              >
                <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 bg-gray-50">
                   <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover transition-transform group-hover:scale-110" referrerPolicy="no-referrer" />
                   <button 
                    onClick={(e) => {
                      e.preventDefault();
                      addToCart({
                        productId: product.id,
                        name: product.name,
                        price: product.price,
                        vendorId: product.vendorId,
                        quantity: 1
                      });
                    }}
                    className="absolute bottom-3 right-3 bg-[#E21B70] text-white p-2.5 rounded-xl shadow-lg shadow-[#E21B70]/30 hover:bg-[#c21760] transition-all active:scale-90"
                   >
                     <Plus className="w-4 h-4" />
                   </button>
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-black text-gray-900 line-clamp-1">{product.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-[#E21B70] font-black">৳ {product.price}</span>
                    <div className="flex items-center gap-1">
                       <Star className="w-3 h-3 text-orange-400 fill-orange-400" />
                       <span className="text-[10px] font-bold text-gray-400">4.9</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* All restaurants */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-gray-900 tracking-tight">
              {searchQuery || selectedCuisine ? 'Filtered Results' : 'Popular Restaurants'}
            </h2>
            <div className="flex gap-2">
               <button className="p-2 bg-white border border-gray-100 rounded-lg text-gray-400 hover:text-gray-900 hover:bg-gray-50 transition-colors shadow-sm"><ChevronRight className="w-4 h-4 rotate-180" /></button>
               <button className="p-2 bg-white border border-gray-100 rounded-lg text-gray-400 hover:text-gray-900 hover:bg-gray-50 transition-colors shadow-sm"><ChevronRight className="w-4 h-4" /></button>
            </div>
          </div>
          
          {filteredVendors.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredVendors.map((vendor) => (
                <VendorCard key={vendor.id} {...vendor} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-16 text-center border border-gray-100 space-y-4">
              <div className="mx-auto w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center">
                 <SearchIcon className="w-10 h-10 text-gray-200" />
              </div>
              <h3 className="text-xl font-black text-gray-900">No restaurants found</h3>
              <p className="text-gray-400 font-medium">Try adjusting your filters or search query</p>
              <button 
                onClick={() => { setSearchQuery(''); setSelectedCuisine(null); }}
                className="text-[#E21B70] font-bold underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </section>

      </main>

      {/* Minimalism Footer */}
      <footer className="bg-white border-t border-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex flex-wrap justify-center gap-10 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">
            <span className="text-[#E21B70] cursor-pointer">Home</span>
            <span className="hover:text-gray-600 cursor-pointer transition-colors">Deals</span>
            <span className="hover:text-gray-600 cursor-pointer transition-colors">Past Orders</span>
            <span className="hover:text-gray-600 cursor-pointer transition-colors">Support</span>
          </div>

          <div className="flex items-center gap-6 text-gray-400">
             <span className="text-[10px] font-medium tracking-tight">© 2026 MunchExpress</span>
             <div className="w-px h-4 bg-gray-200"></div>
             <div className="flex gap-3">
               <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center hover:bg-[#E21B70]/10 hover:text-[#E21B70] transition-colors cursor-pointer group">
                  <span className="text-[10px] uppercase font-black">FB</span>
               </div>
               <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center hover:bg-[#E21B70]/10 hover:text-[#E21B70] transition-colors cursor-pointer group">
                  <span className="text-[10px] uppercase font-black">IG</span>
               </div>
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
