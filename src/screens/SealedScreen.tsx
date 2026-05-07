import { IMAGES } from '../constants';
import { ShoppingCart, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function SealedScreen() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-4 mb-24 flex flex-col gap-8 animate-in fade-in duration-500">
      {/* Banner */}
      <Link to="/new-sealed" className="block group cursor-pointer relative overflow-hidden rounded-xl border border-white/10 bg-surface-lowest transition-all hover:border-brand-red/30 p-6 min-h-[160px] flex flex-col justify-center">
        <div className="relative z-10">
          <span className="bg-brand-red text-white text-[10px] font-bold px-2 py-0.5 uppercase rounded-full tracking-widest shadow-lg">
            Just Arrived
          </span>
          <h2 className="text-3xl font-bold italic uppercase text-white mt-2 leading-none">New Sealed Releases</h2>
          <p className="text-on-surface-variant text-xs uppercase font-bold tracking-tight mt-2 flex items-center gap-1">
            Explore Latest Drops <ChevronRight size={14} className="text-brand-red" />
          </p>
        </div>
        {/* Background visual element */}
        <div className="absolute right-0 top-0 w-1/3 h-full overflow-hidden opacity-30 select-none pointer-events-none grayscale">
          <img src={IMAGES.supplies} alt="Banner background" className="w-full h-full object-cover scale-150 rotate-12" />
        </div>
      </Link>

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
          {Array.from({ length: 10 }).map((_, i) => (
            <article key={i} className="shrink-0 w-40 snap-start group bg-surface-low rounded-xl overflow-hidden flex flex-col border border-white/5 hover:border-brand-red/30 transition-all duration-500 shadow-2xl hover:-translate-y-1">
              <div className="relative aspect-[3/4] w-full bg-black/40 p-2 overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-tr from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                <img src={IMAGES.supplies} alt="Sealed Box" className="w-full h-full object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)] group-hover:scale-105 transition-transform duration-700 relative z-20" />
                
                <div className="absolute top-2 left-2 flex flex-col gap-1 z-30">
                  <span className="bg-brand-red text-white text-[7px] font-black px-1.5 py-0.5 rounded border border-white/10 uppercase tracking-[0.15em]">
                    NEW
                  </span>
                </div>
              </div>
              
              <div className="p-3 flex flex-col flex-1 gap-2 bg-surface-low">
                <div className="flex flex-col">
                  <span className="text-[8px] text-brand-red font-black uppercase tracking-[0.2em]">2024 Topps</span>
                  <h4 className="font-lexend font-black italic uppercase text-xs leading-tight text-white mt-0.5 group-hover:text-brand-red transition-colors min-h-[1.5rem] line-clamp-2">Series 1 Hobby Box</h4>
                  <p className="text-[9px] text-neutral-500 font-bold tracking-tight mt-0.5 opacity-80">24 Packs Per Box</p>
                </div>
                
                <div className="flex items-end justify-between mt-auto pt-2 border-t border-white/5">
                  <div className="flex flex-col">
                    <span className="text-white font-black text-base tracking-tighter leading-none">${(89.00 + i * 5.00).toFixed(2)}</span>
                  </div>
                  <button className="bg-brand-red hover:bg-brand-red/80 text-white p-1.5 rounded-lg transition-all active:scale-90 shadow-lg shadow-brand-red/20 group/btn">
                    <ShoppingCart size={14} strokeWidth={2.5} className="group-hover/btn:scale-110 transition-transform" />
                  </button>
                </div>
              </div>
            </article>
          ))}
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
          {Array.from({ length: 10 }).map((_, i) => (
            <article key={i} className="shrink-0 w-40 snap-start group bg-surface-low rounded-xl overflow-hidden flex flex-col border border-white/5 hover:border-brand-red/30 transition-all duration-500 shadow-2xl hover:-translate-y-1">
              <div className="relative aspect-[3/4] w-full bg-black/40 p-2 overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-tr from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                <img src={IMAGES.supplies} alt="Sealed Box" className="w-full h-full object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)] group-hover:scale-105 transition-transform duration-700 relative z-20" />
                
                <div className="absolute top-2 left-2 flex flex-col gap-1 z-30">
                  <span className="bg-neutral-600 text-white text-[7px] font-black px-1.5 py-0.5 rounded border border-white/10 uppercase tracking-[0.15em]">
                    Hobby
                  </span>
                </div>
              </div>
              
              <div className="p-3 flex flex-col flex-1 gap-2 bg-surface-low">
                <div className="flex flex-col">
                  <span className="text-[8px] text-brand-red font-black uppercase tracking-[0.2em]">2023-24 Panini</span>
                  <h4 className="font-lexend font-black italic uppercase text-xs leading-tight text-white mt-0.5 group-hover:text-brand-red transition-colors min-h-[1.5rem] line-clamp-2">Prizm Basketball Box</h4>
                  <p className="text-[9px] text-neutral-500 font-bold tracking-tight mt-0.5 opacity-80">12 Packs • 12 Cards</p>
                </div>
                
                <div className="flex items-end justify-between mt-auto pt-2 border-t border-white/5">
                  <div className="flex flex-col">
                    <span className="text-white font-black text-base tracking-tighter leading-none">${(950.00 + i * 25.00).toFixed(2)}</span>
                  </div>
                  <button className="bg-brand-red hover:bg-brand-red/80 text-white p-1.5 rounded-lg transition-all active:scale-90 shadow-lg shadow-brand-red/20 group/btn">
                    <ShoppingCart size={14} strokeWidth={2.5} className="group-hover/btn:scale-110 transition-transform" />
                  </button>
                </div>
              </div>
            </article>
          ))}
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
          {Array.from({ length: 10 }).map((_, i) => (
            <article key={i} className="shrink-0 w-40 snap-start group bg-surface-low rounded-xl overflow-hidden flex flex-col border border-white/5 hover:border-brand-red/30 transition-all duration-500 shadow-2xl hover:-translate-y-1">
              <div className="relative aspect-[3/4] w-full bg-black/40 p-2 overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-tr from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                <img src={IMAGES.supplies} alt="Sealed Box" className="w-full h-full object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)] group-hover:scale-105 transition-transform duration-700 relative z-20" />
                
                <div className="absolute top-2 left-2 flex flex-col gap-1 z-30">
                  <span className="bg-yellow-500 text-black text-[7px] font-black px-1.5 py-0.5 rounded border border-white/10 uppercase tracking-[0.15em]">
                    FOTL
                  </span>
                </div>
              </div>
              
              <div className="p-3 flex flex-col flex-1 gap-2 bg-surface-low">
                <div className="flex flex-col">
                  <span className="text-[8px] text-brand-red font-black uppercase tracking-[0.2em]">2023 Panini</span>
                  <h4 className="font-lexend font-black italic uppercase text-xs leading-tight text-white mt-0.5 group-hover:text-brand-red transition-colors min-h-[1.5rem] line-clamp-2">Optic Football Box</h4>
                  <p className="text-[9px] text-neutral-500 font-bold tracking-tight mt-0.5 opacity-80">20 Packs • 4 Cards</p>
                </div>
                
                <div className="flex items-end justify-between mt-auto pt-2 border-t border-white/5">
                  <div className="flex flex-col">
                    <span className="text-white font-black text-base tracking-tighter leading-none">${(450.00 + i * 20.00).toFixed(2)}</span>
                  </div>
                  <button className="bg-brand-red hover:bg-brand-red/80 text-white p-1.5 rounded-lg transition-all active:scale-90 shadow-lg shadow-brand-red/20 group/btn">
                    <ShoppingCart size={14} strokeWidth={2.5} className="group-hover/btn:scale-110 transition-transform" />
                  </button>
                </div>
              </div>
            </article>
          ))}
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
          {Array.from({ length: 10 }).map((_, i) => (
            <article key={i} className="shrink-0 w-40 snap-start group bg-surface-low rounded-xl overflow-hidden flex flex-col border border-white/5 hover:border-brand-red/30 transition-all duration-500 shadow-2xl hover:-translate-y-1">
              <div className="relative aspect-[3/4] w-full bg-black/40 p-2 overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-tr from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                <img src={IMAGES.supplies} alt="Sealed Box" className="w-full h-full object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)] group-hover:scale-105 transition-transform duration-700 relative z-20" />
                
                <div className="absolute top-2 left-2 flex flex-col gap-1 z-30">
                  <span className="bg-blue-600 text-white text-[7px] font-black px-1.5 py-0.5 rounded border border-white/10 uppercase tracking-[0.15em]">
                    Japanese
                  </span>
                </div>
              </div>
              
              <div className="p-3 flex flex-col flex-1 gap-2 bg-surface-low">
                <div className="flex flex-col">
                  <span className="text-[8px] text-brand-red font-black uppercase tracking-[0.2em]">S&V 151</span>
                  <h4 className="font-lexend font-black italic uppercase text-xs leading-tight text-white mt-0.5 group-hover:text-brand-red transition-colors min-h-[1.5rem] line-clamp-2">Booster Box Japanese</h4>
                  <p className="text-[9px] text-neutral-500 font-bold tracking-tight mt-0.5 opacity-80">20 Packs • 7 Cards</p>
                </div>
                
                <div className="flex items-end justify-between mt-auto pt-2 border-t border-white/5">
                  <div className="flex flex-col">
                    <span className="text-white font-black text-base tracking-tighter leading-none">${(120.00 + i * 10.00).toFixed(2)}</span>
                  </div>
                  <button className="bg-brand-red hover:bg-brand-red/80 text-white p-1.5 rounded-lg transition-all active:scale-90 shadow-lg shadow-brand-red/20 group/btn">
                    <ShoppingCart size={14} strokeWidth={2.5} className="group-hover/btn:scale-110 transition-transform" />
                  </button>
                </div>
              </div>
            </article>
          ))}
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
          {Array.from({ length: 10 }).map((_, i) => (
            <article key={i} className="shrink-0 w-40 snap-start group bg-surface-low rounded-xl overflow-hidden flex flex-col border border-white/5 hover:border-brand-red/30 transition-all duration-500 shadow-2xl hover:-translate-y-1">
              <div className="relative aspect-[3/4] w-full bg-black/40 p-2 overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-tr from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                <img src={IMAGES.supplies} alt="Sealed Box" className="w-full h-full object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)] group-hover:scale-105 transition-transform duration-700 relative z-20" />
                
                <div className="absolute top-2 left-2 flex flex-col gap-1 z-30">
                  <span className="bg-white text-black text-[7px] font-black px-1.5 py-0.5 rounded border border-white/10 uppercase tracking-[0.15em]">
                    OP-06
                  </span>
                </div>
              </div>
              
              <div className="p-3 flex flex-col flex-1 gap-2 bg-surface-low">
                <div className="flex flex-col">
                  <span className="text-[8px] text-brand-red font-black uppercase tracking-[0.2em]">Bandai</span>
                  <h4 className="font-lexend font-black italic uppercase text-xs leading-tight text-white mt-0.5 group-hover:text-brand-red transition-colors min-h-[1.5rem] line-clamp-2">Wings of Captain Box</h4>
                  <p className="text-[9px] text-neutral-500 font-bold tracking-tight mt-0.5 opacity-80">24 Packs • 6 Cards</p>
                </div>
                
                <div className="flex items-end justify-between mt-auto pt-2 border-t border-white/5">
                  <div className="flex flex-col">
                    <span className="text-white font-black text-base tracking-tighter leading-none">${(180.00 + i * 15.00).toFixed(2)}</span>
                  </div>
                  <button className="bg-brand-red hover:bg-brand-red/80 text-white p-1.5 rounded-lg transition-all active:scale-90 shadow-lg shadow-brand-red/20 group/btn">
                    <ShoppingCart size={14} strokeWidth={2.5} className="group-hover/btn:scale-110 transition-transform" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
