import React from 'react';
import { useNavigate } from 'react-router-dom';
import { IMAGES } from '../constants';
import { 
  ArrowLeft, Truck, Package, ShieldCheck, Clock, MapPin, 
  ChevronRight, Box, CheckCircle2, AlertCircle, Phone,
  ChevronDown, HelpCircle, Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ShippingInformationScreen() {
  const navigate = useNavigate();
  const [faqOpen, setFaqOpen] = React.useState(false);
  const [expandedFaqIndex, setExpandedFaqIndex] = React.useState<number | null>(null);
  const faqRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (faqRef.current && !faqRef.current.contains(event.target as Node)) {
        setFaqOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="bg-surface-lowest min-h-screen">
      {/* Header */}
      <header className="sticky top-0 left-0 z-50 w-full bg-black/95 backdrop-blur-md border-b border-white/10 flex justify-between items-center px-4 h-16 shadow-2xl">
        <button onClick={() => navigate('/profile', { state: { subScreen: 'account' } })} className="p-2 hover:bg-white/5 rounded-full transition-all text-white active:scale-90">
          <ArrowLeft size={20} />
        </button>
        <h1 className="font-lexend font-black uppercase tracking-[0.2em] text-xl text-white text-center">
          Shipping Info
        </h1>
        <div className="w-10" />
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8 mb-24 flex flex-col gap-10">
        
        {/* Main Hero Section (Matching PSA Style) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-1.5"
        >
          <section className="relative aspect-[16/9] md:aspect-[21/9] rounded-3xl overflow-hidden flex items-center border border-white/10 group shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <div className="absolute inset-0 z-0">
              <img src={IMAGES.newArrivalsHero} className="w-full h-full object-cover grayscale opacity-30 transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
            </div>
            <div className="relative z-10 p-8 md:p-12 w-full max-w-2xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-white text-black font-black text-[10px] px-3 py-1 rounded uppercase tracking-[0.3em]">SHIP</div>
                <div className="w-1 h-1 bg-white/30 rounded-full" />
                <span className="text-white/60 text-[10px] font-black uppercase tracking-[0.2em]">Burbank Logistics</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-lexend font-black italic uppercase tracking-tighter text-white leading-tight text-glow-white">
                Shipping & <br /> <span className="text-brand-red">Handling</span>
              </h2>
              <p className="text-neutral-400 text-[10px] font-medium leading-relaxed opacity-80 max-w-xs mt-4">
                We take pride in our packaging. With over 30 years of experience, we ensure your collectibles arrive in the exact condition they left our vault.
              </p>
            </div>
          </section>
        </motion.div>

        {/* Local Pickup */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col gap-4"
        >
          <section 
            className="bg-brand-red rounded-[32px] p-8 md:p-12 flex flex-col items-center text-center gap-6 relative overflow-hidden group"
          >
            <div className="absolute -right-10 -top-10 opacity-10 group-hover:scale-110 transition-transform duration-1000">
               <MapPin size={200} />
            </div>
            <div className="flex flex-col gap-2 relative z-10">
              <h3 className="text-2xl md:text-3xl font-lexend font-black italic uppercase tracking-tighter text-white leading-none">Local Pickup</h3>
              <p className="text-white/80 text-xs md:text-sm font-bold uppercase tracking-tight max-w-md">Skip the shipping and visit us in person.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full relative z-10">
               <div className="bg-black/20 backdrop-blur-md p-6 rounded-2xl flex flex-col gap-2 items-center text-center">
                 <MapPin size={24} className="text-white" />
                 <span className="text-white font-black text-[10px] uppercase tracking-widest opacity-60">Location</span>
                 <p className="text-white font-bold text-xs leading-tight">Burbank, California</p>
               </div>
               <div className="bg-black/20 backdrop-blur-md p-6 rounded-2xl flex flex-col gap-2 items-center text-center">
                 <Clock size={24} className="text-white" />
                 <span className="text-white font-black text-[10px] uppercase tracking-widest opacity-60">Ready Time</span>
                 <p className="text-white font-bold text-xs leading-tight">Ready approximately 45 minutes after order placement</p>
               </div>
               <div className="bg-black/20 backdrop-blur-md p-6 rounded-2xl flex flex-col gap-2 items-center text-center">
                 <Phone size={24} className="text-white" />
                 <span className="text-white font-black text-[10px] uppercase tracking-widest opacity-60">Contact</span>
                 <p className="text-white font-bold text-xs leading-tight">Call ahead to confirm availability<br/>(818) 843-2600</p>
               </div>
            </div>
          </section>
          <p className="text-[10px] text-neutral-500 font-bold leading-relaxed px-6 text-center max-w-2xl mx-auto italic">
            Select "Local Pickup" at checkout to save on shipping costs. You'll receive a notification when your order is ready for pickup. Please bring your order confirmation and a valid ID.
          </p>
        </motion.div>

        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-surface-low rounded-[40px] p-8 md:p-12 border border-white/5 shadow-2xl overflow-hidden relative"
        >
          <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none">
             <Truck size={240} className="rotate-[-15deg]" />
          </div>
          <h3 className="text-3xl font-lexend font-black italic uppercase tracking-tighter mb-6 text-center">Shipping Options</h3>
          <div className="flex flex-col gap-10 max-w-xl mx-auto relative pt-8">
            <div className="absolute left-[31px] top-4 bottom-4 w-px bg-white/10" />
            
            {[
              { icon: <Truck className="text-blue-400" />, title: "USPS First Class", time: "2-7 Business Days", bullet: "Free on orders $50+", desc: "Free standard shipping with tracking included" },
              { icon: <Zap className="text-yellow-400" />, title: "USPS Priority Mail", time: "2-3 Business Days", bullet: "Calculated at checkout", desc: "Faster delivery with priority handling" },
              { icon: <Clock className="text-brand-red" />, title: "Express Shipping", time: "1-2 Business Days", bullet: "Calculated at checkout", desc: "USPS Priority Express and UPS expedited options available" },
            ].map((item, idx) => (
              <div key={idx} className="flex gap-6 items-start">
                <div className="w-16 h-16 shrink-0 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 transition-all shadow-lg z-10 backdrop-blur-sm">
                  {item.icon}
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-3">
                    <h4 className="font-lexend font-black uppercase text-base tracking-tight italic text-white transition-colors">{item.title}</h4>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-brand-red text-[10px] font-black uppercase tracking-widest">{item.time}</span>
                    <div className="flex items-center gap-1.5 px-0.5">
                      <div className="w-1 h-1 bg-brand-red rounded-full" />
                      <span className="text-neutral-500 text-[10px] font-black uppercase tracking-widest">{item.bullet}</span>
                    </div>
                  </div>
                  <p className="text-neutral-500 text-xs font-bold leading-relaxed mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Processing Times */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-surface-low rounded-[32px] p-8 md:p-10 border border-white/5 flex flex-col gap-6"
        >
           <div className="flex flex-col text-center md:text-left">
             <h4 className="text-white font-lexend font-black uppercase italic tracking-tight text-xl mb-4">Processing Times</h4>
             <div className="flex flex-col gap-4">
               <div>
                 <p className="text-brand-red text-[10px] font-black uppercase tracking-widest mb-1">Same-day shipping</p>
                 <p className="text-neutral-400 text-xs font-bold leading-relaxed">
                   Orders placed before 2:00 PM PST ship the same business day
                 </p>
               </div>
               <div>
                 <p className="text-brand-red text-[10px] font-black uppercase tracking-widest mb-1">Next-day shipping</p>
                 <p className="text-neutral-400 text-xs font-bold leading-relaxed">
                   Orders placed after 2:00 PM PST ship the following business day
                 </p>
               </div>
               <div>
                 <p className="text-brand-red text-[10px] font-black uppercase tracking-widest mb-1">Weekend orders</p>
                 <p className="text-neutral-400 text-xs font-bold leading-relaxed">
                   Orders placed on Sunday ship Monday
                 </p>
               </div>
             </div>
           </div>
        </motion.section>

        {/* Packaging & Protection */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-surface-low rounded-[40px] p-8 md:p-12 border border-white/5 shadow-2xl overflow-hidden relative"
        >
          <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none">
             <ShieldCheck size={240} className="rotate-[-15deg]" />
          </div>
          <h3 className="text-3xl font-lexend font-black italic uppercase tracking-tighter mb-6 text-center">Packaging & Protection</h3>
          
          <div className="flex flex-col gap-10 max-w-xl mx-auto relative pt-8">
            <div className="absolute left-[31px] top-4 bottom-4 w-px bg-white/10" />
            
            {[
              { 
                icon: <ShieldCheck size={18} className="text-blue-400" />, 
                title: "Card Protection", 
                desc: "Every single card is placed in a soft sleeve and a rigid top loader or semi-rigid holder for maximum protection." 
              },
              { 
                icon: <Package size={18} className="text-yellow-400" />, 
                title: "Secure Packaging", 
                desc: "Cards are secured between cardboard and placed in bubble mailers to prevent bending and damage during transit." 
              },
              { 
                icon: <Box size={18} className="text-brand-red" />, 
                title: "Team Bags", 
                desc: "Cards are sealed in team bags to protect them from moisture and damage." 
              },
            ].map((item, idx) => (
              <div key={idx} className="flex gap-6 items-start">
                <div className="w-16 h-16 shrink-0 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 transition-all shadow-lg z-10 backdrop-blur-sm">
                  {item.icon}
                </div>
                <div className="flex flex-col gap-1">
                  <h4 className="font-lexend font-black uppercase text-base tracking-tight italic text-white transition-colors">{item.title}</h4>
                  <p className="text-neutral-500 text-xs font-bold leading-relaxed mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Shipping FAQ Dropdown */}
        <motion.section 
          ref={faqRef}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col"
        >
          <button 
            onClick={() => setFaqOpen(!faqOpen)}
            className={`w-full bg-surface-low border p-5 flex items-center justify-between group transition-all shadow-lg ${faqOpen ? 'rounded-t-2xl border-b-0 border-neutral-600' : 'rounded-2xl border-white/10 hover:border-brand-red/30'}`}
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-brand-red/10 rounded-lg text-brand-red">
                <HelpCircle size={20} />
              </div>
              <h3 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">FAQS</h3>
            </div>
            {faqOpen ? (
              <motion.div animate={{ rotate: 180 }}><ChevronDown size={20} className="text-neutral-500" /></motion.div>
            ) : (
              <motion.div animate={{ rotate: 0 }}><ChevronDown size={20} className="text-neutral-500" /></motion.div>
            )}
          </button>

          <AnimatePresence>
            {faqOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="overflow-hidden bg-surface-low border border-t-0 rounded-b-2xl border-neutral-600"
              >
                <div className="flex flex-col gap-3 p-5 pt-0">
                  {[
                    { 
                      q: "Do you ship internationally?", 
                      a: "We currently ship to all 50 US states and Canada." 
                    },
                    { 
                      q: "How can I track my order?", 
                      a: "Once your order has shipped, you will receive a confirmation email with a USPS or UPS tracking number." 
                    },
                    { 
                      q: "What if my package is lost or damaged?", 
                      a: "If your package is lost in transit or arrives damaged, please contact our support team immediately. We provide insured options for higher value shipments." 
                    },
                    { 
                      q: "Can I change my shipping address after placing an order?", 
                      a: "Orders are processed quickly (often within 24 hours). Please contact us immediately if you need to update your shipping information." 
                    },
                    { 
                      q: "Do you offer combined shipping for multiple orders?", 
                      a: "Yes, our logistics team automatically combines multiple orders placed on the same day whenever possible." 
                    },
                    { 
                      q: "What are your shipping rates?", 
                      a: <>Standard shipping <span className="font-bold text-white">starts at $4.95</span> and is <span className="font-bold text-white">FREE on all orders over $50</span>. Priority and Express rates are calculated at checkout based on weight and destination.</>
                    }
                  ].map((faq, i) => (
                    <div key={i} className={`flex flex-col border rounded-2xl transition-all duration-300 ${expandedFaqIndex === i ? 'bg-black/40 border-brand-red/30 shadow-[0_0_20px_rgba(255,50,50,0.05)]' : 'border-white/5 bg-white/[0.02]'}`}>
                      <button 
                        onClick={() => setExpandedFaqIndex(expandedFaqIndex === i ? null : i)}
                        className="flex items-center justify-between p-4 text-left group"
                      >
                        <div className="flex items-center gap-3 pr-4">
                          <span className={`text-sm font-bold italic transition-colors ${expandedFaqIndex === i ? 'text-white' : 'text-neutral-400 group-hover:text-neutral-200'}`}>{faq.q}</span>
                        </div>
                        {expandedFaqIndex === i ? (
                          <motion.div animate={{ rotate: 180 }}><ChevronDown size={14} className="text-brand-red shrink-0" /></motion.div>
                        ) : (
                          <motion.div animate={{ rotate: 0 }}><ChevronDown size={14} className="text-neutral-600 shrink-0" /></motion.div>
                        )}
                      </button>
                      <AnimatePresence>
                        {expandedFaqIndex === i && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="text-neutral-500 text-xs font-medium leading-relaxed px-4 pb-4 pl-8.5">
                              {faq.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.section>

        {/* FAQ Placeholder */}
        <section className="text-center py-10 opacity-40">
           <p className="text-[10px] font-black uppercase tracking-[0.3em] text-neutral-500">Official Burbank Sportscards Shipping Policy</p>
        </section>
      </div>
    </div>
  );
}

