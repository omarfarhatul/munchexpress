import React from 'react';
import { Star, Clock, Bike, Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils';

import { VendorCardProps } from '../../types';

export const VendorCard: React.FC<VendorCardProps> = ({
  id,
  name,
  rating,
  ratingCount,
  deliveryFee,
  deliveryTime,
  bannerUrl,
  categories,
  isSuperVendor,
  offers,
}) => {
  const [isLiked, setIsLiked] = React.useState(false);

  return (
    <Link to={`/vendor/${id}`}>
      <motion.div 
        whileHover={{ y: -4 }}
        className="group cursor-pointer bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-all h-full flex flex-col"
      >
        <div className="relative h-44 bg-gray-100 overflow-hidden shrink-0">
          <img 
            src={bannerUrl} 
            alt={name} 
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          
          <button 
            className={cn(
              "absolute top-3 right-3 transition-all drop-shadow-md hover:scale-110 active:scale-90",
              isLiked ? "text-[#E21B70]" : "text-white hover:text-[#E21B70]"
            )}
            onClick={(e) => { 
              e.preventDefault(); 
              e.stopPropagation();
              setIsLiked(!isLiked);
            }}
          >
            <Heart className={cn("w-5 h-5", isLiked && "fill-[#E21B70]")} />
          </button>

          {offers && offers.length > 0 && (
            <div className="absolute top-3 left-3 bg-[#E21B70] text-white text-[10px] px-2 py-1 rounded font-bold shadow-sm uppercase tracking-tighter">
              {offers[0].includes('off') ? offers[0] : `Special Offer`}
            </div>
          )}

          {isSuperVendor && (
            <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur text-[#E21B70] text-[10px] px-2 py-1 rounded font-bold border border-[#E21B70]/10 shadow-sm uppercase tracking-tighter">
              Super Choice
            </div>
          )}
        </div>

        <div className="p-4 flex flex-col flex-1">
          <div className="flex justify-between items-start mb-1">
            <h3 className="font-bold text-lg text-gray-900 group-hover:text-[#E21B70] transition-colors truncate pr-2">{name}</h3>
            <div className="flex items-center gap-1 text-sm font-bold bg-yellow-50 text-yellow-700 px-1.5 py-0.5 rounded border border-yellow-100 shrink-0">
              <Star className="w-3.5 h-3.5 fill-yellow-500 text-yellow-500" />
              <span>{rating}</span>
            </div>
          </div>
          
          <p className="text-xs text-gray-400 mb-4 line-clamp-1">
            {categories.join(' • ')}
          </p>

          <div className="flex items-center gap-4 text-[11px] font-bold text-gray-600 border-t border-gray-50 pt-3 mt-auto">
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#E21B70]" />
              <span>{deliveryTime}</span>
            </div>
            <div className="w-px h-3 bg-gray-200"></div>
            <div className="flex items-center gap-1.5">
              <Bike className="w-3.5 h-3.5 text-[#E21B70]" />
              <span>{deliveryFee === 0 ? 'Free Delivery' : `৳ ${deliveryFee}`}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default VendorCard;


