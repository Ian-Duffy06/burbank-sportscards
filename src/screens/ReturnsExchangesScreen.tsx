import React from 'react';
import { useNavigate } from 'react-router-dom';
import { IMAGES } from '../constants';
import { 
  ArrowLeft, ArrowLeftRight, HelpCircle, 
  ChevronDown, Phone, Mail, FileText, 
  AlertCircle, CheckCircle2, ShieldAlert, Package
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ReturnsExchangesScreen() {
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
          Returns
        </h1>
        <div className="w-10" />
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8 mb-24 flex flex-col gap-10">
        
        {/* Quick Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-brand-red rounded-[32px] p-8 md:p-12 flex flex-col items-center text-center gap-6 relative overflow-hidden group"
        >
          <div className="absolute -right-10 -top-10 opacity-10 group-hover:scale-110 transition-transform duration-1000">
             <HelpCircle size={200} />
          </div>
          <div className="flex flex-col gap-2 relative z-10">
            <h3 className="text-2xl md:text-3xl font-lexend font-black italic uppercase tracking-tighter text-white leading-none">Need Help?</h3>
            <p className="text-white/80 text-xs md:text-sm font-bold uppercase tracking-tight max-w-md">Questions? We're happy to help!</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full relative z-10">
             <div className="bg-black/20 backdrop-blur-md p-6 rounded-2xl flex flex-col gap-2 items-center text-center">
               <Mail size={24} className="text-white" />
               <span className="text-white font-black text-[10px] uppercase tracking-widest opacity-60">Email Us</span>
               <p className="text-white font-bold text-xs leading-tight">info@burbankcards.com</p>
             </div>
             <div className="bg-black/20 backdrop-blur-md p-6 rounded-2xl flex flex-col gap-2 items-center text-center">
               <Phone size={24} className="text-white" />
               <span className="text-white font-black text-[10px] uppercase tracking-widest opacity-60">Call Us</span>
               <p className="text-white font-bold text-xs leading-tight">(818) 843-2600</p>
             </div>
          </div>
        </motion.div>

        {/* Policy Details */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-surface-low rounded-[40px] p-8 md:p-12 border border-white/5 shadow-2xl overflow-hidden relative"
        >
          <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none">
             <ArrowLeftRight size={240} className="rotate-[-15deg]" />
          </div>
          <h3 className="text-3xl font-lexend font-black italic uppercase tracking-tighter mb-6 text-center">Our Policy</h3>
          
          <div className="flex flex-col gap-10 max-w-xl mx-auto relative pt-8">
            <div className="absolute left-[31px] top-4 bottom-4 w-px bg-white/10" />
            
            {[
              { 
                icon: <ShieldAlert className="text-brand-red" />, 
                title: "Return Policy", 
                desc: "Due to the volatile nature of the sports card market, all sales are final. Returns are not accepted, outside of defective products." 
              },
              { 
                icon: <AlertCircle className="text-blue-400" />, 
                title: "Order Errors", 
                desc: "If there is an error with your order (incorrect or defective item received), please contact us within 48 hours of delivery to resolve the issue." 
              },
              { 
                icon: <CheckCircle2 className="text-green-400" />, 
                title: "Exchanges", 
                desc: "Exchanges are treated as returns. We will offer an exchange or compensation if there is an issue with your order (see valid issues above)." 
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

        {/* FAQs Dropdown */}
        <motion.section 
          ref={faqRef}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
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
              <h3 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">Return FAQs</h3>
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
                      q: "How do I start a return?", 
                      a: "For eligible items, please email info@burbankcards.com with your order number and reason for return." 
                    },
                    { 
                      q: "Who pays for return shipping?", 
                      a: "Return shipping costs are the responsibility of the customer unless the return is due to an error on our part." 
                    },
                    { 
                      q: "What if I received a damaged card?", 
                      a: "We take great pride in our packaging to prevent damage. If you believe a card was damaged in transit, please contact us immediately with photos of the packaging." 
                    },
                    { 
                      q: "When will I receive my refund?", 
                      a: "Refunds are processed within 2-4 business days once the returned item is received and inspected at our Burbank facility." 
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

        {/* Footer info */}
        <section className="text-center py-10 opacity-40">
           <p className="text-[10px] font-black uppercase tracking-[0.3em] text-neutral-500">Official Burbank Sportscards Return Policy</p>
        </section>
      </div>
    </div>
  );
}
