
import React from 'react';
import { Product } from '../types';
import { WHATSAPP_LINK } from '../constants';
import VideoVerifiedBadge from './VideoVerifiedBadge';

interface ProductCardProps {
  product: Product;
  onSelect: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onSelect }) => {
  return (
    <div 
      className="bg-zinc-900 border border-white/5 rounded-2xl overflow-hidden group cursor-pointer transition-all hover:border-red-600/50 hover:shadow-[0_0_20px_rgba(220,38,38,0.15)]"
      onClick={() => onSelect(product)}
    >
      <div className="relative aspect-square overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          <span className="bg-red-600 text-white text-[10px] font-black px-2 py-1 rounded uppercase">
            {product.condition} Condition
          </span>
          <VideoVerifiedBadge />
        </div>
      </div>
      
      <div className="p-4">
        <p className="text-zinc-400 text-xs font-bold uppercase tracking-widest">{product.brand}</p>
        <h3 className="text-lg font-bold truncate mt-1">{product.name}</h3>
        <p className="text-2xl font-black text-red-500 mt-2">Rs. {product.price.toLocaleString()}</p>
        
        <div className="grid grid-cols-2 gap-2 mt-4">
          <button 
            onClick={(e) => {
                e.stopPropagation();
                window.open(WHATSAPP_LINK + `?text=I'm interested in ${product.name}. Can I see the video?`, '_blank');
            }}
            className="text-[10px] font-bold py-2 border border-green-500 text-green-500 rounded uppercase hover:bg-green-500 hover:text-black transition"
          >
            Request Video
          </button>
          <button 
            onClick={() => onSelect(product)}
            className="text-[10px] font-bold py-2 bg-white text-black rounded uppercase hover:bg-zinc-200 transition"
          >
            Order COD
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
