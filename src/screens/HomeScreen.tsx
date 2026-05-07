import { useState, UIEvent, useEffect, useRef } from 'react';
import { Verified, Trophy, SlidersHorizontal, ChevronRight, Circle, Dribbble, Activity, ShoppingCart, Camera, PlayCircle, Twitter, Snowflake, Zap, ShoppingBag, DollarSign, ArrowRight, Target, CircleDot, Shirt, Instagram, Youtube, Facebook, Linkedin, Music2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

export default function HomeScreen() {
  const navigate = useNavigate();
  const [actionScrollProgress, setActionScrollProgress] = useState(0);
  const [sportsScrollProgress, setSportsScrollProgress] = useState(0);
  const [socialScrollProgress, setSocialScrollProgress] = useState(0);
  const [featureModalOpen, setFeatureModalOpen] = useState(false);
  const [suggestion, setSuggestion] = useState('');

  const handleScroll = (e: UIEvent<HTMLDivElement>, setProgress: (val: number) => void) => {
    const target = e.currentTarget;
    const progress = target.scrollLeft / (target.scrollWidth - target.clientWidth);
    setProgress(isNaN(progress) ? 0 : progress);
  };

  const sports = [
    { name: 'Baseball', icon: CircleDot, path: '/singles?sport=Baseball', bgImg: "https://i.ebayimg.com/images/g/vGMAAOSw6n5mSR90/s-l1600.jpg" },
    { name: 'Basketball', icon: Dribbble, path: '/singles?sport=Basketball' },
    { name: 'Combat', icon: Target, path: '/singles?sport=Combat' },
    { name: 'Football', icon: Activity, path: '/singles?sport=Football' },
    { name: 'Racing', icon: Zap, path: '/singles?sport=Racing' },
    { name: 'Golf', icon: Target, path: '/singles?sport=Golf' },
    { name: 'Hockey', icon: Snowflake, path: '/singles?sport=Hockey' },
    { name: 'Multi-Sport', icon: Trophy, path: '/singles?sport=Multi-Sport' },
    { name: 'Soccer', icon: () => <span>⚽</span>, path: '/singles?sport=Soccer' },
    { name: 'Tennis', icon: Circle, path: '/singles?sport=Tennis' },
    { name: 'WNBA', icon: Dribbble, path: '/singles?sport=WNBA' },
    { name: 'Pokemon', icon: Zap, path: '/singles?category=Pokemon' },
    { name: 'One Piece', icon: () => <span>🏴‍☠️</span>, path: '/singles?category=One Piece' },
    { name: 'Other', icon: SlidersHorizontal, path: '/singles?category=Other' },
  ];

  const actionBoxes = [
    { name: 'Sell To Us', sub: 'Instant Cash Offers', icon: DollarSign, path: '/buying' },
    { name: 'Supplies', sub: 'Sleeves & Cases', icon: ShoppingBag, path: '/supplies' },
    { name: 'PSA', sub: 'Submit your cards', icon: Verified, path: '/psa' },
    { name: 'Collectors Club', sub: 'Join & Earn Rewards', icon: Trophy, path: '/club' },
    { name: 'Apparel', sub: 'Exclusive Merch', icon: Shirt, path: '/apparel' },
  ];

  const socialMedia = [
    { name: 'Instagram', icon: Instagram, url: 'https://www.instagram.com/burbankcards/?hl=en' },
    { name: 'YouTube', icon: Youtube, url: 'https://www.youtube.com/c/BurbankSportscards' },
    { name: 'TikTok', icon: Music2, url: 'https://www.tiktok.com/@burbanksportscards' },
    { name: 'Facebook', icon: Facebook, url: 'https://www.facebook.com/BurbankSportscards/' },
    { name: 'X', icon: Twitter, url: 'https://x.com/BurbankCards' },
    { name: 'LinkedIn', icon: Linkedin, url: 'https://www.linkedin.com/company/burbank-sportscards' },
  ];

  const promos = [
    { 
      title: "Burbank Sports Cards", 
      sub: "The World's Largest Inventory", 
      badge: "Live", 
      url: "https://www.youtube.com/watch?v=cjtDn_bD3lg",
      image: "https://img.youtube.com/vi/cjtDn_bD3lg/maxresdefault.jpg"
    },
    { title: "Free Shipping", sub: "On orders over $100", badge: "Live" },
    { title: "Weekly Auction", sub: "Ending Sunday 6PM", badge: "Hot" },
    { title: "Trade-In Days", sub: "20% More Store Credit", badge: "Limited" },
  ];

  const [promoIndex, setPromoIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setDirection(1);
      setPromoIndex(prev => (prev + 1) % promos.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [promos.length, isPaused]);

  const handleInteractionStart = () => {
    setIsPaused(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  const handleInteractionEnd = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setIsPaused(false);
    }, 3000);
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setPromoIndex((prev) => (prev + newDirection + promos.length) % promos.length);
  };

  return (
    <div className="flex flex-col gap-6 p-4 max-w-7xl mx-auto mb-24">
      {/* Bento Grid area */}
      <div className="flex flex-col md:grid md:grid-cols-3 gap-3">
        {/* Browse Sports - Restored original look within the bento area */}
        <div className="col-span-2 space-y-4">
          <section className="flex flex-col gap-2">
            <h2 className="text-xl font-bold tracking-tight px-1 uppercase italic">Browse Cards</h2>
            <div
              onScroll={(e) => handleScroll(e, setSportsScrollProgress)}
              className="flex overflow-x-auto gap-3 pb-1 no-scrollbar snap-x px-1"
            >
              {sports.map((sport) => {
                const Icon = sport.icon;
                return (
                  <div
                    key={sport.name}
                    className="relative shrink-0 basis-[calc(33.333%-8px)] h-24 bg-surface-low rounded-xl flex flex-col items-center justify-center gap-2 border border-white/5 hover:border-brand-red/50 transition-all cursor-pointer snap-start active:scale-95 overflow-hidden group"
                    onClick={() => navigate(sport.path)}
                  >
                    {sport.bgImg ? (
                      <>
                        <img 
                          src={sport.bgImg} 
                          alt={sport.name} 
                          className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                        <div className={`relative z-10 w-full flex justify-center ${sport.name === 'Baseball' ? 'mt-auto pb-2' : ''}`}>
                          <span className={`font-bold text-[10px] uppercase tracking-wide ${
                            sport.name === 'Baseball' 
                              ? 'text-black bg-white px-2 py-0.5 rounded shadow-lg' 
                              : 'text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]'
                          }`}>
                            {sport.name}
                          </span>
                        </div>
                      </>
                    ) : (
                      <>
                        <Icon className="text-on-surface" size={24} />
                        <span className="font-bold text-[10px] uppercase tracking-wide">{sport.name}</span>
                      </>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Scroll Indicator */}
            <div className="flex justify-center items-center w-full mt-0">
              <div className="h-0.5 w-12 bg-white/10 rounded-full relative overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 w-1/3 bg-brand-red rounded-full transition-transform duration-75"
                  style={{ transform: `translateX(${sportsScrollProgress * 200}%)` }}
                />
              </div>
            </div>
          </section>
          {/* Looping Promo Carousel - Now a separate section */}
          <div className="space-y-4">
            <div 
              onMouseEnter={handleInteractionStart}
              onMouseLeave={handleInteractionEnd}
              onTouchStart={handleInteractionStart}
              onTouchEnd={handleInteractionEnd}
              className="relative h-48 md:h-64 w-full flex items-center justify-center overflow-hidden"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <AnimatePresence initial={false} custom={direction} mode="popLayout">
                  {/* Main Active Slide */}
                  <motion.div
                    key={promoIndex}
                    custom={direction}
                    initial={{ x: direction > 0 ? '100%' : '-100%', opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: direction < 0 ? '100%' : '-100%', opacity: 0 }}
                    transition={{ 
                      x: { type: "spring", stiffness: 200, damping: 25 },
                      opacity: { duration: 0.3 }
                    }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.2}
                    onDragEnd={(_, { offset }) => {
                      const swipe = offset.x;
                      if (swipe < -50) paginate(1);
                      else if (swipe > 50) paginate(-1);
                    }}
                    className="relative z-10 w-full h-full bg-surface-high rounded-xl border border-white/5 shadow-2xl overflow-hidden flex items-center cursor-grab active:cursor-grabbing group"
                  >
                    {promos[promoIndex].image && (
                      <img 
                        src={promos[promoIndex].image} 
                        className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-50 transition-opacity duration-700"
                        alt=""
                        referrerPolicy="no-referrer"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-r from-black via-black/20 to-transparent" />
                    <div className="flex flex-col justify-center w-full h-full p-8 md:p-12 relative z-10">
                      <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-3">
                          <span className="bg-brand-red text-white text-[10px] font-black uppercase px-2.5 py-1 rounded shadow-lg shadow-brand-red/30">
                            {promos[promoIndex].badge}
                          </span>
                        </div>
                        
                        <div className="space-y-1">
                          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase italic tracking-tighter text-white leading-[0.9] max-w-[90%]">
                            {promos[promoIndex].title}
                          </h2>
                          <p className="text-xs sm:text-sm md:text-base text-on-surface-variant font-bold uppercase tracking-widest mt-2">
                            {promos[promoIndex].sub}
                          </p>
                        </div>

                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            promos[promoIndex].url && window.open(promos[promoIndex].url, "_blank");
                          }}
                          className="flex items-center gap-2 bg-white text-black text-[10px] font-black uppercase tracking-widest w-fit px-5 py-2.5 rounded-full mt-4 hover:bg-brand-red hover:text-white transition-all transform hover:scale-105 active:scale-95 shadow-xl"
                        >
                          {promos[promoIndex].url ? "Watch Now" : "Claim Now"} <ArrowRight size={14} />
                        </button>
                      </div>
                    </div>
                    {/* Background Accent */}
                    <div className="absolute top-1/2 -right-10 w-40 h-40 bg-brand-red/10 blur-[60px] rounded-full" />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Dot Indicator underneath the box */}
            <div className="flex justify-center gap-1.5 pt-1">
              {promos.map((_, i) => (
                <button 
                  key={i} 
                  onClick={() => {
                    handleInteractionStart();
                    setDirection(i > promoIndex ? 1 : -1);
                    setPromoIndex(i);
                    handleInteractionEnd();
                  }}
                  className={`h-1 rounded-full transition-all duration-300 ${i === promoIndex ? 'w-5 bg-brand-red shadow-[0_0_8px_rgba(255,50,50,0.4)]' : 'w-1.5 bg-white/10 hover:bg-white/20'}`} 
                />
              ))}
            </div>
          </div>
        </div>

        {/* Action Boxes */}
        <div className="flex flex-col gap-2">
          <div
            onScroll={(e) => handleScroll(e, setActionScrollProgress)}
            className="flex md:flex-col overflow-x-auto gap-3 no-scrollbar pb-2 md:pb-0 snap-x"
          >
            {actionBoxes.map((box) => (
              <div
                key={box.name}
                onClick={() => navigate(box.path)}
                className="basis-[calc(50%-6px)] shrink-0 md:basis-auto bg-surface-high rounded-xl p-3 border border-white/5 flex flex-col justify-between hover:border-brand-red/50 transition-colors cursor-pointer group snap-start"
              >
                <div className="flex justify-between items-start">
                  <box.icon className="text-brand-red" size={24} />
                  <ChevronRight className="text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity" size={18} />
                </div>
                <div className="mt-2">
                  <h3 className="font-bold text-sm md:text-base leading-tight">{box.name}</h3>
                  <p className="text-on-surface-variant text-[10px] uppercase font-bold tracking-tight">{box.sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Scroll Indicator */}
          <div className="flex md:hidden justify-center items-center w-full mt-1">
            <div className="h-0.5 w-12 bg-white/10 rounded-full relative overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 w-1/2 bg-brand-red rounded-full transition-transform duration-75"
                style={{ transform: `translateX(${actionScrollProgress * 100}%)` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Social Media Section */}
      <section className="flex flex-col gap-2">
        <h2 className="text-xl font-bold tracking-tight px-1 uppercase italic">Check out our Social media</h2>
        <div
          onScroll={(e) => handleScroll(e, setSocialScrollProgress)}
          className="flex overflow-x-auto gap-3 pb-1 no-scrollbar snap-x px-1"
        >
          {socialMedia.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="relative shrink-0 basis-[calc(33.333%-8px)] h-24 bg-surface-low rounded-xl flex flex-col items-center justify-center gap-2 border border-white/5 hover:border-brand-red/50 transition-all cursor-pointer snap-start active:scale-95 group"
              >
                <Icon className="text-on-surface group-hover:text-brand-red transition-colors" size={24} />
                <span className="font-bold text-[10px] uppercase tracking-wide">{social.name}</span>
              </a>
            );
          })}
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center items-center w-full mt-0">
          <div className="h-0.5 w-12 bg-white/10 rounded-full relative overflow-hidden">
            <div
              className="absolute inset-y-0 left-0 w-1/3 bg-brand-red rounded-full transition-transform duration-75"
              style={{ transform: `translateX(${socialScrollProgress * 200}%)` }}
            />
          </div>
        </div>
      </section>

      {/* Blogs Section */}
      <section className="flex flex-col gap-2">
        <h2 className="text-xl font-bold tracking-tight px-1 uppercase italic">Blogs</h2>
        <div className="bg-surface-low/30 border border-dashed border-white/10 rounded-xl h-24 flex items-center justify-center">
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-600 italic">Coming Soon</span>
        </div>
      </section>

      {/* Feature Requests section */}
      <section className="flex flex-col gap-2">
        <div 
          onClick={() => setFeatureModalOpen(true)}
          className="bg-surface-low rounded-xl p-6 border border-white/5 hover:border-brand-red/30 transition-all cursor-pointer group active:scale-[0.98]"
        >
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <h3 className="text-lg font-black uppercase italic tracking-tighter text-white">Feature Requests</h3>
              <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">Help us improve your experience</p>
            </div>
            <div className="p-3 bg-brand-red/10 rounded-xl text-brand-red group-hover:scale-110 transition-transform">
              <Zap size={24} />
            </div>
          </div>
        </div>
      </section>

      {/* Feature Request Modal */}
      <AnimatePresence>
        {featureModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFeatureModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-surface-low border border-white/10 rounded-[32px] p-8 shadow-2xl flex flex-col gap-6"
            >
              <div className="flex items-start gap-4">
                <button 
                  onClick={() => setFeatureModalOpen(false)}
                  className="p-2 hover:bg-white/5 rounded-full transition-colors text-neutral-500 hover:text-white shrink-0 active:scale-90"
                >
                  <ArrowRight className="rotate-180" size={20} />
                </button>
                <div className="flex flex-col gap-1 pt-1">
                  <h3 className="text-sm md:text-base font-bold text-white leading-tight">What features would you like to see in the Burbank Sportscards app?</h3>
                </div>
              </div>

              <div className="relative">
                <textarea
                  value={suggestion}
                  onChange={(e) => setSuggestion(e.target.value)}
                  placeholder="Describe your idea..."
                  className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 text-white text-sm min-h-[150px] focus:outline-none focus:border-brand-red/50 transition-colors resize-none placeholder:text-neutral-700"
                />
              </div>

              <button
                onClick={() => {
                  // In a real app, this would send the request to a backend
                  setFeatureModalOpen(false);
                  setSuggestion('');
                }}
                className="w-full bg-brand-red text-white font-black italic uppercase py-4 rounded-2xl shadow-[0_0_20px_rgba(255,50,50,0.2)] hover:shadow-[0_0_30px_rgba(255,50,50,0.4)] active:scale-[0.98] transition-all tracking-widest text-sm"
              >
                Send Feature Request
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
