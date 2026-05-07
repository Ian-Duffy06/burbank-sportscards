import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type SortType = 'NEWEST' | 'BEST_SELLING' | 'PRICE';
type SortDir = 'asc' | 'desc';

export default function DailyDropScreen() {
  const navigate = useNavigate();
  const [sort, setSort] = useState<{ type: SortType; dir: SortDir }>({ type: 'NEWEST', dir: 'desc' });
  const [isSortOpen, setIsSortOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const sortOptions: { id: SortType; label: string }[] = [
    { id: 'NEWEST', label: 'Newest' },
    { id: 'BEST_SELLING', label: 'Best Selling' },
    { id: 'PRICE', label: 'Price' },
  ];

  const handleSortClick = (type: SortType) => {
    if (sort.type === type) {
      setSort(prev => ({ ...prev, dir: prev.dir === 'asc' ? 'desc' : 'asc' }));
    } else {
      setSort({ type, dir: 'desc' });
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsSortOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Re-using the same mock data for consistency
  const items = [
    { title: 'Oladipo Red Prizm', price: '$420.00', year: '2023', desc: 'Panini Prizm #14', img: 'https://images.tcdb.com/i/cache/S/339446-600.jpg', id: 1 },
    { title: 'Shohei Ohtani Blue', price: '$1,250.00', year: '2024', desc: 'Topps Chrome #SH-1', img: 'https://i.ebayimg.com/images/g/vGMAAOSw6n5mSR90/s-l1600.jpg', id: 2 },
    { title: 'Luka Doncic Kaboom', price: '$3,800.00', year: '2022', desc: 'Crowned Series #K-4', img: 'https://i.ebayimg.com/images/g/p7YAAOSwfOlkz~8P/s-l1200.webp', id: 3 },
    { title: 'Wemby Silver Prizm', price: '$550.00', year: '2024', desc: 'Prizm Basketball #1', img: 'https://i.ebayimg.com/images/g/v5UAAOSw2Zdl~4m5/s-l1600.webp', id: 4 },
  ];

  const sortedItems = [...items].sort((a, b) => {
    if (sort.type === 'PRICE') {
      const priceA = parseFloat(a.price.replace('$', '').replace(',', ''));
      const priceB = parseFloat(b.price.replace('$', '').replace(',', ''));
      return sort.dir === 'asc' ? priceA - priceB : priceB - priceA;
    }
    if (sort.type === 'NEWEST') {
      return sort.dir === 'asc' ? a.id - b.id : b.id - a.id;
    }
    // Best selling mock
    return sort.dir === 'asc' ? a.id % 2 - b.id % 2 : b.id % 2 - a.id % 2;
  });

  return (
    <div className="flex flex-col gap-4 animate-in slide-in-from-right-4 duration-500 max-w-7xl mx-auto px-4 pt-1 pb-4 mb-24">
      <div className="flex justify-end items-center px-2 pt-2">
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsSortOpen(!isSortOpen)}
            className="flex flex-col items-end group transition-all"
          >
            <span className="text-[10px] text-neutral-500 font-black uppercase tracking-[0.3em] leading-none mb-1.5 group-hover:text-neutral-400 transition-colors">Sort by</span>
            <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full hover:bg-white/10 transition-colors">
              <span className="text-white text-[10px] font-black uppercase tracking-widest leading-none">
                {sortOptions.find(o => o.id === sort.type)?.label}
              </span>
              {sort.dir === 'asc' ? (
                <ChevronUp size={12} strokeWidth={3} className="text-brand-red" />
              ) : (
                <ChevronDown size={12} strokeWidth={3} className="text-brand-red" />
              )}
            </div>
          </button>
          <AnimatePresence>
            {isSortOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                className="absolute right-0 top-full mt-2 w-48 bg-surface-low border border-white/10 rounded-2xl shadow-2xl z-[100] overflow-hidden backdrop-blur-xl"
              >
                <div className="p-2 flex flex-col gap-1">
                  {sortOptions.map((option) => {
                    const isSelected = sort.type === option.id;
                    return (
                      <button
                        key={option.id}
                        onClick={() => {
                          handleSortClick(option.id);
                          setIsSortOpen(false);
                        }}
                        className={`
                          flex items-center justify-between w-full px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.15em] transition-all
                          ${isSelected
                            ? 'bg-brand-red text-white shadow-xl shadow-brand-red/20'
                            : 'text-neutral-400 hover:bg-white/5 hover:text-white'
                          }
                        `}
                      >
                        <span>{option.label}</span>
                        <div className="flex items-center text-white/50">
                          {isSelected && (
                            sort.dir === 'asc' ? <ChevronUp size={14} strokeWidth={3} /> : <ChevronDown size={14} strokeWidth={3} />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 pb-12">
        {sortedItems.map((item, i) => (
          <motion.article 
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-surface-low rounded-2xl overflow-hidden flex flex-col border border-white/5 hover:border-brand-red/30 transition-all active:scale-[0.98] group"
          >
            <div className="relative aspect-[3/4] w-full bg-surface-lowest p-4">
              <img 
                src={item.img} 
                alt={item.title} 
                className="w-full h-full object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] group-hover:scale-105 transition-transform duration-500" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 left-3">
                <span className="bg-brand-red text-white text-[9px] font-black px-2 py-1 rounded shadow-lg tracking-[0.1em] uppercase">DROP</span>
              </div>
            </div>
            <div className="p-4 flex flex-col flex-1 gap-2 bg-gradient-to-b from-surface-high/20 to-transparent">
              <div className="flex flex-col">
                <span className="text-[10px] text-brand-red font-black uppercase tracking-widest leading-none">{item.year}</span>
                <h4 className="font-bold text-base leading-tight text-white mt-1.5 line-clamp-2">{item.title}</h4>
                <p className="text-[10px] text-neutral-500 font-bold truncate mt-0.5 uppercase tracking-wide">{item.desc}</p>
              </div>
              <div className="flex items-center justify-between mt-auto pt-3 border-t border-white/5">
                <span className="text-white font-black text-lg tracking-tight">{item.price}</span>
                <button className="bg-white/5 hover:bg-brand-red text-white p-2.5 rounded-xl transition-all shadow-lg active:scale-95 group-hover:bg-brand-red/80">
                  <ShoppingCart size={16} />
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
