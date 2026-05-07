import React from 'react';
import { useNavigate } from 'react-router-dom';
import { IMAGES } from '../constants';
import { 
  ArrowLeft, Banknote, HelpCircle, 
  ChevronDown, Phone, Mail, Store, 
  Truck, Search, Wallet, HandCoins,
  ShieldCheck, Clock, CheckCircle2, AlertCircle, X, Users
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function BuyingScreen() {
  const navigate = useNavigate();
  const [faqModalOpen, setFaqModalOpen] = React.useState(false);
  const [scheduleOpen, setScheduleOpen] = React.useState(false);
  const [noBuyOpen, setNoBuyOpen] = React.useState(false);
  const [inStoreModalOpen, setInStoreModalOpen] = React.useState(false);
  const [mailInModalOpen, setMailInModalOpen] = React.useState(false);
  const [expandedFaqIndex, setExpandedFaqIndex] = React.useState<number | null>(null);
  const faqRef = React.useRef<HTMLDivElement>(null);
  const scheduleRef = React.useRef<HTMLDivElement>(null);
  const noBuyRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (inStoreModalOpen || mailInModalOpen || faqModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [inStoreModalOpen, mailInModalOpen, faqModalOpen]);

  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      if (faqRef.current && !faqRef.current.contains(target)) {
        // No longer using inline FAQ
      }
      if (scheduleRef.current && !scheduleRef.current.contains(target)) {
        setScheduleOpen(false);
      }
      if (noBuyRef.current && !noBuyRef.current.contains(target)) {
        setNoBuyOpen(false);
      }
    }
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <div className="bg-surface-lowest min-h-screen">
      {/* Header */}
      <header className="sticky top-0 left-0 z-50 w-full bg-black/95 backdrop-blur-md border-b border-white/10 flex justify-between items-center px-4 h-16 shadow-2xl">
        <button onClick={() => navigate('/profile', { state: { subScreen: 'account' } })} className="p-2 hover:bg-white/5 rounded-full transition-all text-white active:scale-90">
          <ArrowLeft size={20} />
        </button>
        <h1 className="font-lexend font-black uppercase tracking-[0.2em] text-xl text-white text-center">
          Sell To Us
        </h1>
        <div className="w-10" />
      </header>

      {/* FAQ Modal */}
      <AnimatePresence>
        {faqModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFaqModalOpen(false)}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-surface-low border border-white/10 rounded-[32px] overflow-hidden shadow-2xl flex flex-col max-h-[85vh]"
            >
              {/* Modal Header */}
              <div className="p-6 md:p-8 border-b border-white/5 flex items-center justify-between bg-surface-low z-20 shrink-0">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-brand-red/10 rounded-xl flex items-center justify-center text-brand-red">
                    <HelpCircle size={20} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-lexend font-black italic uppercase tracking-tighter text-white">Selling FAQs</h2>
                    <p className="text-neutral-500 text-[10px] uppercase font-black tracking-widest leading-none mt-1">Common Questions & Answers</p>
                  </div>
                </div>
                <button 
                  onClick={() => setFaqModalOpen(false)}
                  className="p-2 hover:bg-white/5 rounded-full transition-colors text-white active:scale-90"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="overflow-y-auto p-6 md:p-8 custom-scrollbar flex-1">
                <div className="flex flex-col gap-8">
                  {[
                    {
                      title: "General Selling",
                      items: [
                        {
                          q: "How do I sell you cards?",
                          a: "Visit us during Public Buying Hours (listed above). Sign up on our in-store waitlist; we’ll let you know when one of our vetted experts is ready."
                        },
                        {
                          q: "How does walking in to sell work?",
                          a: "Once you sign up on the in-store waitlist, you can browse the store or step out. We’ll text you when it’s your turn so we can serve everyone efficiently."
                        },
                        {
                          q: "How should I bring my cards in to sell?",
                          a: "Please bring cards organized and ready for review. If a collection is unorganized or too large for a walk-in, we may ask you to schedule an appointment."
                        },
                        {
                          q: "What percent of market do you purchase cards at?",
                          a: "Rates vary based on the desirability and rarity of each card. We provide competitive, instant offers for strong inventory."
                        },
                        {
                          q: "What cards do you not purchase?",
                          a: "We do not purchase commons or bulk. For large collections, please reach out via the Appointment FAQ before visiting."
                        },
                        {
                          q: "Do you offer store credit?",
                          a: "Yes—choose store credit to receive 10% more than our cash offer."
                        }
                      ]
                    },
                    {
                      title: "Appointments",
                      items: [
                        {
                          q: "Should I make an appointment?",
                          a: "Inquire about an appointment for large collections that require extra time. We will schedule a slot if the items meet our current buying parameters."
                        },
                        {
                          q: "How long is an appointment?",
                          a: "Depending on size and value, appointments range from 15 minutes to several hours."
                        },
                        {
                          q: "Do you travel to buy collections?",
                          a: "Rarely. We only travel for exceptional collections under extenuating circumstances."
                        },
                        {
                          q: "Can I mail you my collection?",
                          a: "Yes, provided we are able to agree on a price for the collection beforehand."
                        }
                      ]
                    },
                    {
                      title: "Payout Options",
                      items: [
                        {
                          q: "How do you pay sellers?",
                          a: "We offer Zelle, PayPal, Check, and Cash (Cash is for deals under $1,000)."
                        }
                      ]
                    }
                  ].map((section, sIdx) => (
                    <div key={sIdx} className="flex flex-col gap-4">
                      <h3 className="text-sm font-lexend font-black italic uppercase tracking-widest text-brand-red border-b border-white/5 pb-2">
                        {section.title}
                      </h3>
                      <div className="flex flex-col gap-2">
                        {section.items.map((faq, i) => (
                          <div key={i} className={`flex flex-col border rounded-2xl transition-all duration-300 ${expandedFaqIndex === (sIdx * 10 + i) ? 'bg-black/40 border-brand-red/30' : 'border-white/5 bg-white/[0.02]'}`}>
                            <button 
                              onClick={() => setExpandedFaqIndex(expandedFaqIndex === (sIdx * 10 + i) ? null : (sIdx * 10 + i))}
                              className="flex items-center justify-between p-4 text-left group"
                            >
                              <div className="flex items-center gap-3 pr-4">
                                <span className={`text-sm font-bold italic transition-colors ${expandedFaqIndex === (sIdx * 10 + i) ? 'text-white' : 'text-neutral-400 group-hover:text-neutral-200'}`}>{faq.q}</span>
                              </div>
                              <ChevronDown size={14} className={`shrink-0 transition-transform duration-300 ${expandedFaqIndex === (sIdx * 10 + i) ? 'rotate-180 text-brand-red' : 'text-neutral-600'}`} />
                            </button>
                            <AnimatePresence>
                              {expandedFaqIndex === (sIdx * 10 + i) && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: "auto" }}
                                  exit={{ opacity: 0, height: 0 }}
                                  className="overflow-hidden"
                                >
                                  <div className="text-neutral-400 text-xs font-medium leading-relaxed px-4 pb-4 pl-4 border-t border-white/5 pt-3">
                                    {faq.a}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      
      {/* In-Store Modal */}
      <AnimatePresence>
        {inStoreModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setInStoreModalOpen(false)}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-surface-low border border-white/10 rounded-[32px] overflow-hidden shadow-2xl flex flex-col max-h-[85vh]"
            >
              {/* Modal Header - Fixed at top */}
              <div className="p-6 md:p-8 border-b border-white/5 flex items-center justify-between bg-surface-low z-20 shrink-0">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-brand-red/10 rounded-xl flex items-center justify-center text-brand-red">
                    <Store size={20} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-lexend font-black italic uppercase tracking-tighter text-white">How It Works</h2>
                    <p className="text-neutral-500 text-[10px] uppercase font-black tracking-widest leading-none mt-1">In-Store Selling Process</p>
                  </div>
                </div>
                <button 
                  onClick={() => setInStoreModalOpen(false)}
                  className="p-2 hover:bg-white/5 rounded-full transition-colors text-white active:scale-90"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="overflow-y-auto p-6 md:p-10 custom-scrollbar flex-1">
                <div className="flex flex-col gap-10 relative">
                  <div className="absolute left-[19px] top-4 bottom-4 w-px bg-white/5" />
                  
                  {[
                    {
                      step: "01",
                      title: "Check Selling Hours",
                      desc: "View our full Selling Hours & FAQ page for the complete schedule. We buy Tuesday through Saturday. Sundays and Mondays are reserved for processing new inventory. We are also closed for buying the week of the National Sports Cards Convention, the West Coast Card Show, and most federal holidays."
                    },
                    {
                      step: "02",
                      title: "Prepare Your Collection",
                      desc: "Bring your cards organized and easy to review. If a collection is too difficult for our buyers to assess, we may ask you to organize it and come back another time. Being prepared helps us serve every seller efficiently."
                    },
                    {
                      step: "03",
                      title: "Sign In",
                      desc: "When you arrive at 935 N Hollywood Way, sign up on our waitlist. Average wait times are between 10 and 20 minutes. You're free to browse the store or step out while you wait. We'll notify you when it's your turn to sit with a buyer."
                    },
                    {
                      step: "04",
                      title: "Expert Evaluation & Offer",
                      desc: "Our selling team reviews your collection and makes a competitive offer. We're consistently among the strongest buyers in the industry across most categories."
                    },
                    {
                      step: "05",
                      title: "Get Paid Same Day",
                      desc: "Accept your offer and choose how you'd like to be paid. We offer Zelle, PayPal, Check, and Cash for deals under $1,000. Or opt for store credit and receive a 10% bonus on top of the cash offer."
                    }
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-6 relative z-10">
                      <div className="w-10 h-10 shrink-0 rounded-xl bg-white text-black flex items-center justify-center font-lexend font-black italic text-base shadow-lg border border-white/20">
                        {item.step}
                      </div>
                      <div className="flex flex-col gap-2 pt-1">
                        <h4 className="text-lg font-lexend font-black italic uppercase tracking-tighter text-white">{item.title}</h4>
                        <p className="text-neutral-400 text-xs font-medium leading-relaxed opacity-80">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-12 flex flex-col gap-4">
                  <div className="p-5 rounded-2xl bg-white/5 border border-white/10 flex flex-col gap-3">
                    <div className="flex items-center gap-2 text-white">
                      <Clock size={16} className="text-brand-red" />
                      <span className="text-xs font-black uppercase tracking-tighter italic">Appointment Required</span>
                    </div>
                    <p className="text-neutral-400 text-[11px] font-medium leading-relaxed">
                      Appointment required for larger collections. If you have more than 50 premium cards or more than 5,000 bulk/buy list cards, please reach out in advance so we can schedule dedicated time with our selling team.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-brand-red/5 border border-brand-red/10 flex flex-col gap-3">
                    <div className="flex items-center gap-2 text-brand-red">
                      <AlertCircle size={16} />
                      <span className="text-xs font-black uppercase tracking-tighter italic">Pokemon Note</span>
                    </div>
                    <p className="text-neutral-400 text-[11px] font-medium leading-relaxed">
                      We do not buy large Pokemon collections or vintage Pokemon collections on Thursdays. Our TCG specialist is not available that day. Walk-ins on Thursdays are welcome for TCG wax, graded cards, and small modern raw collections.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col gap-4 shadow-xl mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-brand-red/10 rounded-xl flex items-center justify-center text-brand-red">
                        <Mail size={18} />
                      </div>
                      <h4 className="text-lg font-lexend font-black italic uppercase tracking-tighter text-white">Need an appointment?</h4>
                    </div>
                    <p className="text-neutral-400 text-xs font-medium leading-relaxed">
                      Reach out in advance and provide details about your collection so our selling team can prepare.
                    </p>
                    <div className="pt-4 border-t border-white/5 flex items-center justify-center">
                      <span className="text-brand-red font-black italic uppercase tracking-tighter text-sm">buying@burbankcards.com</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Mail-In Modal */}
      <AnimatePresence>
        {mailInModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMailInModalOpen(false)}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-surface-low border border-white/10 rounded-[32px] overflow-hidden shadow-2xl flex flex-col max-h-[85vh]"
            >
              {/* Modal Header */}
              <div className="p-6 md:p-8 border-b border-white/5 flex items-center justify-between bg-surface-low z-20 shrink-0">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-400/10 rounded-xl flex items-center justify-center text-blue-400">
                    <Truck size={20} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-lexend font-black italic uppercase tracking-tighter text-white">Mail-In Selling</h2>
                    <p className="text-neutral-500 text-[10px] uppercase font-black tracking-widest leading-none mt-1">Remote Evaluation Process</p>
                  </div>
                </div>
                <button 
                  onClick={() => setMailInModalOpen(false)}
                  className="p-2 hover:bg-white/5 rounded-full transition-colors text-white active:scale-90"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="overflow-y-auto p-6 md:p-10 custom-scrollbar flex-1">
                <div className="flex flex-col gap-10 relative">
                  <div className="absolute left-[19px] top-4 bottom-4 w-px bg-white/5" />
                  
                  {[
                    {
                      step: "01",
                      title: "Submit Your Collection Details",
                      desc: "Fill out the form below with photos and a thorough description: sport, years, key cards, approximate size, and condition. The more detail you provide, the faster we can assess.",
                      showBox: true
                    },
                    {
                      step: "02",
                      title: "We Review & Make a Preliminary Offer",
                      desc: <>Our selling team evaluates your submission and reaches out within <span className="text-white font-black italic">1 to 3 business days</span>. For larger or high-value collections, we may schedule a call to discuss further.</>
                    },
                    {
                      step: "03",
                      title: "Agree on Terms Before Shipping",
                      desc: "We'll work with you to agree on a price range before you ship anything. Once we're aligned, we provide shipping instructions and packing guidance to protect your cards in transit."
                    },
                    {
                      step: "04",
                      title: "Final Inspection & Payment",
                      desc: <>After receiving and inspecting your cards in person, we confirm the final offer. Accept and we process payment via <span className="text-white font-black italic">ACH, Check, or PayPal</span>. You can also choose store credit for a 10% bonus.</>
                    }
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-6 relative z-10">
                      <div className="w-10 h-10 shrink-0 rounded-xl bg-white text-black flex items-center justify-center font-lexend font-black italic text-base shadow-lg border border-white/20">
                        {item.step}
                      </div>
                      <div className="flex flex-col gap-2 pt-1 flex-1">
                        <h4 className="text-lg font-lexend font-black italic uppercase tracking-tighter text-white">{item.title}</h4>
                        <p className="text-neutral-400 text-xs font-medium leading-relaxed opacity-80">{item.desc}</p>
                        {item.step === "01" && (
                          <div className="mt-4 p-3 bg-brand-red/10 border border-brand-red/20 rounded-xl text-center group active:scale-95 transition-transform cursor-pointer">
                            <span className="text-[10px] font-black uppercase tracking-widest text-brand-red italic">Tell us what you have</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Removed Response/Contact/Payment/GotIt boxes */}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="max-w-4xl mx-auto px-4 py-8 mb-24 flex flex-col gap-10">
        
        {/* Wait Time Box */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-surface-low rounded-[32px] border border-white/5 p-6 flex flex-col gap-4 relative overflow-hidden group shadow-2xl"
        >
          {/* Live Badge */}
          <div className="absolute top-6 right-6 flex items-center gap-2">
            <div className="flex items-center gap-1.5 bg-green-500/10 px-3 py-1 rounded-full border border-green-500/20">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
              <span className="text-[10px] font-black uppercase tracking-widest text-green-500">Live</span>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-500">Estimated Shop Wait Time</span>
            <div className="flex items-baseline gap-2">
              <h2 className="text-4xl font-lexend font-black italic uppercase tracking-tighter text-white text-glow-white">20</h2>
              <span className="text-xl font-lexend font-black italic uppercase tracking-tighter text-brand-red">Minutes</span>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-4 border-t border-white/5 relative z-10">
            <div className="flex items-center gap-2 text-neutral-400">
              <Users size={14} className="text-brand-red" />
              <span className="text-sm font-bold whitespace-nowrap text-white">4 people in line</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-white/10 shrink-0" />
            <span className="text-[10px] font-medium text-neutral-500 italic">Average wait time to sit with a buyer</span>
          </div>

          {/* Background Decoration */}
          <div className="absolute -bottom-10 -right-10 opacity-[0.03] rotate-12 pointer-events-none group-hover:scale-110 transition-transform duration-1000">
            <Clock size={160} />
          </div>
        </motion.div>

        {/* Dropdowns for Schedule and Policy */}
        <div className="flex flex-col gap-3 -mt-6">
          <div ref={scheduleRef} className="bg-surface-low rounded-[24px] border border-white/5 overflow-hidden transition-all shadow-xl">
            <button 
              onClick={() => {
                setScheduleOpen(prev => !prev);
                setNoBuyOpen(false);
                setFaqModalOpen(false);
              }}
              className="w-full p-5 flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-neutral-400 group-hover:text-white transition-colors">
                  <Clock size={16} />
                </div>
                <span className="text-[11px] font-black uppercase tracking-widest text-neutral-400 group-hover:text-white transition-colors">Weekly Schedule</span>
              </div>
              <ChevronDown size={18} className={`text-neutral-500 transition-transform duration-300 ${scheduleOpen ? 'rotate-180 text-brand-red' : ''}`} />
            </button>
            <AnimatePresence>
              {scheduleOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 pt-2 flex flex-col gap-4">
                    <div className="flex flex-col gap-3">
                      {[
                        { day: 'Tuesday', index: 2 },
                        { day: 'Wednesday', index: 3 },
                        { day: 'Thursday', index: 4 },
                        { day: 'Friday', index: 5 },
                        { day: 'Saturday', index: 6 }
                      ].map((item) => {
                        const isToday = new Date().getDay() === item.index;
                        return (
                          <div key={item.day} className="flex items-center justify-between py-2.5 border-b border-white/5">
                            <div className="flex items-center gap-2">
                              <span className={`text-[10px] font-black uppercase tracking-widest ${isToday ? 'text-brand-red' : 'text-neutral-500'}`}>
                                {item.day} {isToday && '(Today)'}
                              </span>
                              {isToday && <div className="w-1 h-1 rounded-full bg-brand-red animate-pulse" />}
                            </div>
                            <span className="text-sm font-bold text-white italic">10AM - 5PM</span>
                          </div>
                        );
                      })}
                    </div>
                    <div className="pt-4 border-t border-white/5">
                       <div className="text-[11px] font-medium text-neutral-400 leading-relaxed italic flex items-center gap-2">
                         <div className="w-1 h-1 rounded-full bg-brand-red" />
                         Other than that, buyers are in store and available during the above hours.
                       </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div ref={noBuyRef} className="bg-surface-low rounded-[24px] border border-white/5 overflow-hidden transition-all shadow-xl">
            <button 
              onClick={() => {
                setNoBuyOpen(prev => !prev);
                setScheduleOpen(false);
                setFaqModalOpen(false);
              }}
              className="w-full p-5 flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-brand-red/10 flex items-center justify-center text-brand-red">
                  <X size={16} />
                </div>
                <span className="text-[11px] font-black uppercase tracking-widest text-neutral-400 group-hover:text-white transition-colors">Days We Do Not Buy</span>
              </div>
              <ChevronDown size={18} className={`text-neutral-500 transition-transform duration-300 ${noBuyOpen ? 'rotate-180 text-brand-red' : ''}`} />
            </button>
            <AnimatePresence>
              {noBuyOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 pt-2 flex flex-col gap-4">
                    <div className="flex flex-col gap-3">
                      <div className="flex gap-3 items-start">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-red mt-1.5 shrink-0" />
                        <p className="text-sm font-medium text-neutral-300 leading-relaxed">
                          We do not buy on <span className="text-white font-black italic">Sundays or Mondays</span>. We use these days to process new inventory.
                        </p>
                      </div>
                      <div className="flex gap-3 items-start">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-red mt-1.5 shrink-0" />
                        <p className="text-sm font-medium text-neutral-300 leading-relaxed">
                          We do not buy in store the week of the <span className="text-brand-red font-black italic">National Sports Cards Convention</span>, and the week of the <span className="text-brand-red font-black italic">West Coast Card Show</span>.
                        </p>
                      </div>
                      <div className="flex gap-3 items-start">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-red mt-1.5 shrink-0" />
                        <p className="text-sm font-medium text-neutral-300 leading-relaxed">
                          We also do not buy in store on most federal holidays.
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* We Buy / We Don't Buy / Bulk Note Group */}
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             {/* We Buy */}
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.1 }}
               className="bg-surface-low p-8 rounded-[32px] border border-white/5 flex flex-col gap-6 relative overflow-hidden group shadow-xl"
             >
               <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none transition-transform duration-700 group-hover:scale-110">
                 <CheckCircle2 size={120} />
               </div>
               <div className="flex items-center gap-3 relative z-10">
                 <div className="w-10 h-10 bg-green-500/10 rounded-xl flex items-center justify-center text-green-500 border border-green-500/20 shadow-inner">
                   <CheckCircle2 size={20} />
                 </div>
                 <h3 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">We Buy</h3>
               </div>
               <ul className="flex flex-col gap-3 relative z-10">
                 {[
                   "Sports cards (all sports, vintage 1969 and earlier)",
                   "Graded cards (PSA, BGS, SGC, etc.)",
                   "Rookie cards, inserts, parallels, autos",
                   "Game-used and memorabilia cards",
                   "TCG cards (Pokemon, Magic, One Piece)",
                   "Sealed hobby boxes and packs",
                   "Premium singles of any era"
                 ].map((item, idx) => (
                   <li key={idx} className="flex gap-3 items-start">
                     <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-1.5 shrink-0 shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
                     <span className="text-neutral-400 text-xs font-bold leading-tight group-hover:text-neutral-300 transition-colors">{item}</span>
                   </li>
                 ))}
               </ul>
             </motion.div>

             {/* We Don't Buy */}
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.15 }}
               className="bg-surface-low p-8 rounded-[32px] border border-white/5 flex flex-col gap-6 relative overflow-hidden group shadow-xl"
             >
               <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none transition-transform duration-700 group-hover:scale-110">
                 <AlertCircle size={120} />
               </div>
               <div className="flex items-center gap-3 relative z-10">
                 <div className="w-10 h-10 bg-brand-red/10 rounded-xl flex items-center justify-center text-brand-red border border-brand-red/20 shadow-inner">
                   <AlertCircle size={20} />
                 </div>
                 <h3 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">We Don't Buy</h3>
               </div>
               <ul className="flex flex-col gap-3 relative z-10">
                 {[
                   "Commons or bulk from any sport or TCG",
                   "Damaged or heavily worn cards",
                   "Counterfeit or reprint cards"
                 ].map((item, idx) => (
                   <li key={idx} className="flex gap-3 items-start">
                     <div className="w-1.5 h-1.5 rounded-full bg-brand-red mt-1.5 shrink-0 shadow-[0_0_8px_rgba(255,50,50,0.5)]" />
                     <span className="text-neutral-400 text-xs font-bold leading-tight group-hover:text-neutral-300 transition-colors">{item}</span>
                   </li>
                 ))}
               </ul>
             </motion.div>
          </div>

          {/* Beckett Note */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="p-6 bg-surface-low rounded-[24px] border border-white/5 shadow-xl flex flex-col gap-3 text-center"
          >
            <p className="text-neutral-400 text-[11px] font-medium leading-relaxed px-4">
              <span className="text-white font-black italic uppercase tracking-tight">Bulk Note:</span> Have lower-end cards in bulk? Check our Buy List on Beckett Marketplace for items we're actively looking to purchase at set prices. This is the best option for high-volume, lower-value inventory.
            </p>
            <div className="">
              <a 
                href="https://marketplace.beckett.com/burbanksportscards_21/custom/108" 
                target="_blank" 
                rel="no-referrer"
                className="text-brand-red font-black italic uppercase tracking-widest text-[10px] underline decoration-brand-red/50 hover:decoration-brand-red transition-all"
              >
                Buy List on Beckett Marketplace
              </a>
            </div>
          </motion.div>
        </div>

        {/* Buying Channels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
           <motion.button 
             onClick={() => setInStoreModalOpen(true)}
             initial={{ opacity: 0, x: -20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ delay: 0.1 }}
             className="bg-surface-low p-8 rounded-[32px] border border-white/5 flex flex-col gap-4 group hover:border-brand-red/30 transition-all text-left relative overflow-hidden active:scale-[0.98]"
           >
             <div className="absolute top-0 right-0 p-8 opacity-[0.02] pointer-events-none group-hover:scale-110 transition-transform duration-700">
               <Store size={100} />
             </div>
             <div className="w-12 h-12 bg-brand-red/10 rounded-xl flex items-center justify-center text-brand-red mb-2 relative z-10">
               <Store size={24} />
             </div>
             <h3 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white relative z-10">In-Store Selling</h3>
             <p className="text-neutral-500 text-xs font-bold leading-relaxed relative z-10">
               Visit our Burbank facility for an on-the-spot evaluation. Small collections are welcome anytime. <span className="text-brand-red font-black">HOW IT WORKS →</span>
             </p>
           </motion.button>

           <motion.button 
             onClick={() => setMailInModalOpen(true)}
             initial={{ opacity: 0, x: 20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ delay: 0.1 }}
             className="bg-surface-low p-8 rounded-[32px] border border-white/5 flex flex-col gap-4 group hover:border-brand-red/30 transition-all text-left relative overflow-hidden active:scale-[0.98]"
           >
             <div className="absolute top-0 right-0 p-8 opacity-[0.02] pointer-events-none group-hover:scale-110 transition-transform duration-700">
               <Truck size={100} />
             </div>
             <div className="w-12 h-12 bg-blue-400/10 rounded-xl flex items-center justify-center text-blue-400 mb-2 relative z-10">
               <Truck size={24} />
             </div>
             <h3 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white relative z-10">Mail-In Process</h3>
             <p className="text-neutral-500 text-xs font-bold leading-relaxed relative z-10">
               Can't make it to Burbank? We accept mail-in submissions nationwide. <span className="text-brand-red font-black">HOW IT WORKS →</span>
             </p>
           </motion.button>
        </div>

        {/* Buying Process REMOVED */}

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-brand-red rounded-[32px] p-8 md:p-12 flex flex-col items-center text-center gap-6 relative overflow-hidden group shadow-2xl"
        >
          <div className="absolute -right-10 -top-10 opacity-10 group-hover:scale-110 transition-transform duration-1000">
             <Banknote size={200} />
          </div>
          <div className="flex flex-col gap-2 relative z-10">
            <h3 className="text-2xl md:text-3xl font-lexend font-black italic uppercase tracking-tighter text-white leading-none text-glow-white">Ready to Sell?</h3>
            <p className="text-white/80 text-xs md:text-sm font-bold uppercase tracking-tight max-w-md">Our selling team is ready to talk about your collection.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full relative z-10">
             <div className="bg-black/20 backdrop-blur-md p-6 rounded-2xl flex flex-col gap-2 items-center text-center border border-white/10">
               <Mail size={24} className="text-white" />
               <span className="text-white font-black text-[10px] uppercase tracking-widest opacity-60">Email Selling Dept</span>
               <p className="text-white font-bold text-xs leading-tight">buying@burbankcards.com</p>
             </div>
             <div className="bg-black/20 backdrop-blur-md p-6 rounded-2xl flex flex-col gap-2 items-center text-center border border-white/10">
               <Phone size={24} className="text-white" />
               <span className="text-white font-black text-[10px] uppercase tracking-widest opacity-60">Call to Schedule</span>
               <p className="text-white font-bold text-xs leading-tight">(818) 843-2600</p>
             </div>
          </div>
        </motion.div>

        {/* Selling FAQs Trigger */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col"
        >
          <button 
            onClick={() => {
              setFaqModalOpen(true);
              setScheduleOpen(false);
              setNoBuyOpen(false);
            }}
            className="w-full bg-surface-low border border-white/10 p-5 flex items-center justify-between group transition-all shadow-lg rounded-2xl hover:border-brand-red/30 active:scale-[0.98]"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-brand-red/10 rounded-lg text-brand-red">
                <HelpCircle size={20} />
              </div>
              <h3 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">Selling FAQs</h3>
            </div>
            <div className="p-2 rounded-full bg-white/5 text-neutral-500 group-hover:text-white transition-colors">
              <ArrowLeft size={16} className="rotate-180" />
            </div>
          </button>
        </motion.section>

        {/* Footer info */}
        <section className="text-center py-10 opacity-40">
           <p className="text-[10px] font-black uppercase tracking-[0.3em] text-neutral-500">Official Burbank Sportscards Selling Policy</p>
        </section>
      </div>
    </div>
  );
}
