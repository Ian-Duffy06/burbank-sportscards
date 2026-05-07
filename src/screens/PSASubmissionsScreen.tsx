import { IMAGES } from '../constants';
import { 
  ArrowLeft, Clock, Truck, PackageCheck, Verified, Download, Info,
  Search, ShieldCheck, Zap, HelpCircle, MapPin, Mail, Phone,
  FileText, Coins, Award, Package, ChevronDown, ChevronUp, ExternalLink, ChevronRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useRef, useEffect } from 'react';

export default function PSASubmissionsScreen() {
  const faqRef = useRef<HTMLElement>(null);
  const submitRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const [isSubmitDropdownOpen, setIsSubmitDropdownOpen] = useState(false);
  const [isFaqDropdownOpen, setIsFaqDropdownOpen] = useState(false);
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      
      // Check if we clicked outside the "What Can You Submit" section
      if (isSubmitDropdownOpen && submitRef.current && !submitRef.current.contains(target)) {
        setIsSubmitDropdownOpen(false);
      }
      
      // Check if we clicked outside the "FAQ" section
      if (isFaqDropdownOpen && faqRef.current && !faqRef.current.contains(target)) {
        setIsFaqDropdownOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isSubmitDropdownOpen, isFaqDropdownOpen]);
  const today = new Date().getDay();
  const isSun = today === 0;
  const isMonSat = today >= 1 && today <= 6;
  
  const services = [
    { name: 'Express', price: '$150/card', time: '15-day turnaround', desc: 'For high-value cards requiring rapid authentication.' },
    { name: 'Regular', price: '$75/card', time: '20-day turnaround', desc: 'Our most popular service for mid-to-high value collectibles.' },
    { name: 'Value Plus', price: '$40/card', time: '25-day turnaround', desc: 'The best balance of value and speed for modern cards.' },
    { name: 'Value', price: '$25/card', time: '65-day turnaround', desc: 'Economical choice for larger submissions of modern cards.' },
  ];

  const categories = [
    { name: 'Trading Cards', icon: <FileText size={20} /> },
    { name: 'Autographs', icon: <Award size={20} /> },
    { name: 'Tickets', icon: <PackageCheck size={20} /> },
    { name: 'Sealed Packs', icon: <Package size={20} /> },
    { name: 'Funko Pops', icon: <Award size={20} /> },
    { name: 'Memorabilia', icon: <Award size={20} /> },
  ];

  return (
    <div className="bg-surface-lowest min-h-screen">
      {/* Sticky Refined Header (Matches App Style) */}
      <header className="sticky top-0 left-0 z-50 w-full bg-black/95 backdrop-blur-md border-b border-white/10 flex justify-between items-center px-4 h-16 shadow-2xl">
        <button onClick={() => navigate('/profile', { state: { subScreen: 'account' } })} className="p-2 hover:bg-white/5 rounded-full transition-all text-white active:scale-90">
          <ArrowLeft size={20} />
        </button>
        <h1 className="font-lexend font-black uppercase tracking-[0.2em] text-xl text-white text-center">
          PSA X BURBANK
        </h1>
        <div className="w-10" />
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8 mb-24 flex flex-col gap-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
        
        {/* Main Hero Section */}
        <div className="flex flex-col gap-1.5">
          <section className="relative aspect-[16/9] md:aspect-[21/9] rounded-3xl overflow-hidden flex items-center border border-white/10 group shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <div className="absolute inset-0 z-0">
              <img src={IMAGES.psaHero} className="w-full h-full object-cover grayscale opacity-30 transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
            </div>
            <div className="relative z-10 p-8 md:p-12 w-full max-w-2xl">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-3 mb-4"
              >
                <div className="bg-white text-black font-black text-[10px] px-3 py-1 rounded uppercase tracking-[0.3em]">PSA</div>
                <div className="w-1 h-1 bg-white/30 rounded-full" />
                <span className="text-white/60 text-[10px] font-black uppercase tracking-[0.2em]">Official Submission Center</span>
              </motion.div>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-2xl md:text-3xl font-lexend font-black italic uppercase tracking-tighter text-white leading-tight text-glow-white"
              >
                The First Ever <br /> <span className="text-brand-red">Retail Center</span>
              </motion.h2>
            </div>
          </section>

          <div className="flex flex-col gap-5">
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-on-surface-variant text-[10px] font-medium leading-relaxed opacity-80 text-center mx-auto max-w-sm"
            >
              Submit your trading cards, autographs, and collectibles for professional grading at PSA's official retail submission center.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="w-fit mx-auto bg-surface-low border border-white/10 rounded-2xl p-2.5 px-5 flex items-center justify-center group hover:border-brand-red/30 transition-all shadow-lg"
            >
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 bg-brand-red/10 rounded-lg text-brand-red">
                  <MapPin size={14} />
                </div>
                <span className="text-white font-bold text-xs tracking-wide">935 N Hollywood Way, Burbank CA</span>
              </div>
            </motion.div>

            {/* Compact PSA Hours section moved here */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="w-fit mx-auto bg-surface-low border border-white/10 rounded-2xl p-5 pb-3 flex flex-col gap-3 shadow-lg min-w-[320px]"
            >
              <div className="flex items-center gap-2.5 mb-1 justify-center">
                <Clock size={14} className="text-brand-red" />
                <span className="text-sm font-black uppercase tracking-tighter text-white whitespace-nowrap">PSA Submission Hours</span>
              </div>
              <div className="flex flex-col gap-2">
                <div className={`flex justify-between items-center px-4 py-2.5 rounded-xl border transition-all ${isMonSat ? 'bg-brand-red/10 border-brand-red/30 shadow-[0_0_15px_rgba(255,50,50,0.1)]' : 'bg-white/5 border-white/10'}`}>
                  <span className={`text-xs font-black uppercase tracking-widest italic ${isMonSat ? 'text-white' : 'text-white/80'}`}>Mon - Sat</span>
                  <span className={`text-xs font-black ${isMonSat ? 'text-brand-red' : 'text-white/80'}`}>10:00 AM - 5:30 PM</span>
                </div>
                <div className={`flex justify-between items-center px-4 py-2.5 rounded-xl border transition-all ${isSun ? 'bg-brand-red/10 border-brand-red/30 shadow-[0_0_15px_rgba(255,50,50,0.1)]' : 'bg-white/5 border-white/10'}`}>
                  <span className={`text-xs font-black uppercase tracking-widest italic ${isSun ? 'text-white' : 'text-white/80'}`}>Sun</span>
                  <span className={`text-xs font-black ${isSun ? 'text-brand-red' : 'text-white/80'}`}>11:00 AM - 3:30 PM</span>
                </div>
              </div>
              <p className="text-[10px] text-white font-bold uppercase text-center mt-0 opacity-70 italic tracking-tight">Please arrive 30 mins before closing</p>
              <p className="text-[8px] text-white font-bold uppercase text-center mt-1 opacity-40 tracking-tight">* Hours Subject to change. Please call ahead for holiday hours.</p>
            </motion.div>

          </div>
        </div>

        {/* CTA Section - "Ready to Submit?" */}
        <section className="bg-brand-red rounded-[40px] p-8 md:p-12 flex flex-col items-center text-center gap-6 relative overflow-hidden group shadow-[0_30px_60px_-12px_rgba(255,50,50,0.3)] -mt-6">
          <div className="absolute -right-20 -bottom-20 opacity-10 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-1000">
            <Download size={240} className="text-white" />
          </div>
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-white mb-1 shadow-xl border border-white/20"
          >
            <FileText size={32} />
          </motion.div>
          <div className="relative z-10 flex flex-col gap-2">
            <h3 className="text-3xl md:text-4xl font-lexend font-black italic uppercase tracking-tighter text-white leading-tight">Ready to Grade Yours?</h3>
            <p className="text-white/80 text-xs md:text-sm font-bold uppercase tracking-tight max-w-md">Download our official submission form and skip the lines in-store.</p>
          </div>
          <div className="flex flex-col w-full md:flex-row gap-3 relative z-10 items-center justify-center">
            <a 
              href="https://www.psacard.com/submissions/dashboard"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full md:w-max bg-black hover:bg-neutral-900 text-white px-8 py-4 rounded-full font-black uppercase tracking-[0.2em] shadow-2xl active:scale-95 transition-all flex items-center justify-center gap-3 ring-4 ring-black/10 group text-sm"
            >
              <ExternalLink size={18} className="group-hover:translate-x-1 transition-transform" />
              Start Submission
            </a>
            <button 
              onClick={() => {
                setIsFaqDropdownOpen(true);
                setTimeout(() => {
                  if (faqRef.current) {
                    faqRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }
                }, 300);
              }}
              className="w-full md:w-max bg-white/10 hover:bg-white/20 text-white backdrop-blur-md px-8 py-4 rounded-full font-black uppercase tracking-[0.2em] shadow-2xl active:scale-95 transition-all border border-white/20 flex items-center justify-center gap-3 text-sm"
            >
              <HelpCircle size={18} />
              Learn More
            </button>
          </div>
        </section>

        {/* Collapsible "What Can You Submit" section moved here */}
        <motion.div 
          ref={submitRef}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="w-fit mx-auto min-w-[320px] flex flex-col -mt-6"
        >
          <button 
            onClick={() => {
              if (!isSubmitDropdownOpen) setIsFaqDropdownOpen(false);
              setIsSubmitDropdownOpen(!isSubmitDropdownOpen);
            }}
            className={`bg-surface-low border p-4 flex items-center justify-between group hover:border-brand-red/30 transition-all shadow-lg w-full ${isSubmitDropdownOpen ? 'rounded-t-2xl border-b-0 border-white/20' : 'rounded-2xl border-white/10'}`}
          >
            <div className="flex items-center gap-3">
              <div className="p-1.5 bg-brand-red/10 rounded-lg text-brand-red">
                <Info size={14} />
              </div>
              <span className="text-white font-black text-xs uppercase tracking-tighter italic">What Can You Submit?</span>
            </div>
            {isSubmitDropdownOpen ? <ChevronUp size={16} className="text-neutral-500" /> : <ChevronDown size={16} className="text-neutral-500" />}
          </button>

          <AnimatePresence>
            {isSubmitDropdownOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden bg-surface-low border border-white/10 border-t-0 rounded-b-2xl"
              >
                <div className="p-6 pt-2 grid grid-cols-2 gap-4">
                  {categories.map((cat, i) => (
                    <div key={i} className="flex items-center gap-3 group cursor-default">
                      <div className="w-10 h-10 rounded-xl bg-black border border-white/10 flex items-center justify-center text-neutral-400 group-hover:text-brand-red group-hover:border-brand-red/30 transition-all shadow-lg scale-90">
                        {cat.icon}
                      </div>
                      <span className="text-[9px] font-black uppercase tracking-[0.2em] text-neutral-300 group-hover:text-white transition-colors">{cat.name}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          
          <p className="text-[8px] text-white font-bold uppercase text-center mt-2 opacity-40 tracking-tight max-w-[280px] mx-auto">Note: No on-site grading or autograph authentication is performed. All submissions are sent to PSA's grading facility.</p>
        </motion.div>

        {/* New Partnership Video Section */}
        <section className="bg-surface-low border border-white/5 rounded-[40px] p-8 md:p-12 overflow-hidden relative shadow-2xl">
          <div className="flex flex-col gap-6 max-w-3xl mx-auto">
            <div className="text-center flex flex-col gap-2">
              <h3 className="text-3xl font-lexend font-black italic uppercase tracking-tighter text-white">PSA @ Burbank</h3>
              <p className="text-neutral-500 text-xs font-bold uppercase tracking-widest max-w-md mx-auto">Learn more about our partnership and what to expect when you visit</p>
            </div>
            
            <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.4)] group">
              <iframe 
                className="w-full h-full"
                src="https://www.youtube.com/embed/LrHMKykIS3E" 
                title="PSA @ Burbank Partnership"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                allowFullScreen
              ></iframe>
              <div className="absolute inset-0 pointer-events-none border border-white/5 rounded-3xl" />
            </div>
          </div>
        </section>

        {/* Collapsible FAQ Section */}
        <section ref={faqRef} className="flex flex-col scroll-mt-24">
          <button 
            onClick={() => {
              if (!isFaqDropdownOpen) setIsSubmitDropdownOpen(false);
              setIsFaqDropdownOpen(!isFaqDropdownOpen);
            }}
            className={`w-full bg-surface-low border p-5 flex items-center justify-between group transition-all shadow-lg ${isFaqDropdownOpen ? 'rounded-t-2xl border-b-0 border-neutral-600' : 'rounded-2xl border-white/10 hover:border-brand-red/30'}`}
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-brand-red/10 rounded-lg text-brand-red">
                <HelpCircle size={20} />
              </div>
              <h3 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">Frequently Asked Questions</h3>
            </div>
            {isFaqDropdownOpen ? <ChevronUp size={20} className="text-neutral-500" /> : <ChevronDown size={20} className="text-neutral-500" />}
          </button>

          <AnimatePresence>
            {isFaqDropdownOpen && (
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
                      q: "Do I need to prepare anything before visiting?", 
                      a: (
                        <div className="flex flex-col gap-2">
                          <p>To ensure a smooth drop-off:</p>
                          <ul className="list-disc pl-4 space-y-1">
                            <li>Use PSA's Online Submission Center to fill out your form</li>
                            <li>Print and bring your completed submission form with your items</li>
                            <li>Drop them off directly with PSA staff inside the store</li>
                          </ul>
                          <p className="text-[10px] mt-1 opacity-60 italic">If you cannot locate submission forms online, PSA staff will be happy to print forms for you.</p>
                          <a 
                            href="https://www.psacard.com/onlinesubmissioncenter" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="mt-3 w-fit bg-brand-red/10 border border-brand-red/20 px-3 py-2 rounded-lg text-brand-red hover:bg-brand-red hover:text-white transition-all font-black uppercase tracking-[0.1em] text-[8px] flex items-center gap-2 group/link"
                          >
                            PSA Online Submission Center
                            <ExternalLink size={10} className="opacity-60 group-hover/link:opacity-100" />
                          </a>
                        </div>
                      )
                    },
                    { 
                      q: "Can I mail my cards to the store for submission?", 
                      a: "No. All submissions must be done in person. PSA and Burbank Sportscards do not accept mailed-in cards for grading through this center."
                    },
                    { q: "Who handles the submissions?", a: "All submissions are handled by PSA employees, not Burbank Sportscards staff. PSA staff are onsite daily to answer questions and ensure proper intake." },
                    { 
                      q: "How long will grading take?", 
                      a: (
                        <div className="flex flex-col gap-2">
                          <p>Turnaround times vary based on the service level you select when filling out your PSA submission form. Expect regular PSA turnaround estimates.</p>
                          <a 
                            href="https://www.psacard.com/services/tradingcardgrading" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="mt-2 w-fit bg-brand-red/10 border border-brand-red/20 px-3 py-2 rounded-lg text-brand-red hover:bg-brand-red hover:text-white transition-all font-black uppercase tracking-[0.1em] text-[8px] flex items-center gap-2 group/link"
                          >
                            PSA Service Timelines
                            <ExternalLink size={10} className="opacity-60 group-hover/link:opacity-100" />
                          </a>
                        </div>
                      )
                    },
                    { 
                      q: "How much does it cost to submit items?", 
                      a: (
                        <div className="flex flex-col gap-2">
                          <p>The pricing is the same as what you see on the official PSA website. You choose your desired service level at the submission center, and pricing is based on:</p>
                          <ul className="list-disc pl-4 space-y-1 text-neutral-500">
                            <li>Service level (e.g. Value, Regular, Express, Super Express)</li>
                            <li>Turnaround time</li>
                          </ul>
                          <a 
                            href="https://www.psacard.com/pricing" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="mt-3 w-fit bg-brand-red/10 border border-brand-red/20 px-3 py-2 rounded-lg text-brand-red hover:bg-brand-red hover:text-white transition-all font-black uppercase tracking-[0.1em] text-[8px] flex items-center gap-2 group/link"
                          >
                            View All PSA Pricing
                            <ExternalLink size={10} className="opacity-60 group-hover/link:opacity-100" />
                          </a>
                        </div>
                      )
                    },
                    { q: "Can someone walk me through my first submission?", a: "Yes! PSA staff on-site are happy to help guide you through the submission process and answer any grading-related questions. First-time submitters are always welcome." }
                  ].map((faq, i) => (
                    <div key={i} className={`flex flex-col border rounded-2xl transition-all duration-300 ${expandedFaqIndex === i ? 'bg-black/40 border-brand-red/30 shadow-[0_0_20px_rgba(255,50,50,0.05)]' : 'border-white/5 bg-white/[0.02]'}`}>
                      <button 
                        onClick={() => setExpandedFaqIndex(expandedFaqIndex === i ? null : i)}
                        className="flex items-center justify-between p-4 text-left group"
                      >
                        <div className="flex items-center gap-3 pr-4">
                          <span className={`text-sm font-bold italic transition-colors ${expandedFaqIndex === i ? 'text-white' : 'text-neutral-400 group-hover:text-neutral-200'}`}>{faq.q}</span>
                        </div>
                        {expandedFaqIndex === i ? <ChevronUp size={14} className="text-brand-red shrink-0" /> : <ChevronDown size={14} className="text-neutral-600 shrink-0" />}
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
        </section>


        {/* Final Visit Footer */}
        <footer className="text-center py-10 opacity-40">
           <p className="text-[10px] font-black uppercase tracking-[0.3em] text-neutral-500">Official PSA Submission Center #90210</p>
        </footer>
      </div>
    </div>
  );
}

