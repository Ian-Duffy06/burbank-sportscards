import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ShoppingBag, Filter, Search, Shirt } from 'lucide-react';
import { motion } from 'motion/react';

export default function ApparelScreen() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'T-Shirts', 'Hoodies', 'Hats', 'Accessories'];

  const products = [
    {
      id: 1,
      name: 'Burbank Retro Tee',
      category: 'T-Shirts',
      price: '$28.00',
      img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=400',
      description: 'Classic heavy cotton tee with our retro 1987 logo.'
    },
    {
      id: 2,
      name: 'Championship Hoodie',
      category: 'Hoodies',
      price: '$55.00',
      img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=400',
      description: 'Ultra-soft fleece hoodie for those late night box breaks.'
    },
    {
      id: 3,
      name: 'Script Logo Dad Hat',
      category: 'Hats',
      price: '$24.00',
      img: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&q=80&w=400',
      description: 'Distressed cotton twill hat with embroidered script logo.'
    },
    {
      id: 4,
      name: 'Slab Case Tote Bag',
      category: 'Accessories',
      price: '$18.00',
      img: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=400',
      description: 'Perfectly sized to carry your graded card cases safely.'
    },
    {
      id: 5,
      name: 'Collector Long Sleeve',
      category: 'T-Shirts',
      price: '$34.00',
      img: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&q=80&w=400',
      description: 'Premium long sleeve tee with sleeve hits featuring various card types.'
    },
    {
      id: 6,
      name: 'Logo Beanie',
      category: 'Hats',
      price: '$22.00',
      img: 'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&q=80&w=400',
      description: 'Warm cuffed beanie with woven patch.'
    }
  ];

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="flex flex-col min-h-screen bg-surface-lowest pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface-lowest/80 backdrop-blur-xl border-b border-white/5 px-4 py-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-white/5 rounded-xl transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <h1 className="text-lg font-black uppercase italic tracking-tighter">Apparel & Merch</h1>
          </div>
          <button className="relative p-2 bg-white/5 rounded-xl text-white">
            <ShoppingBag size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-brand-red rounded-full ring-2 ring-surface-lowest" />
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative h-48 bg-surface-low overflow-hidden mt-2 mx-4 rounded-3xl border border-white/5">
        <img 
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200" 
          alt="Apparel Hero" 
          className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
        <div className="relative h-full flex flex-col justify-center px-8">
          <div className="flex items-center gap-2 mb-2">
            <Shirt className="text-brand-red" size={16} />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/60">New Drop</span>
          </div>
          <h2 className="text-3xl font-black uppercase italic tracking-tighter text-white leading-none">
            Spring <br /> Collection
          </h2>
        </div>
      </section>

      <main className="max-w-7xl mx-auto w-full px-4 mt-6 space-y-6">
        {/* Search and Filter Bar */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" size={16} />
            <input 
              type="text" 
              placeholder="Search merch..." 
              className="w-full bg-surface-low border border-white/5 rounded-2xl py-3 pl-10 pr-4 text-sm font-medium focus:ring-1 focus:ring-brand-red outline-none transition-all"
            />
          </div>
          <button 
            onClick={() => navigate('/filters/apparel')}
            className="p-3 bg-surface-low border border-white/5 rounded-2xl text-neutral-400 hover:text-white transition-colors"
          >
            <Filter size={20} />
          </button>
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                activeCategory === cat
                  ? 'bg-brand-red text-white shadow-lg shadow-brand-red/20'
                  : 'bg-surface-low text-neutral-500 hover:text-white border border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProducts.map((product) => (
            <motion.div
              layout
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-surface-low rounded-2xl border border-white/5 overflow-hidden flex flex-col group"
            >
              <div className="relative aspect-square bg-surface-lowest overflow-hidden">
                <img 
                  src={product.img} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <button className="absolute bottom-3 right-3 p-2.5 bg-black/80 backdrop-blur-md border border-white/10 rounded-xl text-white opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                  <ShoppingBag size={18} />
                </button>
              </div>
              <div className="p-4 flex flex-col flex-1">
                <span className="text-[9px] font-black uppercase tracking-widest text-brand-red mb-1">{product.category}</span>
                <h3 className="font-bold text-sm text-white mb-1 leading-tight">{product.name}</h3>
                <p className="text-[10px] text-neutral-500 font-medium line-clamp-2 mb-3 flex-1">{product.description}</p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-lg font-black text-white italic tracking-tighter">{product.price}</span>
                  <button className="text-[9px] font-black uppercase tracking-widest text-white/40 hover:text-white transition-colors">
                    Details
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      {/* Official Policy Footer */}
      <div className="mt-12 px-6 py-8 border-t border-white/5 flex flex-col items-center gap-4 text-center">
        <div className="w-12 h-0.5 bg-brand-red/30 rounded-full" />
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-neutral-500">Official Burbank Sportscards Merch Store</p>
        <p className="text-[9px] text-neutral-600 font-medium max-w-xs uppercase leading-relaxed">
          High quality apparel designed for the modern collector. Limited runs available only in the app and in-store.
        </p>
      </div>
    </div>
  );
}
