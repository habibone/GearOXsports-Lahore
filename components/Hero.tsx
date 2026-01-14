
import React, { useState, useEffect } from 'react';
import { WHATSAPP_LINK, PRODUCTS } from '../constants';

interface HeroProps {
  onShopClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onShopClick }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderImages = PRODUCTS.map(p => p.image);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [sliderImages.length]);

  return (
    <div className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-black pt-20 pb-16 px-4">
      {/* Background elements for streetwear vibe */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-10 pointer-events-none overflow-hidden">
          <span className="absolute top-20 left-10 font-brand text-[10rem] text-white/10 rotate-[-15deg] select-none uppercase">Authentic</span>
          <span className="absolute bottom-20 right-10 font-brand text-[10rem] text-red-600/10 rotate-[10deg] select-none uppercase">Pre-Loved</span>
        </div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-600/10 blur-[150px] rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/5 blur-[120px] rounded-full"></div>
      </div>
      
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Content Column */}
          <div className="lg:col-span-7 text-left">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-lg mb-6 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)]"></span>
              <span className="text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] text-zinc-300">
                Pakistan's Most Trusted Used Branded Store
              </span>
            </div>

            <h1 className="font-brand text-6xl md:text-8xl lg:text-[7.5rem] uppercase italic leading-[0.85] tracking-tighter mb-6">
              BRANDED. <br />
              <span className="text-red-600">USED ONLY.</span>
            </h1>

            <p className="text-xl md:text-2xl text-zinc-400 font-bold mb-10 max-w-xl leading-tight">
              100% Original <span className="text-white">Used Branded</span> Shoes & Caps. <br className="hidden sm:block" />
              Guaranteed Authentic. No Fakes. See <span className="text-white italic underline decoration-red-600">Live Video</span> before you pay.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                className="group relative overflow-hidden bg-green-600 px-8 py-5 rounded-xl transition-all hover:bg-green-500 active:scale-95 shadow-[0_10px_20px_rgba(22,163,74,0.3)]"
              >
                <div className="relative z-10 flex items-center justify-center gap-3">
                  <span className="font-black text-lg uppercase tracking-wider">Request Live Video</span>
                  <svg className="w-6 h-6 animate-bounce-x" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                </div>
              </a>
              <button 
                onClick={onShopClick}
                className="px-8 py-5 border-2 border-white rounded-xl font-black uppercase text-lg hover:bg-white hover:text-black transition-all active:scale-95"
              >
                Shop Used Branded
              </button>
            </div>
            
            <div className="mt-10 flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-black bg-zinc-800 flex items-center justify-center text-[10px] font-bold text-zinc-400">OX</div>
                ))}
              </div>
              <div className="text-zinc-500 text-sm font-bold uppercase tracking-widest">
                Selling Real Used <br /> Brands Since 2020
              </div>
            </div>
          </div>

          {/* Right Visual Column - Image Slider */}
          <div className="lg:col-span-5 relative hidden lg:block">
            <div className="relative z-10 w-full aspect-[4/5] bg-zinc-900 rounded-[2rem] border border-white/10 overflow-hidden transform rotate-3 hover:rotate-0 transition-transform duration-500 shadow-2xl">
               {sliderImages.map((img, idx) => (
                 <div 
                   key={idx}
                   className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                 >
                   <img 
                     src={img} 
                     className={`w-full h-full object-cover transition-transform duration-[4000ms] ease-linear ${idx === currentSlide ? 'scale-110' : 'scale-100'}`} 
                     alt={`Premium Item ${idx + 1}`}
                   />
                 </div>
               ))}
               <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-20"></div>
               
               {/* Slider Progress Indicators */}
               <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex gap-2">
                 {sliderImages.map((_, idx) => (
                   <button 
                     key={idx}
                     onClick={() => setCurrentSlide(idx)}
                     className={`h-1 rounded-full transition-all duration-300 ${idx === currentSlide ? 'w-8 bg-red-600' : 'w-2 bg-white/30'}`}
                   />
                 ))}
               </div>

               {/* Video Overlay Simulation */}
               <div className="absolute bottom-16 left-6 right-6 p-4 bg-white/5 backdrop-blur-md rounded-2xl border border-white/20 z-30">
                  <div className="flex items-center gap-3 mb-1">
                    <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center animate-pulse">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    </div>
                    <span className="text-xs font-black uppercase tracking-tighter">Live Video Verification</span>
                  </div>
               </div>
            </div>
            
            {/* Price Tag Floating */}
            <div className="absolute -top-6 -right-6 z-40 bg-red-600 px-6 py-4 rounded-2xl shadow-2xl transform -rotate-12">
               <span className="block text-[10px] font-black uppercase opacity-70">Authentic Branded</span>
               <span className="block text-3xl font-black uppercase tracking-tight italic">50% DISCOUNT</span>
               <span className="block text-[8px] font-bold text-black bg-white mt-1 px-1 rounded text-center">LIMITED USED STOCK</span>
            </div>
            
            <div className="absolute -bottom-10 -left-10 w-40 h-40 border-2 border-red-600/30 rounded-full animate-pulse pointer-events-none z-0"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
