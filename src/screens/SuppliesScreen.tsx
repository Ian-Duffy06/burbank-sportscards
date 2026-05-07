import { IMAGES } from '../constants';
import { ShoppingCart } from 'lucide-react';

export default function SuppliesScreen() {
  const supplies = [
    { title: 'BCW 3x4 Rigid Toploaders (25ct)', price: '$5.99', tag: 'Restock', brand: 'Supplies', img: IMAGES.supplies },
    { title: 'Ultra Pro 35PT One-Touch Magnetic', price: '$2.50', tag: 'New', brand: 'Supplies', img: IMAGES.supplies },
    { title: 'Standard Soft Penny Sleeves (100ct)', price: '$1.49', tag: null, brand: 'Supplies', img: IMAGES.supplies },
    { title: 'BCW 3200ct Monster Storage Box', price: '$12.99', tag: 'Restock', brand: 'Supplies', img: IMAGES.supplies },
    { title: 'Cardboard Gold Semi-Rigid Holders', price: '$8.99', tag: null, brand: 'Supplies', img: IMAGES.supplies },
    { title: 'Graded Card Team Bags (100ct)', price: '$3.99', tag: null, brand: 'Supplies', img: IMAGES.supplies },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-4 mb-24 flex flex-col gap-6 animate-in slide-in-from-right-4 duration-500">
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-3xl font-bold italic tracking-tighter uppercase">Supplies</h1>
        <span className="text-brand-red text-[10px] font-black uppercase tracking-widest leading-none bg-brand-red/10 px-2 py-1 rounded">142 Items</span>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {supplies.map((item, i) => (
          <div key={i} className="bg-surface-low rounded-xl overflow-hidden border border-white/5 flex flex-col group hover:border-brand-red/40 transition-all active:scale-[0.98] shadow-lg">
            <div className="relative aspect-square bg-surface-high flex items-center justify-center p-6 overflow-hidden">
              {item.tag && (
                <span className="absolute top-3 left-3 bg-brand-red text-white text-[8px] font-black px-2 py-0.5 rounded shadow-lg tracking-widest uppercase z-10">
                  {item.tag}
                </span>
              )}
              <img src={item.img} alt={item.title} className="w-full h-full object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="p-4 flex flex-col flex-grow gap-2 bg-surface-high/30">
              <span className="text-[10px] text-neutral-500 font-black uppercase tracking-widest">{item.brand}</span>
              <h3 className="font-bold text-sm leading-tight text-white line-clamp-2">{item.title}</h3>
              <div className="mt-auto flex items-center justify-between pt-2 border-t border-white/5">
                <span className="text-brand-red font-black text-base tracking-tight">{item.price}</span>
                <button className="bg-surface-high hover:bg-brand-red text-white p-2.5 rounded-xl transition-all shadow-md active:scale-90 border border-white/5">
                  <ShoppingCart size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
