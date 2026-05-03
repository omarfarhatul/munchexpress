import React, { useState } from 'react';
import { Search, ShoppingBag, Heart, User, MapPin, ChevronDown, X, Trash2 } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import { useLocation as useAppLocation } from '../../contexts/LocationContext';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';
import AuthModal from '../auth/AuthModal';

export default function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { items, total, removeFromCart, clearCart } = useCart();
  const { location, setLocation } = useAppLocation();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [isLiked, setIsLiked] = useState(false);

  const openAuthModal = (mode: 'login' | 'signup') => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };
  
  const handleLocationChange = () => {
    const newLocation = prompt('Enter your delivery location:', location);
    if (newLocation) {
      setLocation(newLocation);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-8">
          <Link to="/" className="flex items-center group">
            <span className="text-[#E21B70] font-black text-2xl tracking-tighter transition-transform group-hover:scale-105">MunchExpress</span>
          </Link>
          
          <div 
            onClick={handleLocationChange}
            className="hidden lg:flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-full text-sm font-medium cursor-pointer hover:bg-gray-100 transition-colors border border-gray-100"
          >
            <MapPin className="w-4 h-4 text-[#E21B70]" />
            <span className="text-gray-700">{location}</span>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </div>
        </div>

        <div className="flex items-center space-x-6">
          <div className="relative">
            <button 
              onClick={() => user ? setIsProfileOpen(!isProfileOpen) : openAuthModal('login')}
              className="text-sm font-semibold text-gray-700 hover:text-[#E21B70] transition-colors flex items-center gap-2"
            >
              <div className="w-8 h-8 rounded-full bg-pink-50 flex items-center justify-center border border-pink-100 overflow-hidden">
                {user?.photoURL ? (
                  <img src={user.photoURL} alt={user.displayName || ''} className="w-full h-full object-cover" />
                ) : (
                  <User className="w-4 h-4 text-[#E21B70]" />
                )}
              </div>
              <span className="hidden sm:inline">
                {user ? user.displayName?.split(' ')[0] : 'Login'}
              </span>
            </button>

            <AnimatePresence>
              {isProfileOpen && user && (
                <>
                  <div className="fixed inset-0 z-40 bg-black/0" onClick={() => setIsProfileOpen(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-3 w-48 bg-white rounded-2xl shadow-xl border border-gray-100 z-50 overflow-hidden"
                  >
                    <div className="p-4 border-b border-gray-50">
                      <p className="text-sm font-bold text-gray-900 truncate">{user.displayName}</p>
                      <p className="text-[10px] font-bold text-gray-400 truncate">{user.email}</p>
                    </div>
                    <div className="p-2">
                       <button 
                        onClick={() => {
                          logout();
                          setIsProfileOpen(false);
                        }}
                        className="w-full text-left px-3 py-2 text-xs font-bold text-red-500 hover:bg-red-50 rounded-lg transition-colors flex items-center gap-2"
                      >
                         Sign Out
                       </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
          
           {!user && (
            <button 
              onClick={() => openAuthModal('signup')}
              className="bg-[#E21B70] text-white px-5 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-[#c21760] transition-all hover:shadow-md active:scale-95"
            >
              Sign up
            </button>
          )}

          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setIsLiked(!isLiked)}
              className={cn(
                "p-2 rounded-full transition-all bg-transparent",
                isLiked ? "text-red-500 hover:bg-red-50" : "text-gray-400 hover:text-[#E21B70] hover:bg-gray-50"
              )}
            >
              <Heart className={cn("w-6 h-6 transition-all", isLiked && "fill-current scale-110")} />
            </button>

            <div className="relative">
              <button 
                onClick={() => setIsCartOpen(!isCartOpen)}
                className="relative p-2 text-gray-400 hover:text-[#E21B70] hover:bg-gray-50 rounded-full transition-all"
              >
                <ShoppingBag className="w-6 h-6" />
                {items.length > 0 && (
                  <span className="absolute top-1 right-1 bg-[#E21B70] text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full border-2 border-white font-bold">
                    {items.length}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {isCartOpen && (
                  <>
                    <div className="fixed inset-0 z-40 bg-black/0" onClick={() => setIsCartOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95, transformOrigin: 'top right' }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-3 w-80 bg-white rounded-3xl shadow-2xl border border-gray-100 z-50 overflow-hidden"
                    >
                      <div className="p-5 border-b border-gray-50 flex items-center justify-between">
                        <span className="text-xs font-black uppercase tracking-[0.2em] text-gray-400">Basket</span>
                        <button onClick={() => setIsCartOpen(false)} className="hover:bg-gray-50 p-1 rounded-lg transition-colors">
                          <X className="w-4 h-4 text-gray-300" />
                        </button>
                      </div>

                      <div className="max-h-80 overflow-y-auto no-scrollbar py-4 px-5 space-y-5">
                        {items.length === 0 ? (
                          <div className="py-12 text-center flex flex-col items-center gap-3">
                            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center">
                              <ShoppingBag className="w-8 h-8 text-gray-200" />
                            </div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-gray-300">Your basket is empty</p>
                          </div>
                        ) : (
                          items.map(item => (
                            <div key={item.productId} className="flex justify-between items-center group">
                              <div className="space-y-0.5">
                                <p className="text-sm font-bold text-gray-900 group-hover:text-[#E21B70] transition-colors">{item.name}</p>
                                <p className="text-[10px] font-bold text-gray-400">{item.quantity} x ৳ {item.price}</p>
                              </div>
                              <div className="flex items-center gap-4">
                                <span className="text-sm font-black text-gray-900">৳ {item.price * item.quantity}</span>
                                <button onClick={() => removeFromCart(item.productId)} className="text-gray-200 hover:text-red-500 transition-colors">
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          ))
                        )}
                      </div>

                      {items.length > 0 && (
                        <div className="p-5 bg-gray-50/50 border-t border-gray-100 space-y-4">
                          <div className="flex justify-between items-baseline">
                            <span className="text-[10px] font-black uppercase tracking-[0.1em] text-gray-400">Subtotal</span>
                            <span className="text-xl font-black text-[#E21B70]">৳ {total}</span>
                          </div>
                          <div className="flex gap-2">
                             <button 
                               onClick={() => { clearCart(); setIsCartOpen(false); }}
                               className="flex-1 py-3 bg-white border border-gray-100 text-gray-400 hover:text-red-500 hover:border-red-100 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-sm"
                             >
                               Clear
                             </button>
                             <Link 
                               to={items.length > 0 ? `/vendor/${items[0].vendorId}?scrollTo=basket` : "/"} 
                               onClick={() => setIsCartOpen(false)}
                               className="flex-[2] py-3 bg-[#E21B70] text-white rounded-xl text-[10px] font-black uppercase tracking-widest text-center shadow-lg shadow-[#E21B70]/20 hover:shadow-[#E21B70]/40 transition-all flex items-center justify-center"
                             >
                               Confirm Order
                             </Link>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Bar */}
      <div className="bg-white border-t border-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-6">
          <div className="flex items-center space-x-1 overflow-x-auto no-scrollbar scroll-smooth">
            {['Delivery', 'Pick-up', 'Grocery', 'Health'].map((item) => (
              <button 
                key={item} 
                onClick={() => {
                  navigate(`/?search=${encodeURIComponent(item)}`);
                }}
                className={`text-sm font-bold whitespace-nowrap px-4 py-2 rounded-full transition-all text-gray-500 hover:text-gray-900 hover:bg-gray-50`}
              >
                {item}
              </button>
            ))}
          </div>
          
          <div className="flex-1 max-w-xl relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-[#E21B70] transition-colors" />
            <input 
              type="text" 
              placeholder="Search for restaurants, cuisines, and dishes" 
              className="w-full bg-gray-50 text-sm py-2.5 pl-11 pr-4 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E21B70]/10 transition-all border border-transparent focus:border-[#E21B70]/30 text-gray-700"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  const query = e.currentTarget.value;
                  if (query) {
                    navigate(`/?search=${encodeURIComponent(query)}`);
                  }
                }
              }}
            />
          </div>
        </div>
      </div>
    </header>
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        initialMode={authMode}
      />
    </>
  );
}
