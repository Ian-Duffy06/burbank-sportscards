import { QrCode, Wallet, Share2, ChevronRight, Star, Award, Info, X, ChevronLeft, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SLIDES = [
  {
    title: "Register and access benefits today",
    description: "Join Burbank Collector's Club, earn your first points for becoming a member and enjoy your instant benefits.",
    image: "https://images.unsplash.com/photo-1626331333303-34e8574164ce?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Earn Points",
    description: "Shop products to earn BCC points. As you earn level points and level up, the benefits add up.",
    image: "https://images.unsplash.com/photo-1559526324-593bc853d99d?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Spend points and get rewards",
    description: "Redeem your points to unlock exclusive products, discounts and more. Using these points won't affect your level, so you can keep leveling up.",
    image: "https://images.unsplash.com/photo-1614028674026-a65e31bfd27c?q=80&w=800&auto=format&fit=crop"
  }
];

const TIERS = [
  {
    name: "ROOKIE",
    threshold: "Entry: Free",
    pointEarn: "1x per dollar",
    benefits: [
      "Hold window notifications (opt-in)",
      "Access to standard point redemptions",
      "No hold allocations"
    ]
  },
  {
    name: "PRO",
    threshold: "Entry: 100 points",
    pointEarn: "1x per dollar",
    entryReward: "$5 Store Credit",
    benefits: [
      "Everything in Rookie",
      "1 hold allocation per year",
      "Hold window notifications delivered at open",
      "Birthday week bonus: 2x points for 7 days"
    ]
  },
  {
    name: "ALL-STAR",
    threshold: "Entry: 500 points",
    pointEarn: "2x per dollar",
    entryReward: "$15 Store Credit",
    benefits: [
      "Everything in Pro",
      "2 hold allocations per year",
      "5% discount on all hold fees",
      "Birthday bonus: 3x points for 7 days"
    ]
  },
  {
    name: "SUPER-STAR",
    threshold: "Entry: 5,000 points",
    pointEarn: "3x per dollar",
    entryReward: "$30 Store Credit",
    benefits: [
      "Everything in All-Star",
      "2 hold allocations per year",
      "10% discount on all hold fees",
      "Birthday bonus: 4x points for 14 days",
      "Members-only incoming inventory feed",
      "Early access to one exclusive in-store event"
    ]
  },
  {
    name: "HALL OF FAME",
    threshold: "Entry: 20,000 points",
    pointEarn: "4x per dollar",
    entryReward: "$75 Store Credit",
    benefits: [
      "Everything in Super-Star",
      "3 hold allocations per year",
      "10% discount on all hold fees",
      "Hold window early access (1 hour)",
      "5-10% Discount to West coast card show",
      "Birthday bonus: 5x points for 30 days"
    ]
  },
  {
    name: "G.O.A.T",
    threshold: "Entry: 100,000 points",
    pointEarn: "6x per dollar",
    entryReward: "$200 Store Credit",
    benefits: [
      "Everything in Hall of Fame",
      "5 hold allocations per year",
      "10% discount on all hold fees",
      "Hold window early access (1 hour)",
      "Physical recognition: name on G.O.A.T. board",
      "5% discount storewide"
    ]
  }
];

export default function ClubScreen() {
  const navigate = useNavigate();
  const [showCarousel, setShowCarousel] = useState(false);
  const [showRewards, setShowRewards] = useState(false);
  const [showTiers, setShowTiers] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

  return (
    <div className={`flex flex-col min-h-screen bg-neutral-50 dark:bg-black text-neutral-900 dark:text-white pb-24 transition-all duration-500`}>
      <AnimatePresence mode="wait">
        {!showCarousel && (
          <motion.div 
            initial={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
            className="px-5 pt-8 space-y-4 max-w-3xl mx-auto w-full"
          >
            {/* Membership Card Section */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-neutral-900 border border-black/5 dark:border-white/5 rounded-[24px] p-6 flex flex-col items-center shadow-xl"
            >
              <div className="bg-white p-3 rounded-xl mb-4 shadow-[0_0_30px_rgba(0,0,0,0.05)] dark:shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                <QrCode size={140} className="text-black" strokeWidth={1.5} />
              </div>
              
              <button className="flex items-center gap-2 bg-neutral-100 dark:bg-black border border-black/5 dark:border-white/10 px-5 py-2.5 rounded-xl hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors active:scale-95">
                <Wallet size={18} className="text-neutral-500 dark:text-neutral-400" />
                <span className="text-sm font-bold">Add to Apple Wallet</span>
              </button>
            </motion.div>

            {/* Points Summary */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white dark:bg-neutral-900 border border-black/5 dark:border-white/5 rounded-2xl p-4 shadow-md"
            >
              <div className="flex flex-col mb-3">
                <h2 className="text-3xl font-black italic">0 Points</h2>
                <p className="text-[10px] text-neutral-400 dark:text-neutral-500 mt-0.5 font-medium uppercase tracking-widest">Earn 100 points to unlock rewards</p>
              </div>
              <div className="h-2 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                <div className="h-full bg-brand-red w-[5%] rounded-full shadow-[0_0_10px_rgba(255,50,50,0.5)]" />
              </div>
            </motion.div>

            {/* Tier Status */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white dark:bg-neutral-900 border border-black/5 dark:border-white/5 rounded-2xl p-5 shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-brand-red/10 rounded-xl flex items-center justify-center">
                    <Star size={20} className="text-brand-red" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-black uppercase italic tracking-tight">Rookie Tier</span>
                    <span className="text-[10px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest">1x points per dollar</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-[10px] font-black uppercase text-neutral-400">Pro – 100 pts</span>
                  <div className="w-24 h-1 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                    <div className="h-full bg-neutral-300 dark:bg-neutral-600 w-0" />
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setShowTiers(true)}
                className="w-full flex items-center justify-center gap-1 mt-4 pt-4 border-t border-black/5 dark:border-white/5 text-[10px] font-black uppercase tracking-widest text-neutral-400 dark:text-neutral-600 hover:text-neutral-900 dark:hover:text-white transition-colors"
              >
                View all tiers <ChevronRight size={12} />
              </button>
            </motion.div>

            {/* Rewards Section */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h3 className="text-[11px] font-black uppercase tracking-widest text-neutral-500 mb-3 ml-1">My Rewards</h3>
              <div className="bg-white dark:bg-neutral-900/50 border border-dashed border-neutral-200 dark:border-white/10 rounded-2xl p-10 flex flex-col items-center justify-center text-center">
                <div className="w-12 h-12 bg-neutral-50 dark:bg-neutral-900 border border-black/5 dark:border-white/5 rounded-full flex items-center justify-center mb-3">
                  <Award size={20} className="text-neutral-400 dark:text-neutral-600" />
                </div>
                <span className="text-sm font-bold text-neutral-500 dark:text-neutral-400">No rewards yet</span>
                <span className="text-[10px] text-neutral-400 dark:text-neutral-600 mt-1 uppercase font-bold tracking-widest">Earn points to unlock discounts</span>
                <button 
                  onClick={() => setShowRewards(true)}
                  className="mt-3 text-[10px] font-black uppercase tracking-widest text-brand-red underline decoration-brand-red/30 underline-offset-4 hover:decoration-brand-red transition-all"
                >
                  View Possible Rewards
                </button>
              </div>
            </motion.div>

            {/* Referral CTA */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="pt-4 space-y-4"
            >
              <button className="w-full bg-brand-red text-white py-4 rounded-2xl flex items-center justify-center gap-3 font-black uppercase tracking-widest shadow-lg shadow-brand-red/20 active:scale-[0.98] transition-all">
                <Share2 size={20} />
                Share & Earn
              </button>

              <button 
                onClick={() => {
                  setCurrentSlide(0);
                  setShowCarousel(true);
                }}
                className="w-full bg-white dark:bg-neutral-900/50 hover:bg-neutral-50 dark:hover:bg-neutral-900 border border-black/5 dark:border-white/5 py-4 rounded-xl flex items-center justify-center gap-2 text-[11px] font-black uppercase tracking-widest text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-all active:scale-95 shadow-lg"
              >
                <Info size={14} className="text-brand-red" />
                How BCC Works
              </button>

              <p className="text-center text-[10px] font-bold text-neutral-400 dark:text-neutral-600 uppercase tracking-widest mt-3">Invite friends and earn points</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Carousel Modal */}
      <AnimatePresence>
        {showCarousel && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 sm:p-12 overflow-hidden">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCarousel(false)}
              className="absolute inset-0 bg-neutral-950/80 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="w-full max-w-sm bg-white dark:bg-neutral-950 border border-black/10 dark:border-white/10 rounded-[40px] overflow-hidden flex flex-col shadow-2xl relative z-10 h-full max-h-[92vh]"
            >
              {/* Refined Header */}
              <header className="w-full bg-neutral-50/80 dark:bg-black/95 backdrop-blur-md border-b border-black/5 dark:border-white/10 flex justify-between items-center px-4 h-14 shrink-0">
                <button 
                  onClick={() => setShowCarousel(false)}
                  className="p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-all text-neutral-500 dark:text-white active:scale-90"
                >
                  <ArrowLeft size={18} />
                </button>
                <h1 className="font-lexend font-black uppercase tracking-[0.2em] text-sm text-neutral-900 dark:text-white text-center">
                  HOW IT WORKS
                </h1>
                <div className="w-10" />
              </header>

              {/* Slide Content */}
              <div className="flex-1 relative flex flex-col overflow-hidden px-5 pt-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="h-full flex flex-col"
                  >
                    {/* Grey Container around Image and Description */}
                    <div className="bg-neutral-50 dark:bg-neutral-900 border border-black/5 dark:border-white/5 rounded-3xl overflow-hidden flex flex-col h-full shadow-inner">
                      <div className="h-[55%] w-full relative overflow-hidden bg-neutral-200 dark:bg-black">
                        <img 
                          src={SLIDES[currentSlide].image} 
                          className="w-full h-full object-cover"
                          alt={SLIDES[currentSlide].title}
                        />
                        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-neutral-50 dark:from-neutral-900 to-transparent" />
                      </div>
                      
                      <div className="p-5 flex-1 flex flex-col items-center justify-center text-center">
                        <h2 className="text-[15px] font-black italic uppercase tracking-tighter mb-2 leading-tight text-neutral-900 dark:text-white">{SLIDES[currentSlide].title}</h2>
                        <p className="text-[11px] text-neutral-500 dark:text-neutral-400 font-medium leading-relaxed max-w-[220px]">
                          {SLIDES[currentSlide].description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Navigation Controls */}
                <div className="p-4 pb-6 flex items-center justify-between mt-auto">
                  <button 
                    onClick={prevSlide}
                    className="w-9 h-9 rounded-full bg-neutral-100 dark:bg-white/5 flex items-center justify-center text-neutral-400 dark:text-neutral-500 hover:text-white hover:bg-neutral-200 dark:hover:bg-white/10 transition-all border border-black/5 dark:border-white/5 active:scale-95"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  
                  <div className="flex gap-1.5">
                    {SLIDES.map((_, idx) => (
                      <div 
                        key={idx}
                        className={`h-1 rounded-full transition-all duration-300 ${idx === currentSlide ? 'w-5 bg-brand-red shadow-[0_0_8px_rgba(255,50,50,0.5)]' : 'w-1.5 bg-neutral-200 dark:bg-neutral-800'}`}
                      />
                    ))}
                  </div>

                  <button 
                    onClick={nextSlide}
                    className="w-9 h-9 rounded-full bg-brand-red flex items-center justify-center text-white hover:opacity-90 transition-all shadow-[0_0_15px_rgba(255,50,50,0.3)] active:scale-95"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      {/* Tiers Modal Overlay */}
      <AnimatePresence>
        {showTiers && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowTiers(false)}
              className="fixed inset-0 bg-black/80 z-[200] backdrop-blur-sm"
            />
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-0 z-[201] bg-white dark:bg-neutral-950 flex flex-col shadow-[0_-10px_40px_rgba(0,0,0,0.5)]"
            >
              <header className="sticky top-0 left-0 z-50 w-full bg-neutral-50/95 dark:bg-black/95 backdrop-blur-md border-b border-black/10 dark:border-white/10 flex justify-between items-center px-4 h-16 shrink-0 shadow-sm">
                <button 
                  onClick={() => setShowTiers(false)}
                  className="p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-all text-neutral-900 dark:text-white active:scale-90"
                >
                  <ArrowLeft size={20} />
                </button>
                <h2 className="font-lexend font-black uppercase tracking-[0.2em] text-lg text-neutral-900 dark:text-white text-center">
                  BCC TIERS
                </h2>
                <div className="w-10" />
              </header>
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {TIERS.map((tier, idx) => (
                  <motion.div 
                    key={tier.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-neutral-50 dark:bg-neutral-900 border border-black/5 dark:border-white/5 rounded-2xl p-6 relative overflow-hidden"
                  >
                    <div className="relative z-10">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-xl font-black italic uppercase tracking-tighter text-brand-red mb-1">{tier.name}</h3>
                          <div className="h-0.5 w-12 bg-brand-red rounded-full opacity-50" />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400 dark:text-neutral-500 bg-black/5 dark:bg-white/5 px-3 py-1 rounded-full">
                          {tier.threshold}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="flex flex-col">
                          <span className="text-[9px] font-black uppercase tracking-widest text-neutral-400 mb-1">Point Earn</span>
                          <span className="text-xs font-bold text-white uppercase">{tier.pointEarn}</span>
                        </div>
                        {tier.entryReward && (
                          <div className="flex flex-col">
                            <span className="text-[9px] font-black uppercase tracking-widest text-neutral-400 mb-1">Entry Reward</span>
                            <span className="text-xs font-bold text-brand-red uppercase">{tier.entryReward}</span>
                          </div>
                        )}
                      </div>

                      <div className="mb-3">
                        <span className="text-[9px] font-black uppercase tracking-widest text-neutral-400">Benefits</span>
                      </div>
                      <ul className="space-y-2.5">
                        {tier.benefits.map((benefit, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2">
                            <Star size={14} className="text-brand-red mt-0.5 shrink-0" />
                            <span className="text-[13px] font-bold text-neutral-600 dark:text-neutral-400 leading-tight tracking-tight">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    {/* Background Decorative element */}
                    <div className="absolute top-0 right-0 p-4 opacity-[0.03] dark:opacity-[0.05] pointer-events-none">
                      <Star size={120} className="text-brand-red transform rotate-12" />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      {/* Rewards Modal Overlay */}
      <AnimatePresence>
        {showRewards && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowRewards(false)}
              className="fixed inset-0 bg-black/80 z-[200] backdrop-blur-sm"
            />
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-0 z-[201] bg-neutral-950 flex flex-col shadow-[0_-10px_40px_rgba(0,0,0,0.5)]"
            >
              <header className="sticky top-0 left-0 z-50 w-full bg-black/95 backdrop-blur-md border-b border-white/10 flex justify-between items-center px-4 h-16 shrink-0 shadow-2xl">
                <button 
                  onClick={() => setShowRewards(false)}
                  className="p-2 hover:bg-white/5 rounded-full transition-all text-white active:scale-90"
                >
                  <ArrowLeft size={20} />
                </button>
                <h2 className="font-lexend font-black uppercase tracking-[0.2em] text-lg text-white text-center">
                  COLLECTOR REWARDS
                </h2>
                <div className="w-10" />
              </header>
              <div className="flex-1 overflow-y-auto p-8 flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 bg-neutral-900 border border-white/5 rounded-full flex items-center justify-center mb-4">
                  <Award size={32} className="text-neutral-700" />
                </div>
                <h2 className="text-lg font-black italic uppercase tracking-tight text-neutral-500">Rewards Gallery</h2>
                <p className="text-xs text-neutral-600 font-bold uppercase tracking-widest mt-2">Check back soon for new exclusive offers</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
