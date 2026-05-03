import React, { useEffect, useRef } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import { VENDORS, PRODUCTS } from '../constants/mockData';
import { Star, Clock, Bike, Info, ChevronRight, Plus, Minus, ShoppingBag, CreditCard, Wallet, Smartphone, MapPin } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useLocation as useAppLocation } from '../contexts/LocationContext';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export default function VendorDetails() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const { location: deliveryAddress } = useAppLocation();
  const cartRef = useRef<HTMLDivElement>(null);
  const vendor = VENDORS.find((v) => v.id === id) || VENDORS[0];
  const { items, addToCart, removeFromCart, updateQuantity, clearCart, total } = useCart();
  const [paymentMethod, setPaymentMethod] = React.useState<string | null>(null);
  const [orderStatus, setOrderStatus] = React.useState<'idle' | 'processing' | 'success'>('idle');
  const [paymentDetails, setPaymentDetails] = React.useState<{ subtotal: number; deliveryFee: number; vat: number; total: number; address: string } | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('scrollTo') === 'basket' && cartRef.current) {
      cartRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location.search]);

  const getQuantity = (productId: string) => {
    return items.find((item) => item.productId === productId)?.quantity || 0;
  };

  const handleCheckout = () => {
    if (!paymentMethod) {
      alert('Please select a payment method before checkout.');
      return;
    }
    
    // Store details before clearing
    const subtotal = total;
    const deliveryFee = vendor.deliveryFee;
    const vat = Math.round(subtotal * 0.05); // Assume 5% VAT
    const finalTotal = subtotal + deliveryFee + vat;

    setPaymentDetails({
      subtotal,
      deliveryFee,
      vat,
      total: finalTotal,
      address: deliveryAddress
    });
    
    setOrderStatus('processing');
    
    // Simulate payment processing
    setTimeout(() => {
      setOrderStatus('success');
      clearCart();
    }, 2000);
  };

  if (orderStatus === 'success' && paymentDetails) {
    return (
      <div className="min-h-screen bg-gray-50/50">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex flex-col items-center justify-center">
           <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-12 rounded-[40px] shadow-2xl border border-gray-100 text-center max-w-lg w-full space-y-8"
           >
              <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', damping: 12, stiffness: 200, delay: 0.2 }}
                >
                  <ShoppingBag className="w-12 h-12" />
                </motion.div>
              </div>
              
              <div className="space-y-2">
                <h2 className="text-3xl font-black text-gray-900 tracking-tight">Payment Successful!</h2>
                <p className="text-gray-400 font-bold uppercase text-[10px] tracking-[0.2em]">Order confirmed via {paymentMethod}</p>
              </div>

              <div className="p-8 bg-gray-50/50 rounded-3xl text-left space-y-4 border border-gray-100">
                 <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-gray-400">
                    <span>Delivery To</span>
                    <span className="text-gray-900 line-clamp-1">{paymentDetails.address}</span>
                 </div>
                 <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-gray-400">
                    <span>Order Subtotal</span>
                    <span className="text-gray-900">৳ {paymentDetails.subtotal}</span>
                 </div>
                 <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-gray-400">
                    <span>Delivery Fee</span>
                    <span className="text-gray-900">৳ {paymentDetails.deliveryFee}</span>
                 </div>
                 <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-gray-400">
                    <span>VAT (5%)</span>
                    <span className="text-gray-900">৳ {paymentDetails.vat}</span>
                 </div>
                 <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-gray-400">
                    <span>Vendor</span>
                    <span className="text-gray-900">{vendor.name}</span>
                 </div>
                 <div className="pt-4 mt-2 border-t border-gray-200 flex justify-between items-baseline">
                    <span className="text-lg font-black text-gray-900">Total Paid</span>
                    <div className="text-right">
                       <span className="text-2xl font-black text-[#E21B70]">৳ {paymentDetails.total}</span>
                       <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Incl. VAT</p>
                    </div>
                 </div>
              </div>

              <div className="space-y-4 pt-4">
                <p className="text-sm font-medium text-gray-500 leading-relaxed">Your food is being prepared and will be delivered shortly. Enjoy your MunchExpress!</p>
                <Link 
                  to="/" 
                  className="block w-full bg-[#E21B70] text-white py-4 rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-[#E21B70]/20 hover:shadow-[#E21B70]/40 transition-all hover:-translate-y-1 active:translate-y-0"
                >
                  Back to Home
                </Link>
              </div>
           </motion.div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50/50">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col lg:flex-row gap-10">
        
        {/* Menu Section */}
        <div className="flex-1 space-y-10">
          {/* Breadcrumbs */}
          <nav className="flex items-center space-x-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
            <Link to="/" className="hover:text-[#E21B70] transition-colors">Homepage</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-gray-900">{vendor.name}</span>
          </nav>

          {/* Vendor Header */}
          <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 space-y-8">
            <div className="flex items-start justify-between">
              <div className="space-y-3">
                <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">{vendor.name}</h1>
                <p className="text-sm font-medium text-gray-400">{vendor.categories.join(' • ')}</p>
                <div className="flex items-center space-x-6 text-sm font-bold">
                  <div className="flex items-center text-[#E21B70]">
                    <Star className="w-4 h-4 mr-1.5 fill-[#E21B70]" />
                    <span>{vendor.rating}/5</span>
                    <span className="text-gray-300 font-medium ml-2">({vendor.ratingCount})</span>
                  </div>
                  <button className="flex items-center text-gray-400 hover:text-gray-900 transition-colors">
                    <Info className="w-4 h-4 mr-1.5" />
                    <span>Restaurant Info</span>
                  </button>
                </div>
              </div>
              <div className="hidden sm:block w-28 h-28 rounded-2xl overflow-hidden border border-gray-50 shadow-inner flex-shrink-0">
                <img src={vendor.logoUrl} alt={vendor.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            </div>

            <div className="flex items-center space-x-12 border-t border-gray-50 pt-8">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-pink-50 rounded-xl">
                  <Bike className="w-6 h-6 text-[#E21B70]" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-black text-gray-300 tracking-[0.1em]">Delivery</p>
                  <p className="text-sm font-extrabold text-gray-900">{vendor.deliveryTime}</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 border-l border-gray-50 pl-12">
                <div className="p-3 bg-blue-50 rounded-xl">
                  <Clock className="w-6 h-6 text-blue-500" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-black text-gray-300 tracking-[0.1em]">Service</p>
                  <p className="text-sm font-extrabold text-gray-900">৳ {vendor.deliveryFee}</p>
                </div>
              </div>
            </div>
          </section>

          {/* Categories Tab Bar */}
          <section className="sticky top-[113px] z-30 bg-white/80 backdrop-blur-md rounded-2xl border border-gray-100 shadow-sm p-1">
             <div className="flex items-center p-1 space-x-2">
                {['Popular', 'Burgers', 'Sides', 'Drinks'].map(cat => (
                  <button key={cat} className={`flex-1 text-xs font-bold py-2.5 rounded-xl transition-all ${cat === 'Popular' ? 'bg-[#E21B70] text-white shadow-md shadow-[#E21B70]/20' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}>
                    {cat}
                  </button>
                ))}
             </div>
          </section>

          {/* Menu Items */}
          <div className="space-y-16">
            <section className="space-y-8 text-center sm:text-left">
              <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight px-1 uppercase text-xs tracking-[0.2em] text-gray-400">Popular Dishes</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {PRODUCTS.map(product => (
                  <div key={product.id} className="bg-white p-5 rounded-3xl border border-gray-100 hover:border-[#E21B70]/30 hover:shadow-xl transition-all flex gap-6 group">
                    <div className="flex-1 space-y-3">
                       <h3 className="font-extrabold text-gray-900 group-hover:text-[#E21B70] transition-colors leading-tight">{product.name}</h3>
                       <p className="text-xs font-medium text-gray-400 leading-relaxed line-clamp-2">{product.description}</p>
                       <div className="flex items-center justify-between pt-3">
                          <span className="font-black text-sm text-gray-900">৳ {product.price}</span>
                       </div>
                    </div>
                    <div className="relative w-28 h-28 flex-shrink-0">
                      <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover rounded-2xl" referrerPolicy="no-referrer" />
                      <div className="absolute -bottom-2 -right-2">
                        {getQuantity(product.id) === 0 ? (
                           <button 
                            onClick={() => addToCart({
                              productId: product.id,
                              vendorId: vendor.id,
                              name: product.name,
                              price: product.price,
                              imageUrl: product.imageUrl,
                              quantity: 1
                            })}
                            className="bg-[#E21B70] text-white p-2 rounded-xl shadow-lg shadow-[#E21B70]/30 hover:scale-105 active:scale-95 transition-all"
                           >
                             <Plus className="w-5 h-5" />
                           </button>
                        ) : (
                          <div className="bg-white shadow-xl flex items-center rounded-xl border border-gray-100 p-0.5 animate-in fade-in zoom-in duration-300">
                             <button 
                              onClick={() => updateQuantity(product.id, getQuantity(product.id) - 1)}
                              className="p-1.5 text-gray-400 hover:text-[#E21B70] transition-colors"
                             >
                                <Minus className="w-5 h-5" />
                             </button>
                             <span className="px-2 text-sm font-black w-7 text-center text-gray-900">{getQuantity(product.id)}</span>
                             <button 
                              onClick={() => updateQuantity(product.id, getQuantity(product.id) + 1)}
                              className="p-1.5 text-gray-400 hover:text-[#E21B70] transition-colors"
                             >
                                <Plus className="w-5 h-5" />
                             </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        {/* Cart Sidebar */}
        <div ref={cartRef} className="w-full lg:w-[400px] space-y-6">
           <div className="sticky top-[113px] bg-white rounded-[32px] border border-gray-100 shadow-xl overflow-hidden">
              <div className="p-8 space-y-8">
                 <div className="flex items-center justify-between">
                    <h2 className="text-xl font-extrabold text-gray-900 tracking-tight">Basket</h2>
                    {items.length > 0 && <span className="text-[10px] font-black bg-pink-50 text-[#E21B70] px-2 py-1 rounded-full uppercase">{items.length} items</span>}
                 </div>

                 <div className="p-4 bg-gray-50 rounded-2xl space-y-1">
                    <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest flex items-center gap-1.5">
                      <MapPin className="w-3 h-3" /> Delivery To
                    </p>
                    <p className="text-xs font-bold text-gray-900 line-clamp-1">{deliveryAddress}</p>
                 </div>
                 
                 <AnimatePresence mode="popLayout">
                   {items.length === 0 ? (
                     <motion.div 
                      key="empty"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex flex-col items-center justify-center py-16 text-center space-y-6"
                     >
                        <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center shadow-inner">
                          <ShoppingBag className="w-10 h-10 text-gray-200" />
                        </div>
                        <div className="space-y-2">
                          <p className="font-extrabold text-gray-900">Hungry?</p>
                          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Start adding items</p>
                        </div>
                     </motion.div>
                   ) : (
                    <motion.div 
                      key="items"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-8"
                    >
                      <div className="max-h-[350px] overflow-y-auto pr-2 space-y-6 no-scrollbar">
                        {items.map(item => (
                          <div key={item.productId} className="flex items-center justify-between group">
                            <div className="flex items-center space-x-4">
                               <div className="flex flex-col items-center border border-gray-50 rounded-xl overflow-hidden bg-gray-50/50">
                                 <button onClick={() => updateQuantity(item.productId, item.quantity + 1)} className="p-1 hover:text-[#E21B70] transition-colors"><Plus className="w-3.5 h-3.5" /></button>
                                 <span className="text-xs font-black min-w-[24px] text-center text-gray-900">{item.quantity}</span>
                                 <button onClick={() => updateQuantity(item.productId, item.quantity - 1)} className="p-1 hover:text-[#E21B70] transition-colors"><Minus className="w-3.5 h-3.5" /></button>
                               </div>
                               <div className="space-y-0.5">
                                 <p className="text-sm font-bold text-gray-900">{item.name}</p>
                                 <p className="text-[10px] font-bold text-gray-400">Unit Price: ৳ {item.price}</p>
                               </div>
                            </div>
                            <span className="text-sm font-black text-gray-900">৳ {item.price * item.quantity}</span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-8 border-t border-gray-50 space-y-6">
                         <div className="space-y-3">
                            <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Select Payment Method</p>
                            <div className="grid grid-cols-3 gap-2">
                               {[
                                 { id: 'bkash', name: 'bKash', icon: <Smartphone className="w-4 h-4" />, color: 'bg-[#D12053]/5 border-[#D12053]/20 text-[#D12053]' },
                                 { id: 'nagad', name: 'Nagad', icon: <Smartphone className="w-4 h-4" />, color: 'bg-orange-50 border-orange-200 text-orange-600' },
                                 { id: 'visa', name: 'Card', icon: <CreditCard className="w-4 h-4" />, color: 'bg-blue-50 border-blue-200 text-blue-600' },
                               ].map((method) => (
                                 <button
                                   key={method.id}
                                   onClick={() => setPaymentMethod(method.name)}
                                   className={cn(
                                     "flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all gap-1.5",
                                     paymentMethod === method.name 
                                       ? "border-[#E21B70] bg-[#E21B70]/5 shadow-sm" 
                                       : "border-gray-50 bg-gray-50/50 hover:bg-gray-100"
                                   )}
                                 >
                                   <div className={cn("p-1.5 rounded-lg", method.color)}>
                                      {method.icon}
                                   </div>
                                   <span className="text-[10px] font-black uppercase tracking-tight">{method.name}</span>
                                 </button>
                               ))}
                            </div>
                         </div>

                         <div className="space-y-2 pt-4 border-t border-gray-50">
                            <div className="flex justify-between text-[11px] font-bold uppercase tracking-widest text-gray-400">
                               <span>Subtotal</span>
                               <span className="text-gray-900">৳ {total}</span>
                            </div>
                            <div className="flex justify-between text-[11px] font-bold uppercase tracking-widest text-gray-400">
                               <span>Delivery fee</span>
                               <span className="text-gray-900">৳ {vendor.deliveryFee}</span>
                            </div>
                            <div className="flex justify-between text-[11px] font-bold uppercase tracking-widest text-gray-400">
                               <span>VAT (5%)</span>
                               <span className="text-gray-900">৳ {Math.round(total * 0.05)}</span>
                            </div>
                         </div>

                         <div className="flex justify-between items-baseline pt-4 border-t border-gray-50">
                           <span className="text-lg font-black text-gray-900">Total</span>
                           <div className="text-right">
                              <span className="text-3xl font-black text-[#E21B70]">৳ {total + vendor.deliveryFee + Math.round(total * 0.05)}</span>
                              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Incl. VAT</p>
                           </div>
                         </div>
                      </div>

                      <div className="flex gap-4">
                        <button 
                          onClick={clearCart}
                          className="flex-1 py-5 rounded-2xl font-black uppercase tracking-widest border-2 border-gray-100 text-gray-400 hover:text-red-500 hover:border-red-100 transition-all active:scale-95"
                        >
                          Cancel
                        </button>
                        <button 
                          onClick={handleCheckout}
                          disabled={orderStatus === 'processing'}
                          className={cn(
                            "flex-[2] py-5 rounded-2xl font-black uppercase tracking-widest transition-all flex items-center justify-center gap-3",
                            orderStatus === 'processing' 
                              ? "bg-gray-100 text-gray-400 cursor-not-allowed" 
                              : "bg-[#E21B70] text-white shadow-xl shadow-[#E21B70]/20 hover:scale-[1.02] active:scale-[0.98]"
                          )}
                        >
                          {orderStatus === 'processing' ? (
                            <>
                              <div className="w-5 h-5 border-4 border-gray-300 border-t-[#E21B70] rounded-full animate-spin"></div>
                              <span>Processing...</span>
                            </>
                          ) : (
                            'Checkout'
                          )}
                        </button>
                      </div>
                    </motion.div>
                   )}
                 </AnimatePresence>
              </div>
           </div>
        </div>

      </main>
    </div>
  );
}
