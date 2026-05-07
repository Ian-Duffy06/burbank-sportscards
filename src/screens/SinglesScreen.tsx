import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { IMAGES } from '../constants';
import { ShoppingCart, ChevronUp, ChevronDown, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type SortType = 'RELEVANT' | 'PRICE' | 'AGE';
type SortDir = 'asc' | 'desc';

export default function SinglesScreen() {
  const navigate = useNavigate();
  const [sort, setSort] = useState<{ type: SortType; dir: SortDir }>({ type: 'RELEVANT', dir: 'desc' });
  const [isSortOpen, setIsSortOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const sortOptions: { id: SortType; label: string }[] = [
    { id: 'RELEVANT', label: 'Most Relevant' },
    { id: 'PRICE', label: 'Price' },
    { id: 'AGE', label: 'Age' },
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

  const items = [
    { title: 'LeBron James', desc: 'Base Silver Holo #23', year: '2023 Panini Prizm', price: '$450.00', grade: 'PSA 10', tag: 'New', img: IMAGES.lebronHolo },
    { title: 'Mickey Mantle', desc: 'Base Reprint #311', year: '1952 Topps', price: '$125.00', grade: 'Raw NM', tag: 'Sale', img: IMAGES.mantle, oldPrice: '$150.00' },
    { title: 'Justin Herbert', desc: 'Field Level Silver #344', year: '2020 Panini Select', price: '$320.00', grade: 'BGS 9.5', img: IMAGES.herbert },
    { title: 'Connor McDavid', desc: 'Young Guns #201', year: '2015 Upper Deck', price: '$850.00', grade: 'Raw EX', img: IMAGES.herbert },
  ];

  const sortedItems = [...items].sort((a, b) => {
    if (sort.type === 'PRICE') {
      const priceA = parseFloat(a.price.replace('$', '').replace(',', ''));
      const priceB = parseFloat(b.price.replace('$', '').replace(',', ''));
      return sort.dir === 'asc' ? priceA - priceB : priceB - priceA;
    }
    if (sort.type === 'RELEVANT') {
      return sort.dir === 'asc' ? (a.tag ? -1 : 1) : (a.tag ? 1 : -1);
    }
    if (sort.type === 'AGE') {
      const yearA = parseInt(a.year.split(' ')[0]) || 0;
      const yearB = parseInt(b.year.split(' ')[0]) || 0;
      return sort.dir === 'asc' ? yearA - yearB : yearB - yearA;
    }
    return 0;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 mb-24 flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Warehouse Singles */}
        <a 
          href="https://marketplace.beckett.com/burbanksportscards_21" 
          target="_blank" 
          rel="noopener noreferrer"
          className="relative w-full h-40 rounded-2xl overflow-hidden bg-white/5 border border-white/10 group transition-all hover:border-brand-red/50 block cursor-pointer"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent z-10" />
          <img src={IMAGES.newArrivalsHero} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 opacity-60" alt="Warehouse Singles" />
          <div className="relative z-20 p-6 flex flex-col justify-center h-full max-w-[200px]">
            <span className="bg-brand-red text-white text-[10px] font-black px-2 py-0.5 rounded tracking-widest uppercase w-max">Featured</span>
            <h2 className="text-2xl font-lexend font-black italic uppercase text-white mt-1 leading-none tracking-tighter">Warehouse Singles</h2>
          </div>
        </a>

        {/* Daily Singles Drop */}
        <div
          onClick={() => navigate('/daily-drop')}
          className="relative w-full h-40 rounded-2xl overflow-hidden bg-white/5 border border-white/10 group transition-all hover:border-brand-red/50 cursor-pointer"
        >
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105 opacity-60"
            style={{ backgroundImage: `url(${IMAGES.newArrivalsHero})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent z-10" />
          <div className="relative z-20 p-6 flex flex-col justify-center h-full max-w-[200px]">
            <h2 className="text-2xl font-lexend font-black italic uppercase text-white mt-1 leading-none tracking-tighter">Daily Singles Drop</h2>
            <p className="text-on-surface-variant text-[10px] mt-2 font-bold uppercase tracking-widest opacity-80">Discover the latest singles, dropped daily just for you.</p>
          </div>
        </div>
      </div>

      {/* Baseball Section */}
      <section className="flex flex-col gap-4">
        <div className="flex justify-between items-end px-1">
          <div className="flex flex-col gap-1">
            <h3 className="text-2xl font-lexend font-black italic uppercase tracking-tighter text-white">Baseball</h3>
            <div className="h-1 w-12 bg-brand-red rounded-full" />
          </div>
          <button className="text-brand-red text-xs font-black uppercase tracking-widest hover:underline transition-all">
            View All
          </button>
        </div>
        
        <div className="flex overflow-x-auto gap-4 pb-4 no-scrollbar -mx-1 px-1 snap-x">
          {Array.from({ length: 10 }).map((_, i) => {
            const item = items[i % items.length];
            return (
              <article key={i} className="shrink-0 w-40 snap-start group bg-surface-low rounded-xl overflow-hidden flex flex-col border border-white/5 hover:border-brand-red/30 transition-all duration-500 shadow-2xl hover:-translate-y-1">
                <div className="relative aspect-[3/4] w-full bg-black/40 p-2 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                  <img src={item.img} alt={item.title} className="w-full h-full object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)] group-hover:scale-105 transition-transform duration-700 relative z-20" />
                  
                  <div className="absolute top-2 left-2 flex flex-col gap-1 z-30">
                    <span className="bg-surface-high/80 backdrop-blur-md text-white text-[7px] font-black px-1.5 py-0.5 rounded border border-white/10 uppercase tracking-[0.15em]">
                      {i % 2 === 0 ? 'PSA 10' : 'Raw NM'}
                    </span>
                  </div>
                </div>
                
                <div className="p-3 flex flex-col flex-1 gap-2 bg-surface-low">
                  <div className="flex flex-col">
                    <span className="text-[8px] text-brand-red font-black uppercase tracking-[0.2em]">2024 Topps</span>
                    <h4 className="font-lexend font-black italic uppercase text-xs leading-tight text-white mt-0.5 group-hover:text-brand-red transition-colors min-h-[1.5rem] line-clamp-2">Baseball Star {i + 1}</h4>
                    <p className="text-[9px] text-neutral-500 font-bold tracking-tight mt-0.5 opacity-80">Rookie Card #{7 + i}</p>
                  </div>
                  
                  <div className="flex items-end justify-between mt-auto pt-2 border-t border-white/5">
                    <div className="flex flex-col">
                      <span className="text-white font-black text-base tracking-tighter leading-none">${(25.00 + i * 2.5).toFixed(2)}</span>
                    </div>
                    <button className="bg-brand-red hover:bg-brand-red/80 text-white p-1.5 rounded-lg transition-all active:scale-90 shadow-lg shadow-brand-red/20 group/btn">
                      <ShoppingCart size={14} strokeWidth={2.5} className="group-hover/btn:scale-110 transition-transform" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Basketball Section */}
      <section className="flex flex-col gap-4">
        <div className="flex justify-between items-end px-1">
          <div className="flex flex-col gap-1">
            <h3 className="text-2xl font-lexend font-black italic uppercase tracking-tighter text-white">Basketball</h3>
            <div className="h-1 w-12 bg-brand-red rounded-full" />
          </div>
          <button className="text-brand-red text-xs font-black uppercase tracking-widest hover:underline transition-all">
            View All
          </button>
        </div>
        
        <div className="flex overflow-x-auto gap-4 pb-4 no-scrollbar -mx-1 px-1 snap-x">
          {Array.from({ length: 10 }).map((_, i) => {
            const item = items[i % items.length];
            return (
              <article key={i} className="shrink-0 w-40 snap-start group bg-surface-low rounded-xl overflow-hidden flex flex-col border border-white/5 hover:border-brand-red/30 transition-all duration-500 shadow-2xl hover:-translate-y-1">
                <div className="relative aspect-[3/4] w-full bg-black/40 p-2 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                  <img src={item.img} alt={item.title} className="w-full h-full object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)] group-hover:scale-105 transition-transform duration-700 relative z-20" />
                  
                  <div className="absolute top-2 left-2 flex flex-col gap-1 z-30">
                    <span className="bg-surface-high/80 backdrop-blur-md text-white text-[7px] font-black px-1.5 py-0.5 rounded border border-white/10 uppercase tracking-[0.15em]">
                      {i % 3 === 0 ? 'BGS 9.5' : 'PSA 10'}
                    </span>
                  </div>
                </div>
                
                <div className="p-3 flex flex-col flex-1 gap-2 bg-surface-low">
                  <div className="flex flex-col">
                    <span className="text-[8px] text-brand-red font-black uppercase tracking-[0.2em]">2023 Panini</span>
                    <h4 className="font-lexend font-black italic uppercase text-xs leading-tight text-white mt-0.5 group-hover:text-brand-red transition-colors min-h-[1.5rem] line-clamp-2">Basketball Star {i + 1}</h4>
                    <p className="text-[9px] text-neutral-500 font-bold tracking-tight mt-0.5 opacity-80">Silver Prizm #{12 + i}</p>
                  </div>
                  
                  <div className="flex items-end justify-between mt-auto pt-2 border-t border-white/5">
                    <div className="flex flex-col">
                      <span className="text-white font-black text-base tracking-tighter leading-none">${(45.00 + i * 15.00).toFixed(2)}</span>
                    </div>
                    <button className="bg-brand-red hover:bg-brand-red/80 text-white p-1.5 rounded-lg transition-all active:scale-90 shadow-lg shadow-brand-red/20 group/btn">
                      <ShoppingCart size={14} strokeWidth={2.5} className="group-hover/btn:scale-110 transition-transform" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Football Section */}
      <section className="flex flex-col gap-4">
        <div className="flex justify-between items-end px-1">
          <div className="flex flex-col gap-1">
            <h3 className="text-2xl font-lexend font-black italic uppercase tracking-tighter text-white">Football</h3>
            <div className="h-1 w-12 bg-brand-red rounded-full" />
          </div>
          <button className="text-brand-red text-xs font-black uppercase tracking-widest hover:underline transition-all">
            View All
          </button>
        </div>
        
        <div className="flex overflow-x-auto gap-4 pb-4 no-scrollbar -mx-1 px-1 snap-x">
          {Array.from({ length: 10 }).map((_, i) => {
            const item = items[i % items.length];
            return (
              <article key={i} className="shrink-0 w-40 snap-start group bg-surface-low rounded-xl overflow-hidden flex flex-col border border-white/5 hover:border-brand-red/30 transition-all duration-500 shadow-2xl hover:-translate-y-1">
                <div className="relative aspect-[3/4] w-full bg-black/40 p-2 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                  <img src={item.img} alt={item.title} className="w-full h-full object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)] group-hover:scale-105 transition-transform duration-700 relative z-20" />
                  
                  <div className="absolute top-2 left-2 flex flex-col gap-1 z-30">
                    <span className="bg-surface-high/80 backdrop-blur-md text-white text-[7px] font-black px-1.5 py-0.5 rounded border border-white/10 uppercase tracking-[0.15em]">
                      {i % 2 === 0 ? 'PSA 10' : 'BGS 9.5'}
                    </span>
                  </div>
                </div>
                
                <div className="p-3 flex flex-col flex-1 gap-2 bg-surface-low">
                  <div className="flex flex-col">
                    <span className="text-[8px] text-brand-red font-black uppercase tracking-[0.2em]">2023 Panini Prizm</span>
                    <h4 className="font-lexend font-black italic uppercase text-xs leading-tight text-white mt-0.5 group-hover:text-brand-red transition-colors min-h-[1.5rem] line-clamp-2">Football Star {i + 1}</h4>
                    <p className="text-[9px] text-neutral-500 font-bold tracking-tight mt-0.5 opacity-80">Silver Prizm #{20 + i}</p>
                  </div>
                  
                  <div className="flex items-end justify-between mt-auto pt-2 border-t border-white/5">
                    <div className="flex flex-col">
                      <span className="text-white font-black text-base tracking-tighter leading-none">${(35.00 + i * 12.00).toFixed(2)}</span>
                    </div>
                    <button className="bg-brand-red hover:bg-brand-red/80 text-white p-1.5 rounded-lg transition-all active:scale-90 shadow-lg shadow-brand-red/20 group/btn">
                      <ShoppingCart size={14} strokeWidth={2.5} className="group-hover/btn:scale-110 transition-transform" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Pokemon Section */}
      <section className="flex flex-col gap-4">
        <div className="flex justify-between items-end px-1">
          <div className="flex flex-col gap-1">
            <h3 className="text-2xl font-lexend font-black italic uppercase tracking-tighter text-white">Pokemon</h3>
            <div className="h-1 w-12 bg-brand-red rounded-full" />
          </div>
          <button className="text-brand-red text-xs font-black uppercase tracking-widest hover:underline transition-all">
            View All
          </button>
        </div>
        
        <div className="flex overflow-x-auto gap-4 pb-4 no-scrollbar -mx-1 px-1 snap-x">
          {Array.from({ length: 10 }).map((_, i) => {
            const item = items[i % items.length];
            return (
              <article key={i} className="shrink-0 w-40 snap-start group bg-surface-low rounded-xl overflow-hidden flex flex-col border border-white/5 hover:border-brand-red/30 transition-all duration-500 shadow-2xl hover:-translate-y-1">
                <div className="relative aspect-[3/4] w-full bg-black/40 p-2 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                  <img src={item.img} alt={item.title} className="w-full h-full object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)] group-hover:scale-105 transition-transform duration-700 relative z-20" />
                  
                  <div className="absolute top-2 left-2 flex flex-col gap-1 z-30">
                    <span className="bg-surface-high/80 backdrop-blur-md text-white text-[7px] font-black px-1.5 py-0.5 rounded border border-white/10 uppercase tracking-[0.15em]">
                      {i % 2 === 0 ? 'PSA 10' : 'CGC 10'}
                    </span>
                  </div>
                </div>
                
                <div className="p-3 flex flex-col flex-1 gap-2 bg-surface-low">
                  <div className="flex flex-col">
                    <span className="text-[8px] text-brand-red font-black uppercase tracking-[0.2em]">2024 Scarlet & Violet</span>
                    <h4 className="font-lexend font-black italic uppercase text-xs leading-tight text-white mt-0.5 group-hover:text-brand-red transition-colors min-h-[1.5rem] line-clamp-2">Pokemon Star {i + 1}</h4>
                    <p className="text-[9px] text-neutral-500 font-bold tracking-tight mt-0.5 opacity-80">Full Art Rare #{100 + i}</p>
                  </div>
                  
                  <div className="flex items-end justify-between mt-auto pt-2 border-t border-white/5">
                    <div className="flex flex-col">
                      <span className="text-white font-black text-base tracking-tighter leading-none">${(50.00 + i * 20.00).toFixed(2)}</span>
                    </div>
                    <button className="bg-brand-red hover:bg-brand-red/80 text-white p-1.5 rounded-lg transition-all active:scale-90 shadow-lg shadow-brand-red/20 group/btn">
                      <ShoppingCart size={14} strokeWidth={2.5} className="group-hover/btn:scale-110 transition-transform" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* One Piece Section */}
      <section className="flex flex-col gap-4">
        <div className="flex justify-between items-end px-1">
          <div className="flex flex-col gap-1">
            <h3 className="text-2xl font-lexend font-black italic uppercase tracking-tighter text-white">One Piece</h3>
            <div className="h-1 w-12 bg-brand-red rounded-full" />
          </div>
          <button className="text-brand-red text-xs font-black uppercase tracking-widest hover:underline transition-all">
            View All
          </button>
        </div>
        
        <div className="flex overflow-x-auto gap-4 pb-4 no-scrollbar -mx-1 px-1 snap-x">
          {Array.from({ length: 10 }).map((_, i) => {
            const item = items[i % items.length];
            return (
              <article key={i} className="shrink-0 w-40 snap-start group bg-surface-low rounded-xl overflow-hidden flex flex-col border border-white/5 hover:border-brand-red/30 transition-all duration-500 shadow-2xl hover:-translate-y-1">
                <div className="relative aspect-[3/4] w-full bg-black/40 p-2 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                  <img src={item.img} alt={item.title} className="w-full h-full object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)] group-hover:scale-105 transition-transform duration-700 relative z-20" />
                  
                  <div className="absolute top-2 left-2 flex flex-col gap-1 z-30">
                    <span className="bg-surface-high/80 backdrop-blur-md text-white text-[7px] font-black px-1.5 py-0.5 rounded border border-white/10 uppercase tracking-[0.15em]">
                      {i % 2 === 0 ? 'PSA 10' : 'Raw NM'}
                    </span>
                  </div>
                </div>
                
                <div className="p-3 flex flex-col flex-1 gap-2 bg-surface-low">
                  <div className="flex flex-col">
                    <span className="text-[8px] text-brand-red font-black uppercase tracking-[0.2em]">2024 Romance Dawn</span>
                    <h4 className="font-lexend font-black italic uppercase text-xs leading-tight text-white mt-0.5 group-hover:text-brand-red transition-colors min-h-[1.5rem] line-clamp-2">One Piece Star {i + 1}</h4>
                    <p className="text-[9px] text-neutral-500 font-bold tracking-tight mt-0.5 opacity-80">Parallel Rare #{5 + i}</p>
                  </div>
                  
                  <div className="flex items-end justify-between mt-auto pt-2 border-t border-white/5">
                    <div className="flex flex-col">
                      <span className="text-white font-black text-base tracking-tighter leading-none">${(40.00 + i * 25.00).toFixed(2)}</span>
                    </div>
                    <button className="bg-brand-red hover:bg-brand-red/80 text-white p-1.5 rounded-lg transition-all active:scale-90 shadow-lg shadow-brand-red/20 group/btn">
                      <ShoppingCart size={14} strokeWidth={2.5} className="group-hover/btn:scale-110 transition-transform" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
