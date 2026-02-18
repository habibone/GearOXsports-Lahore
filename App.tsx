
import React, { useState, useEffect, useMemo } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import VideoVerifiedBadge from './components/VideoVerifiedBadge';
import AdminDashboard from './components/AdminDashboard';
import { REVIEWS, WHATSAPP_LINK, WHATSAPP_NUMBER, PRODUCTS, GOOGLE_SHEET_WEB_APP_URL } from './constants';
import { Product, Category } from './types';
import { supabase } from './lib/supabase';

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      if (!supabase) throw new Error("Supabase client not initialized.");
      const { data, error: fetchError } = await supabase.from('products').select('*').order('created_at', { ascending: false });
      if (fetchError) throw new Error(fetchError.message);
      setProducts(data || []);
    } catch (err: any) {
      setError(err.message || "Failed to fetch products.");
    } finally {
      setLoading(false);
    }
  };

  const seedDatabase = async () => {
    setLoading(true);
    try {
      const { error: seedError } = await supabase.from('products').insert(PRODUCTS.map(({ id, ...rest }) => rest));
      if (seedError) throw seedError;
      await fetchProducts();
    } catch (err: any) {
      alert("Seed failed: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, [showAdmin]);

  const uniqueBrands = useMemo(() => {
    const brands = products.map(p => p.brand);
    return ['All', ...Array.from(new Set(brands))];
  }, [products]);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return products;
    return products.filter(p => p.brand === activeCategory);
  }, [activeCategory, products]);

  const [formData, setFormData] = useState({ name: '', phone: '', city: '', address: '' });

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    
    setIsSubmitting(true);
    
    const orderData = { 
      product_id: selectedProduct?.id || 'manual',
      product_name: selectedProduct?.name || 'Unknown Product',
      customer_name: formData.name,
      phone: formData.phone,
      city: formData.city,
      address: formData.address,
      price: 0, // Hidden price tracking
      status: 'pending',
      created_at: new Date().toISOString()
    };

    try {
      const { price, ...supabaseData } = orderData; 
      const { error: orderError } = await supabase.from('orders').insert([supabaseData]);
      
      if (orderError) console.error("Supabase Sync Failed:", orderError.message);

      if (GOOGLE_SHEET_WEB_APP_URL) {
        fetch(GOOGLE_SHEET_WEB_APP_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(orderData)
        }).catch(err => console.warn("Google Sheets background sync failed:", err));
      }

      setOrderComplete(true);
      
      setTimeout(() => {
        const message = `Assalam o Alaikum GearOX!\n\nI want to order: ${selectedProduct?.name}\n\n*Customer Details:*\nName: ${formData.name}\nPhone: ${formData.phone}\nCity: ${formData.city}\nAddress: ${formData.address}\n\nPlease confirm the price and send the verification video.`;
        const waUrl = `${WHATSAPP_LINK}?text=${encodeURIComponent(message)}`;
        window.open(waUrl, '_blank');
      }, 1500);

    } catch (err: any) {
      console.error("Critical Order Error:", err);
      alert(`Order submission error. Please contact us on WhatsApp directly at ${WHATSAPP_NUMBER}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBackToStore = () => {
    setSelectedProduct(null);
    setShowCheckout(false);
    setOrderComplete(false);
    setFormData({ name: '', phone: '', city: '', address: '' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (cat: Category | 'All') => {
    setActiveCategory(cat);
    setSelectedProduct(null);
    setShowCheckout(false);
    setOrderComplete(false);
    const productsSection = document.getElementById('products-grid');
    if (productsSection) productsSection.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-red-600">
      {showAdmin && <AdminDashboard onClose={() => setShowAdmin(false)} />}
      <Navbar onNavigate={handleNavigate} activeCategory={activeCategory} />

      {!selectedProduct && !showCheckout && (
        <>
          <Hero onShopClick={() => handleNavigate('All')} />
          <section id="products-grid" className="py-20 max-w-7xl mx-auto px-4 scroll-mt-24">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div>
                <h2 className="text-4xl md:text-5xl font-brand italic uppercase tracking-tighter">
                  {activeCategory === 'All' ? 'Collection' : `${activeCategory} Items`}
                </h2>
                <p className="text-zinc-500 font-bold uppercase tracking-widest text-xs mt-2">Authentic Used Branded Stock</p>
              </div>
              <div className="flex flex-wrap gap-2 bg-zinc-900 p-2 rounded-xl border border-white/5 max-w-full">
                {uniqueBrands.map((brand) => (
                  <button 
                    key={brand} 
                    onClick={() => setActiveCategory(brand)} 
                    className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${activeCategory === brand ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'text-zinc-500 hover:text-white'}`}
                  >
                    {brand}
                  </button>
                ))}
              </div>
            </div>
            {loading ? <div className="flex justify-center py-20"><div className="w-10 h-10 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div></div> : error ? <div className="text-center py-20 bg-red-950/20 rounded-[2rem] border border-red-600/30 px-6"><p className="text-red-500 font-black uppercase mb-4 tracking-tighter text-xl">Database Error</p><button onClick={fetchProducts} className="bg-white text-black px-8 py-3 rounded-xl font-black uppercase text-xs">Retry Fetch</button></div> : products.length === 0 ? <div className="text-center py-20 bg-zinc-900/50 rounded-[2rem] border border-white/5 px-6"><p className="text-zinc-500 font-black uppercase tracking-widest mb-6">Store is empty</p><button onClick={seedDatabase} className="bg-red-600 hover:bg-red-500 px-8 py-4 rounded-xl font-black uppercase text-xs shadow-xl shadow-red-600/20 transition">Seed Demo Products</button></div> : <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">{filteredProducts.map(product => <ProductCard key={product.id} product={product} onSelect={(p) => { setSelectedProduct(p); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />)}</div>}
          </section>

          <section id="about" className="py-20 bg-red-600 text-white px-4 text-center">
            <h2 className="text-4xl md:text-6xl font-brand italic uppercase mb-12">How GearOX Works</h2>
            <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8">
              {[
                { step: '01', title: 'Choose Used Brand', desc: 'Browse our authentic pre-loved items.' },
                { step: '02', title: 'Get WhatsApp Video', desc: 'Live verification and price confirmation.' },
                { step: '03', title: 'Pay on Delivery', desc: 'Secure COD across all Pakistan.' }
              ].map((item, idx) => (
                <div key={idx} className="relative p-8 bg-black rounded-3xl border-b-8 border-white/10">
                  <span className="absolute -top-4 -left-4 w-12 h-12 bg-white text-black flex items-center justify-center font-black rounded-xl transform -rotate-12 text-xl">{item.step}</span>
                  <h3 className="text-xl font-black uppercase mb-3 mt-4">{item.title}</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="py-24 max-w-7xl mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8">
              {REVIEWS.map(review => (
                <div key={review.id} className="p-10 bg-zinc-900 border border-white/5 rounded-[2rem] hover:border-red-600/30 transition">
                  <div className="text-red-600 mb-6 flex gap-1">{[...Array(5)].map((_, i) => <span key={i}>★</span>)}</div>
                  <p className="italic text-lg mb-8 text-zinc-300">"{review.comment}"</p>
                  <p className="font-black text-white uppercase tracking-widest text-sm">— {review.user}</p>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {selectedProduct && !showCheckout && (
        <section className="py-20 px-4 max-w-7xl mx-auto min-h-screen">
          <button onClick={() => setSelectedProduct(null)} className="mb-10 flex items-center gap-2 text-zinc-500 font-black uppercase text-xs hover:text-red-500 transition tracking-widest">← Return to Collection</button>
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="sticky top-24">
                <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full aspect-square object-cover rounded-[2.5rem] border border-white/10 shadow-2xl shadow-white/5" />
            </div>
            <div className="flex flex-col pt-4">
              <VideoVerifiedBadge />
              <h1 className="text-6xl md:text-7xl font-brand italic uppercase tracking-tighter mt-6 leading-[0.9]">{selectedProduct.name}</h1>
              <div className="flex items-center gap-4 mt-4">
                <span className="text-2xl font-bold text-zinc-500">{selectedProduct.brand}</span>
                <span className="bg-zinc-800 text-zinc-400 px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-widest">{selectedProduct.condition} Condition</span>
              </div>
              <div className="text-4xl font-black mt-10 text-red-600 tracking-tighter uppercase italic">Price: Message to Ask</div>
              <div className="mt-12 space-y-6">
                <p className="text-zinc-400 text-lg leading-relaxed">{selectedProduct.description}</p>
                <div className="p-8 bg-zinc-900 rounded-[2rem] border-l-8 border-green-500 shadow-xl">
                  <h4 className="text-green-500 font-black uppercase tracking-widest text-sm flex items-center gap-2">🎥 WhatsApp Inquiry</h4>
                  <p className="text-sm text-zinc-300 font-bold mt-2">Confirm current price & get your verification video.</p>
                  <p className="text-xs text-zinc-500 mt-2 leading-relaxed italic">Direct message for the best discounted rate!</p>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4 mt-12">
                <a href={`${WHATSAPP_LINK}?text=Assalam o Alaikum! I'm interested in ${selectedProduct.name}. What is the price and can I see the video?`} target="_blank" className="bg-green-600 text-center py-6 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl hover:bg-green-500 transition active:scale-95">Ask Price on WhatsApp</a>
                <button onClick={() => setShowCheckout(true)} className="bg-white text-black py-6 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl hover:bg-zinc-200 transition active:scale-95">Pre-Order Now</button>
              </div>
            </div>
          </div>
        </section>
      )}

      {showCheckout && (
        <section className="py-20 px-4 max-w-2xl mx-auto min-h-screen">
          {orderComplete ? (
            <div className="text-center py-24 bg-zinc-900 rounded-[3rem] border border-green-500 shadow-2xl animate-in zoom-in duration-300">
              <div className="text-7xl mb-8">✅</div>
              <h2 className="text-5xl font-brand italic uppercase mb-4 tracking-tighter">Order Sent!</h2>
              <p className="text-zinc-400 font-bold mb-10 italic px-10">We have received your pre-order. Redirecting to WhatsApp to confirm the price and video...</p>
              <button onClick={handleBackToStore} className="bg-red-600 px-12 py-5 rounded-2xl font-black uppercase tracking-widest text-xs shadow-lg shadow-red-600/20 active:scale-95 transition">Return to Store</button>
            </div>
          ) : (
            <>
              <button onClick={() => setShowCheckout(false)} className="mb-10 flex items-center gap-2 text-zinc-500 font-black uppercase text-xs tracking-widest hover:text-white transition">← Back</button>
              <form onSubmit={handlePlaceOrder} className="bg-zinc-900 p-10 rounded-[2.5rem] border border-white/5 space-y-8 shadow-2xl">
                <div>
                  <h2 className="text-4xl font-brand italic uppercase tracking-tighter">Pre-Order Details</h2>
                  <p className="text-zinc-500 font-bold uppercase text-[10px] tracking-[0.2em] mt-2">Price will be confirmed on WhatsApp</p>
                </div>
                <div className="space-y-4">
                    <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-black border border-white/10 rounded-2xl px-6 py-5 focus:border-red-600 outline-none transition text-white" placeholder="Full Name" />
                    <input required type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full bg-black border border-white/10 rounded-2xl px-6 py-5 focus:border-red-600 outline-none transition text-white" placeholder="WhatsApp Number (03xxxxxxxxx)" />
                    <input required value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} className="w-full bg-black border border-white/10 rounded-2xl px-6 py-5 focus:border-red-600 outline-none transition text-white" placeholder="City" />
                    <textarea required value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} className="w-full bg-black border border-white/10 rounded-2xl px-6 py-5 focus:border-red-600 outline-none transition h-32 text-white resize-none" placeholder="Full Address for Delivery..." />
                </div>
                <div className="bg-red-600/10 p-6 rounded-2xl border border-red-600/20 text-[10px] text-red-500 font-black uppercase tracking-widest">⚠️ Note: We will confirm the price and send the verification video before dispatching.</div>
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className={`w-full bg-red-600 py-6 rounded-2xl font-brand italic uppercase text-2xl shadow-xl shadow-red-600/20 transition active:scale-[0.97] ${isSubmitting ? 'opacity-50 cursor-not-allowed' : 'hover:bg-red-500'}`}
                >
                  {isSubmitting ? 'Sending Pre-Order...' : `Confirm Pre-Order`}
                </button>
              </form>
            </>
          )}
        </section>
      )}

      <footer className="bg-[#050505] border-t border-white/5 pt-24 pb-12 px-4 mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-20">
            {/* Brand & Credibility */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="font-brand text-6xl text-red-600 italic uppercase leading-none select-none tracking-tighter">GearOX</span>
                <span className="block font-bold text-zinc-500 text-xs tracking-[0.4em] mt-2">CERTIFIED PRE-OWNED ATHLETICS</span>
              </div>
              <p className="text-zinc-400 text-lg font-medium leading-relaxed max-w-md italic">
                The gold standard for pre-loved branded sneakers and caps in Pakistan. Every item is verified by our experts through a mandatory video inspection before it ever leaves our warehouse.
              </p>
              <div className="flex items-center gap-6">
                 <div className="flex flex-col">
                    <span className="text-white font-black text-2xl">99%</span>
                    <span className="text-zinc-600 text-[10px] font-black uppercase tracking-widest">Positive Feedback</span>
                 </div>
                 <div className="w-px h-10 bg-zinc-800"></div>
                 <div className="flex flex-col">
                    <span className="text-white font-black text-2xl">100%</span>
                    <span className="text-zinc-600 text-[10px] font-black uppercase tracking-widest">Authentic Brands</span>
                 </div>
                 <div className="w-px h-10 bg-zinc-800"></div>
                 <div className="flex flex-col">
                    <span className="text-white font-black text-2xl">4.9/5</span>
                    <span className="text-zinc-600 text-[10px] font-black uppercase tracking-widest">Customer Rating</span>
                 </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2 space-y-8">
              <h4 className="font-black uppercase text-[10px] tracking-[0.3em] text-red-600">Company</h4>
              <ul className="space-y-4 text-zinc-400 font-bold text-sm">
                <li><button onClick={() => handleNavigate('All')} className="hover:text-white transition uppercase">Store Collection</button></li>
                <li><button onClick={() => {document.getElementById('about')?.scrollIntoView({behavior:'smooth'})}} className="hover:text-white transition uppercase">Our Process</button></li>
                <li><a href="#" className="hover:text-white transition uppercase">Privacy Policy</a></li>
              </ul>
            </div>

            {/* Support & Ops */}
            <div className="lg:col-span-2 space-y-8">
              <h4 className="font-black uppercase text-[10px] tracking-[0.3em] text-red-600">Support</h4>
              <ul className="space-y-4 text-zinc-400 font-bold text-sm">
                <li><a href={WHATSAPP_LINK} className="hover:text-white transition uppercase">WhatsApp Verification</a></li>
                <li><a href="#" className="hover:text-white transition uppercase">Shipping Info</a></li>
                <li><a href="#" className="hover:text-white transition uppercase">Exchange Policy</a></li>
                <li><a href="#" className="hover:text-white transition uppercase">FAQ</a></li>
              </ul>
            </div>

            {/* Contact Details */}
            <div className="lg:col-span-3 space-y-8">
              <h4 className="font-black uppercase text-[10px] tracking-[0.3em] text-red-600">Reach Out</h4>
              <div className="space-y-6">
                <div>
                  <span className="block text-zinc-600 text-[10px] font-black uppercase tracking-widest mb-1">Direct Line</span>
                  <p className="text-white font-black text-xl tracking-tight">{WHATSAPP_NUMBER}</p>
                </div>
                <div>
                  <span className="block text-zinc-600 text-[10px] font-black uppercase tracking-widest mb-1">Operational Hours</span>
                  <p className="text-zinc-400 font-bold text-sm leading-relaxed">Mon - Sat: 11:00 AM - 10:00 PM</p>
                </div>
                <div>
                  <span className="block text-zinc-600 text-[10px] font-black uppercase tracking-widest mb-1">Warehouse</span>
                  <p className="text-zinc-400 font-bold text-sm leading-relaxed italic">Lahore, Punjab - Online Delivery Only</p>
                </div>
              </div>
            </div>
          </div>

          {/* Legal & Final Trust */}
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex flex-col md:flex-row items-center gap-4">
              <p className="text-zinc-600 text-[10px] font-black uppercase tracking-[0.2em]">
                © {new Date().getFullYear()} GEAROX SPORTS PAKISTAN. ALL RIGHTS RESERVED.
              </p>
              <div className="hidden md:block w-1 h-1 bg-zinc-800 rounded-full"></div>
              <button 
                onClick={() => setShowAdmin(true)} 
                className="text-zinc-700 text-[9px] font-black uppercase tracking-[0.1em] hover:text-red-900 transition-colors"
              >
                STAFF PORTAL
              </button>
            </div>
            <div className="flex items-center gap-4 opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition duration-500">
               <div className="bg-zinc-800 px-3 py-1 rounded text-[8px] font-black">LEOPARDS</div>
               <div className="bg-zinc-800 px-3 py-1 rounded text-[8px] font-black">TRAX</div>
               <div className="bg-zinc-800 px-3 py-1 rounded text-[8px] font-black">TCS</div>
               <div className="bg-zinc-800 px-3 py-1 rounded text-[8px] font-black">M&P</div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
