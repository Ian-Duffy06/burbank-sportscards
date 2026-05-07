import React, { useState, useRef, useEffect } from 'react';
import {
  User, Mail, MapPin, Lock, LogOut,
  ArrowLeft, CreditCard, PlusCircle,
  Mic, Sun, Moon, ChevronDown,
  Globe, Bell, HelpCircle,
  FileText, ShieldCheck, Eye, EyeOff,
  Trash2, Package, Store, Award, Plane, ArrowLeftRight, Banknote,
  Search, Bug, Zap, ArrowRight
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

export default function ProfileScreen() {
  const navigate = useNavigate();
  const location = useLocation();

  // Navigation State
  const [activeSubScreen, setActiveSubScreen] = useState<string | null>(location.state?.subScreen || null);

  // Toggles State
  const [darkMode, setDarkMode] = useState(false);
  const [micAccess, setMicAccess] = useState(false);
  const [dailyDropAlerts, setDailyDropAlerts] = useState(false);
  const [deliveryUpdates, setDeliveryUpdates] = useState(false);
  const [newSealedProducts, setNewSealedProducts] = useState(false);
  const [blogPosts, setBlogPosts] = useState(false);
  const [emailNewsletter, setEmailNewsletter] = useState(false);
  const [shareUsageData, setShareUsageData] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null);
  const [featureModalOpen, setFeatureModalOpen] = useState(false);
  const [suggestion, setSuggestion] = useState('');

  // User details state
  const [userDetails, setUserDetails] = useState({
    fullName: "Alex Mercer",
    email: "alex.mercer@vault.com",
    phone: "(555) 123-4567",
    address: "123 Collector's Avenue",
    address2: "Suite 4B",
    city: "Card City",
    state: "CA",
    zip: "90210",
    password: "••••••••",
  });

  const [editingField, setEditingField] = useState<string | null>(null);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [tempPassword, setTempPassword] = useState({ current: "", new: "" });

  const nameInputRef = useRef<HTMLInputElement>(null);

  const handleUpdateDetail = (field: string, value: string) => {
    setUserDetails(prev => ({ ...prev, [field]: value }));
  };

  const Toggle = ({ enabled, setEnabled, icon: Icon, label, sublabel }: any) => (
    <div className="flex items-center justify-between py-2">
      <div className="flex items-center gap-3">
        {Icon && <div className="text-on-surface-variant/60"><Icon size={18} /></div>}
        <div className="flex flex-col">
          <span className="font-bold text-sm">{label}</span>
          {sublabel && <span className="text-[10px] font-medium text-neutral-500">{sublabel}</span>}
        </div>
      </div>
      <button
        onClick={() => setEnabled(!enabled)}
        className={`w-11 h-6 rounded-full relative transition-colors duration-200 ${enabled ? 'bg-brand-red' : 'bg-surface-highest'}`}
      >
        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform duration-200 ${enabled ? 'left-6' : 'left-1'}`} />
      </button>
    </div>
  );

  const US_STATES_MAP = [
    { name: "Alabama", abbrev: "AL" }, { name: "Alaska", abbrev: "AK" }, { name: "Arizona", abbrev: "AZ" },
    { name: "Arkansas", abbrev: "AR" }, { name: "California", abbrev: "CA" }, { name: "Colorado", abbrev: "CO" },
    { name: "Connecticut", abbrev: "CT" }, { name: "Delaware", abbrev: "DE" }, { name: "Florida", abbrev: "FL" },
    { name: "Georgia", abbrev: "GA" }, { name: "Hawaii", abbrev: "HI" }, { name: "Idaho", abbrev: "ID" },
    { name: "Illinois", abbrev: "IL" }, { name: "Indiana", abbrev: "IN" }, { name: "Iowa", abbrev: "IA" },
    { name: "Kansas", abbrev: "KS" }, { name: "Kentucky", abbrev: "KY" }, { name: "Louisiana", abbrev: "LA" },
    { name: "Maine", abbrev: "ME" }, { name: "Maryland", abbrev: "MD" }, { name: "Massachusetts", abbrev: "MA" },
    { name: "Michigan", abbrev: "MI" }, { name: "Minnesota", abbrev: "MN" }, { name: "Mississippi", abbrev: "MS" },
    { name: "Missouri", abbrev: "MO" }, { name: "Montana", abbrev: "MT" }, { name: "Nebraska", abbrev: "NE" },
    { name: "Nevada", abbrev: "NV" }, { name: "New Hampshire", abbrev: "NH" }, { name: "New Jersey", abbrev: "NJ" },
    { name: "New Mexico", abbrev: "NM" }, { name: "New York", abbrev: "NY" }, { name: "North Carolina", abbrev: "NC" },
    { name: "North Dakota", abbrev: "ND" }, { name: "Ohio", abbrev: "OH" }, { name: "Oklahoma", abbrev: "OK" },
    { name: "Oregon", abbrev: "OR" }, { name: "Pennsylvania", abbrev: "PA" }, { name: "Rhode Island", abbrev: "RI" },
    { name: "South Carolina", abbrev: "SC" }, { name: "South Dakota", abbrev: "SD" }, { name: "Tennessee", abbrev: "TN" },
    { name: "Texas", abbrev: "TX" }, { name: "Utah", abbrev: "UT" }, { name: "Vermont", abbrev: "VT" },
    { name: "Virginia", abbrev: "VA" }, { name: "Washington", abbrev: "WA" }, { name: "West Virginia", abbrev: "WV" },
    { name: "Wisconsin", abbrev: "WI" }, { name: "Wyoming", abbrev: "WY" }
  ];

  // State Picker Component
  const StatePicker = ({ value, onChange }: { value: string, onChange: (val: string) => void }) => {
    const [isOpen, setIsOpen] = useState(false);
    const pickerRef = useRef<HTMLDivElement>(null);
    const itemHeight = 44;

    // Find initial index by abbreviation
    const initialIndex = US_STATES_MAP.findIndex(s => s.abbrev === value);

    useEffect(() => {
      if (isOpen && pickerRef.current) {
        // Center the initial element precisely
        pickerRef.current.scrollTop = initialIndex * itemHeight;
      }
    }, [isOpen, initialIndex]);

    useEffect(() => {
      if (isOpen) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = 'unset';
      }
      return () => { document.body.style.overflow = 'unset'; };
    }, [isOpen]);

    const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
      const scrollTop = e.currentTarget.scrollTop;
      const index = Math.round(scrollTop / itemHeight);
      const safeIndex = Math.max(0, Math.min(US_STATES_MAP.length - 1, index));
      const selected = US_STATES_MAP[safeIndex].abbrev;
      if (selected !== value) {
        onChange(selected);
      }
    };

    return (
      <div className="relative w-full">
        <button
          onClick={() => setIsOpen(true)}
          className={`w-full bg-surface-high text-on-surface border border-white/5 rounded-lg px-2 py-1.5 text-xs font-black transition-all flex items-center justify-center gap-1 ${isOpen ? 'border-brand-red/50 ring-1 ring-brand-red/20' : ''}`}
        >
          {value}
          <ChevronDown size={10} className={`transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand-red' : 'text-neutral-600'}`} />
        </button>
        <AnimatePresence>
          {isOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 isolate">
              {/* Blurred Backdrop - Reduced blur by 50% */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsOpen(false)}
                className="absolute inset-0 bg-black/40 backdrop-blur-[4px] cursor-default"
              />
              {/* Centered Modal */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-[280px] bg-surface-low border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-10"
              >
                <div className="p-4 border-b border-white/5 text-center">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400">Select State</h3>
                </div>
                <div className="relative h-[220px] bg-surface-high/20 touch-none">
                  {/* Selection Guide */}
                  <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-11 border-y border-brand-red/30 bg-brand-red/5 pointer-events-none z-10" />
                  {/* Scroll Area */}
                  <div
                    ref={pickerRef}
                    onScroll={handleScroll}
                    className="h-full overflow-y-auto snap-y snap-mandatory no-scrollbar py-[88px] overscroll-contain"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                  >
                    {US_STATES_MAP.map((state) => {
                      const isSelected = value === state.abbrev;
                      return (
                        <div
                          key={state.abbrev}
                          onClick={() => {
                            onChange(state.abbrev);
                          }}
                          className={`h-11 flex items-center justify-center text-[10px] font-black transition-all duration-300 snap-center cursor-pointer px-4 text-center select-none ${
                            isSelected ? 'text-white scale-110' : 'text-neutral-500 opacity-40 hover:opacity-100'
                          }`}
                        >
                          {state.name}
                        </div>
                      );
                    })}
                  </div>
                  {/* Gradient Masks */}
                  <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-surface-low to-transparent pointer-events-none z-20" />
                  <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-surface-low to-transparent pointer-events-none z-20" />
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-full py-4 text-[10px] font-black uppercase tracking-widest text-brand-red hover:bg-brand-red/10 transition-colors border-t border-white/5 active:bg-brand-red/20"
                >
                  Done
                </button>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  const SubScreenHeader = ({ title, onBack }: { title: string, onBack: () => void }) => (
    <header className="sticky top-0 left-0 z-50 w-full bg-black/95 backdrop-blur-md border-b border-white/10 flex justify-between items-center px-4 h-16 shadow-2xl">
      <button onClick={onBack} className="p-2 hover:bg-white/5 rounded-full transition-all text-white active:scale-90">
        <ArrowLeft size={20} />
      </button>
      <h1 className="font-lexend font-black uppercase tracking-[0.2em] text-xl text-white text-center">
        {title}
      </h1>
      <div className="w-10" />
    </header>
  );

  // Sub-screen components
  const renderPersonalScreen = () => (
    <div className="flex flex-col h-full overflow-hidden bg-surface-lowest">
      <SubScreenHeader title="Personal Information" onBack={() => setActiveSubScreen(null)} />
      {/* Scrollable Content */}
      <div
        className="flex-1 overflow-y-auto no-scrollbar scroll-smooth px-4 pb-32"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <div className="max-w-3xl mx-auto flex flex-col gap-3 pt-6">
          {/* Email Address */}
          <div className="bg-surface-low rounded-xl border border-white/5 p-3 flex flex-col gap-1 shadow-lg">
            <label className="text-[8px] font-bold uppercase text-neutral-500 ml-1">Email Address</label>
            <div className="relative flex flex-col gap-1">
              <div className="relative">
                <input
                  readOnly
                  value={userDetails.email}
                  className="w-full bg-surface-high/50 text-neutral-400 border border-white/5 rounded-lg px-4 pr-10 py-1.5 text-[11px] font-bold focus:outline-none cursor-not-allowed opacity-80"
                />
                <Lock size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-600" />
              </div>
              <span className="text-[7px] font-bold uppercase tracking-wider text-brand-red/60 ml-1">Email cannot be changed</span>
            </div>
          </div>

          {/* Name */}
          <div className="bg-surface-low rounded-xl border border-white/5 p-3 flex flex-col gap-1 shadow-lg">
            <label className="text-[8px] font-bold uppercase text-neutral-500 ml-1">Name</label>
            <div className="relative flex items-center">
              <input
                ref={nameInputRef}
                placeholder="Name"
                value={userDetails.fullName}
                onChange={(e) => handleUpdateDetail('fullName', e.target.value)}
                className="w-full bg-surface-high text-on-surface border border-white/5 rounded-lg px-4 py-1.5 text-[11px] font-bold focus:outline-none focus:border-brand-red/30 transition-all"
              />
            </div>
          </div>

          {/* Phone Number */}
          <div className="bg-surface-low rounded-xl border border-white/5 p-3 flex flex-col gap-1 shadow-lg">
            <label className="text-[8px] font-bold uppercase text-neutral-500 ml-1">Phone Number</label>
            <div className="relative flex items-center">
              <input
                placeholder="(555) 555-5555"
                value={userDetails.phone}
                onChange={(e) => handleUpdateDetail('phone', e.target.value)}
                className="w-full bg-surface-high text-on-surface border border-white/5 rounded-lg px-4 py-1.5 text-[11px] font-bold focus:outline-none focus:border-brand-red/30 transition-all"
              />
            </div>
          </div>

          {/* Address */}
          <div className="bg-surface-low rounded-xl border border-white/5 p-3 flex flex-col gap-1 shadow-lg">
            <label className="text-[8px] font-bold uppercase text-neutral-500 ml-1">Address</label>
            <div className="relative flex items-center">
              <input
                placeholder="Street Address"
                value={userDetails.address}
                onChange={(e) => handleUpdateDetail('address', e.target.value)}
                className="w-full bg-surface-high text-on-surface border border-white/5 rounded-lg px-4 py-1.5 text-[11px] font-bold focus:outline-none focus:border-brand-red/30 transition-all"
              />
            </div>
          </div>

          {/* Address 2 */}
          <div className="bg-surface-low rounded-xl border border-white/5 p-3 flex flex-col gap-1 shadow-lg">
            <label className="text-[8px] font-bold uppercase text-neutral-500 ml-1">Address 2</label>
            <div className="relative flex items-center">
              <input
                placeholder="Apt, Suite, Unit (optional)"
                value={userDetails.address2}
                onChange={(e) => handleUpdateDetail('address2', e.target.value)}
                className="w-full bg-surface-high text-on-surface border border-white/5 rounded-lg px-4 py-1.5 text-[11px] font-bold focus:outline-none focus:border-brand-red/30 transition-all"
              />
            </div>
          </div>

          {/* City-State-Zip Row */}
          <div className="bg-surface-low rounded-xl border border-white/5 p-3 shadow-lg">
            <div className="grid grid-cols-12 gap-2">
              {/* City */}
              <div className="col-span-6 flex flex-col gap-1">
                <label className="text-[8px] font-bold uppercase text-neutral-500 ml-1">City</label>
                <div className="relative flex items-center">
                  <input
                    placeholder="City"
                    value={userDetails.city}
                    onChange={(e) => handleUpdateDetail('city', e.target.value)}
                    className="w-full bg-surface-high text-on-surface border border-white/5 rounded-lg px-3 py-1.5 text-[11px] font-bold focus:outline-none focus:border-brand-red/30 transition-all"
                  />
                </div>
              </div>

              {/* State Picker */}
              <div className="col-span-2 flex flex-col gap-1">
                <label className="text-[8px] font-bold uppercase text-neutral-500 ml-1">State</label>
                <StatePicker
                  value={userDetails.state}
                  onChange={(val) => handleUpdateDetail('state', val)}
                />
              </div>

              {/* Zip */}
              <div className="col-span-4 flex flex-col gap-1">
                <label className="text-[8px] font-bold uppercase text-neutral-500 ml-1">Zip</label>
                <div className="relative flex items-center">
                  <input
                    placeholder="12345"
                    value={userDetails.zip}
                    onChange={(e) => handleUpdateDetail('zip', e.target.value)}
                    className="w-full bg-surface-high text-on-surface border border-white/5 rounded-lg px-2 py-1.5 text-[11px] font-bold focus:outline-none focus:border-brand-red/30 transition-all"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Delete Account Button with Trash Icon */}
          <button
            className="w-full bg-brand-red/70 border border-brand-red text-white py-4 rounded-xl font-black uppercase tracking-[0.2em] text-[10px] shadow-xl active:scale-95 transition-all hover:bg-brand-red/80 flex items-center justify-center gap-2 group mb-10"
          >
            <Trash2 size={14} className="group-hover:animate-bounce" />
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );

  const renderPasswordScreen = () => (
    <div className="flex flex-col h-full overflow-hidden bg-surface-lowest">
      <SubScreenHeader title="Security & Password" onBack={() => setActiveSubScreen('personal')} />
      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-32">
        <div className="max-w-3xl mx-auto pt-6">
          <div className="bg-surface-low rounded-xl border border-white/5 p-5 shadow-xl flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold uppercase text-neutral-500 ml-1">Current Password</label>
              <div className="relative flex items-center">
                <Lock size={14} className="absolute left-3 text-neutral-600" />
                <input
                  type={showCurrentPassword ? "text" : "password"}
                  placeholder="Enter current password"
                  value={tempPassword.current}
                  onChange={(e) => setTempPassword(prev => ({ ...prev, current: e.target.value }))}
                  className="w-full bg-surface-high text-on-surface border border-white/5 rounded-lg pl-10 pr-10 py-2.5 text-sm font-bold focus:outline-none focus:border-brand-red/50 shadow-inner"
                />
                <button
                  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                  className="absolute right-3 text-neutral-600 hover:text-brand-red transition-colors"
                  type="button"
                >
                  {showCurrentPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold uppercase text-neutral-500 ml-1">New Password</label>
              <div className="relative flex items-center">
                <Lock size={14} className="absolute left-3 text-neutral-600" />
                <input
                  type={showNewPassword ? "text" : "password"}
                  placeholder="Enter new password"
                  value={tempPassword.new}
                  onChange={(e) => setTempPassword(prev => ({ ...prev, new: e.target.value }))}
                  className="w-full bg-surface-high text-on-surface border border-white/5 rounded-lg pl-10 pr-10 py-2.5 text-sm font-bold focus:outline-none focus:border-brand-red/50 shadow-inner"
                />
                <button
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-3 text-neutral-600 hover:text-brand-red transition-colors"
                  type="button"
                >
                  {showNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button
                onClick={() => {
                  setTempPassword({ current: "", new: "" });
                  setActiveSubScreen('personal');
                  setShowCurrentPassword(false);
                  setShowNewPassword(false);
                }}
                className="w-full bg-brand-red text-white py-3.5 rounded-xl font-black uppercase tracking-widest mt-2 shadow-[0_0_15px_rgba(255,50,50,0.3)] active:scale-95 transition-all"
              >
                Update Password
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPaymentScreen = () => (
    <div className="flex flex-col h-full overflow-hidden bg-surface-lowest">
      <SubScreenHeader title="Payment Methods" onBack={() => setActiveSubScreen(null)} />
      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-32">
        <div className="max-w-3xl mx-auto flex flex-col gap-3 pt-6">
          <div className="bg-surface-low p-4 rounded-xl border border-white/5 shadow-xl flex items-center justify-between group cursor-pointer hover:border-brand-red/50 transition-all">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center text-on-surface-variant">
                <CreditCard size={20} />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-sm uppercase">•••• 8842</span>
                <span className="text-[10px] font-medium text-neutral-500">Exp: 10/27</span>
              </div>
            </div>
            <div className="bg-brand-red/10 text-brand-red text-[10px] font-black px-2 py-1 rounded uppercase tracking-tighter">Default</div>
          </div>
          <button className="w-full border-2 border-dashed border-white/10 rounded-xl p-6 flex flex-col items-center justify-center gap-2 hover:bg-white/5 transition-all group active:scale-[0.98]">
            <PlusCircle size={32} className="text-on-surface-variant group-hover:text-brand-red transition-colors" />
            <span className="text-xs font-black uppercase tracking-widest text-on-surface-variant group-hover:text-white transition-colors">Add Payment Type</span>
          </button>
        </div>
      </div>
    </div>
  );

  const renderFaqScreen = () => (
    <div className="flex flex-col h-full overflow-hidden bg-surface-lowest">
      <SubScreenHeader title="FAQs" onBack={() => setActiveSubScreen(null)} />
      {/* Scrollable Content */}
      <div
        className="flex-1 overflow-y-auto no-scrollbar scroll-smooth px-4 pb-32"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <div className="max-w-3xl mx-auto flex flex-col gap-3 pt-6">
          {[
            {
              label: 'Store Info',
              icon: Store,
              content: (
                <div className="flex flex-col gap-5 pt-2 border-t border-white/5 mt-2">
                  <div>
                    <h4 className="text-[11px] font-black uppercase tracking-widest text-white mb-2 ml-1">Store Location</h4>
                    <div className="bg-white/5 border border-white/5 rounded-xl py-2.5 px-4 shadow-inner">
                      <div className="flex flex-col gap-0.5 text-sm font-medium text-neutral-300">
                        <p className="font-bold text-white mb-0.5">Burbank Sportscards</p>
                        <p>935 N Hollywood Way</p>
                        <p>Burbank, CA 91505</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-[11px] font-black uppercase tracking-widest text-white mb-2 ml-1">Store Hours</h4>
                    <div className="bg-white/5 border border-white/5 rounded-xl py-2.5 px-4 shadow-inner">
                      <div className="flex flex-col gap-1.5 text-sm font-medium text-neutral-300">
                        <div className="flex justify-between w-full">
                          <span>Mon-Sat</span>
                          <span>10 AM - 6 PM</span>
                        </div>
                        <div className="flex justify-between w-full">
                          <span>Sun</span>
                          <span>11 AM - 4 PM</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-[11px] font-black uppercase tracking-widest text-white mb-2 ml-1">In-Store Hours (PSA)</h4>
                    <div className="bg-white/5 border border-white/5 rounded-xl py-2.5 px-4 shadow-inner">
                      <div className="flex flex-col gap-1.5 text-sm font-medium text-neutral-300">
                        <div className="flex justify-between w-full">
                          <span>Mon-Sat</span>
                          <span>10 AM - 5:30 PM</span>
                        </div>
                        <div className="flex justify-between w-full">
                          <span>Sun</span>
                          <span>11 AM - 3:30 PM</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            },
            { 
              label: 'PSA x Burbank', 
              icon: Award,
              onClick: () => navigate('/psa')
            },
            { 
              label: 'Shipping', 
              icon: Plane,
              onClick: () => navigate('/shipping')
            },
            { 
              label: 'Returns & Exchanges', 
              icon: ArrowLeftRight,
              onClick: () => navigate('/returns')
            },
            { 
              label: 'Sell To Us', 
              icon: Banknote,
              onClick: () => navigate('/buying')
            }
          ].map((item) => (
            <div
              key={item.label}
              className={`flex flex-col bg-surface-low rounded-xl border border-white/5 transition-all shadow-xl overflow-hidden ${expandedFaq === item.label ? 'border-brand-red/30' : 'hover:border-brand-red/30'}`}
            >
              <div
                className="flex items-center justify-between p-4 cursor-pointer group"
                onClick={() => item.onClick ? item.onClick() : setExpandedFaq(expandedFaq === item.label ? null : item.label)}
              >
                <div className="flex items-center gap-3">
                  <div className="text-brand-red"><item.icon size={18} /></div>
                  <span className="font-bold text-sm group-hover:text-white transition-colors italic">{item.label}</span>
                </div>
                <ChevronDown
                  size={14}
                  className={`transition-all ${expandedFaq === item.label ? 'rotate-180 text-brand-red' : '-rotate-90 text-neutral-600'}`}
                />
              </div>
              <AnimatePresence>
                {expandedFaq === item.label && item.content && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="px-4 pb-4"
                  >
                    {item.content}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderPreferencesScreen = () => (
    <div className="flex flex-col h-full overflow-hidden bg-surface-lowest">
      <SubScreenHeader title="Preferences" onBack={() => setActiveSubScreen(null)} />
      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-32">
        <div className="max-w-3xl mx-auto flex flex-col gap-3 pt-6">
          <div className="bg-surface-low rounded-xl border border-white/5 p-2 shadow-xl">
            <Toggle
              enabled={darkMode}
              setEnabled={setDarkMode}
              icon={darkMode ? Moon : Sun}
              label="Dark mode"
              sublabel="Toggle between dark and light themes"
            />
          </div>
          <div className="bg-surface-low rounded-xl border border-white/5 p-2 shadow-xl">
            <Toggle
              enabled={micAccess}
              setEnabled={setMicAccess}
              icon={Mic}
              label="Microphone Access"
              sublabel="Voice search and appraisal features"
            />
          </div>
          <div className="bg-surface-low rounded-xl border border-white/5 p-2 shadow-xl">
            <Toggle
              enabled={dailyDropAlerts}
              setEnabled={setDailyDropAlerts}
              icon={Bell}
              label="Daily Drop Alerts"
              sublabel="Instant notifications for new daily releases"
            />
          </div>
          <div className="bg-surface-low rounded-xl border border-white/5 p-2 shadow-xl">
            <Toggle
              enabled={deliveryUpdates}
              setEnabled={setDeliveryUpdates}
              icon={MapPin}
              label="Delivery Updates"
              sublabel="Real-time shipment tracking alerts"
            />
          </div>
          <div className="bg-surface-low rounded-xl border border-white/5 p-2 shadow-xl">
            <Toggle
              enabled={newSealedProducts}
              setEnabled={setNewSealedProducts}
              icon={PlusCircle}
              label="New Sealed Products"
              sublabel="Alerts for wax boxes and case breaks"
            />
          </div>
          <div className="bg-surface-low rounded-xl border border-white/5 p-2 shadow-xl">
            <Toggle
              enabled={blogPosts}
              setEnabled={setBlogPosts}
              icon={FileText}
              label="Blog Posts"
              sublabel="Weekly hobby news and market analysis"
            />
          </div>
          <div className="bg-surface-low rounded-xl border border-white/5 p-2 shadow-xl">
            <Toggle
              enabled={emailNewsletter}
              setEnabled={setEmailNewsletter}
              icon={Mail}
              label="Email Newsletter"
              sublabel="Our curated best-of-the-week digest"
            />
          </div>

          <div className="mt-4">
            <h5 className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 mb-2 ml-1">Language</h5>
            <div className="bg-surface-low rounded-xl border border-white/5 p-2 shadow-xl">
              <div className="flex items-center justify-between p-4 bg-surface-high rounded-lg border border-brand-red/30 cursor-pointer">
                <div className="flex items-center gap-3">
                  <Globe size={18} className="text-brand-red" />
                  <span className="font-bold text-sm">English (United States)</span>
                </div>
                <div className="w-2 h-2 bg-brand-red rounded-full" />
              </div>
              <div className="mt-4 p-4 text-neutral-500 text-sm font-bold opacity-50 italic text-center">
                More languages coming soon...
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderHelpScreen = () => (
    <div className="flex flex-col h-full overflow-hidden bg-surface-lowest">
      <SubScreenHeader title="Help & Support" onBack={() => setActiveSubScreen(null)} />
      {/* Scrollable Content */}
      <div
        className="flex-1 overflow-y-auto no-scrollbar scroll-smooth px-4 pb-32"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <div className="max-w-3xl mx-auto flex flex-col gap-6 pt-6">
          <div className="text-center -mb-2">
            <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-neutral-500">How can we help</h2>
          </div>
          <div className="flex flex-col gap-4">
            {/* Order Help Section */}
            <div className="bg-surface-low rounded-xl border border-white/5 flex flex-col shadow-xl overflow-hidden">
              <div className="p-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-brand-red"><Package size={18} /></div>
                  <div className="flex flex-col">
                    <span className="font-bold text-sm font-sans italic">Need help with an order?</span>
                    <span className="text-[9px] font-medium text-neutral-500 uppercase tracking-tight">Select an order below you need help with</span>
                  </div>
                </div>
              </div>
              <div className="mx-4 mb-4 p-8 rounded-lg bg-surface-high/30 border border-white/5 flex flex-col items-center justify-center gap-3 relative overflow-hidden group">
                {/* Background "Paper" effect */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none flex items-center justify-center">
                  <FileText size={120} className="rotate-12" />
                </div>
                <div className="relative flex flex-col items-center gap-1">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-1">
                    <FileText size={24} className="text-neutral-700" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-neutral-600">No orders yet</span>
                </div>
              </div>
            </div>

            {/* General Question Section */}
            <div className="bg-surface-low rounded-xl border border-white/5 flex flex-col shadow-xl overflow-hidden">
              <div className="p-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-brand-red"><HelpCircle size={18} /></div>
                  <span className="font-bold text-sm font-sans italic">Have a general question?</span>
                </div>
              </div>
              <div className="px-4 pb-4 flex gap-2">
                <button className="flex-1 bg-brand-red/15 border border-brand-red/40 hover:bg-brand-red/25 text-brand-red py-2.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-colors flex items-center justify-center gap-2">
                  <Mail size={12} />
                  Email Support
                </button>
              </div>
            </div>

            {/* Buying/Selling Section */}
            <div className="bg-surface-low rounded-xl border border-white/5 flex flex-col shadow-xl overflow-hidden">
              <div className="p-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-brand-red"><CreditCard size={18} /></div>
                  <span className="font-bold text-sm font-sans italic">Selling Cards?</span>
                </div>
              </div>
              <div className="px-4 pb-4 flex gap-2">
                <button className="flex-1 bg-brand-red/15 border border-brand-red/40 hover:bg-brand-red/25 text-brand-red py-2.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-colors flex items-center justify-center gap-2">
                  <Mail size={12} />
                  Email Selling Team
                </button>
                <button 
                  onClick={() => navigate('/buying')}
                  className="flex-1 bg-brand-red/15 border border-brand-red/40 hover:bg-brand-red/25 text-brand-red py-2.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
                >
                   <FileText size={12} />
                  Information Page
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTermsScreen = () => (
    <div className="flex flex-col h-full overflow-hidden bg-surface-lowest">
      <SubScreenHeader title="Terms & Conditions" onBack={() => setActiveSubScreen(null)} />
      {/* Scrollable Content */}
      <div 
        className="flex-1 overflow-y-auto no-scrollbar scroll-smooth px-4 pb-32"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <div className="max-w-3xl mx-auto pt-6">
          <div className="bg-surface-low p-8 rounded-[32px] border border-white/5 shadow-2xl text-neutral-400 space-y-8 leading-relaxed font-sans">
            <section className="space-y-4">
              <h2 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">1. Agreement to Terms</h2>
              <div className="p-4 bg-brand-red/10 border border-brand-red/20 rounded-xl">
                <p className="text-[11px] font-black uppercase tracking-widest text-brand-red leading-tight">BY DOWNLOADING, INSTALLING, OR USING THE BURBANK SPORTSCARDS APPLICATION ("APP"), YOU AGREE TO BE BOUND BY THESE TERMS OF SERVICE ("TERMS"). IF YOU DO NOT AGREE TO THESE TERMS, DO NOT USE THE APP.</p>
              </div>
              <p className="text-sm font-medium">These Terms constitute a legally binding agreement between you ("User," "you," or "your") and Burbank Sportscards ("Company," "we," "us," or "our"). We reserve the right to update these Terms at any time without prior notice. Your continued use of the App following any changes constitutes acceptance of those changes.</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">2. Eligibility</h2>
              <p className="text-sm font-medium text-neutral-400">To use the App, you must:</p>
              <ul className="list-disc pl-5 text-sm font-medium text-neutral-500 space-y-1">
                <li>Be at least 18 years of age, or at least 13 years of age with verifiable parental consent</li>
                <li>Have the legal capacity to enter into a binding contract</li>
                <li>Not be barred from using the App under applicable law</li>
                <li>Provide accurate, complete, and current registration information</li>
              </ul>
              <p className="text-sm font-medium text-neutral-400">By using the App, you represent and warrant that you meet all eligibility requirements. We reserve the right to terminate your account at any time if we determine, in our sole discretion, that you do not meet these requirements.</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">3. Account Registration and Security</h2>
              
              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">3.1 Account Creation</h3>
                <p className="text-sm font-medium">You must create an account to access the App. Account login is required because core features — including loyalty rewards, VIP tier benefits, order tracking, personalized notifications, and the Collector's Club program — are tied to your customer account. You agree to provide accurate, current, and complete information and to update such information as necessary to maintain its accuracy.</p>
              </div>

              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">3.2 Account Security</h3>
                <p className="text-sm font-medium">You are solely responsible for:</p>
                <ul className="list-disc pl-5 text-sm font-medium text-neutral-500 space-y-1">
                  <li>Maintaining the confidentiality of your login credentials</li>
                  <li>All activity that occurs under your account</li>
                  <li>Immediately notifying us of any unauthorized access to your account</li>
                  <li>Ensuring that you log out of your account at the end of each session</li>
                </ul>
                <p className="text-sm font-medium pt-2">We shall not be liable for any loss or damage arising from your failure to protect your account credentials. We reserve the right to disable any account at any time at our sole discretion.</p>
              </div>

              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">3.3 Account Deletion</h3>
                <p className="text-sm font-medium">You may delete your account at any time through the App by navigating to Profile &gt; Settings &gt; Delete Account. Upon deletion, your account data — including notification preferences and activity history — will be permanently removed. Certain information may be retained as required by law or for legitimate business purposes such as fraud prevention.</p>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">4. Permitted Use and Restrictions</h2>
              
              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">4.1 License Grant</h3>
                <p className="text-sm font-medium">Subject to these Terms, we grant you a limited, non-exclusive, non-transferable, revocable license to download, install, and use the App solely for your personal, non-commercial purposes.</p>
              </div>

              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">4.2 Prohibited Activities</h3>
                <p className="text-sm font-medium">You agree NOT to:</p>
                <ul className="list-disc pl-5 text-sm font-medium text-neutral-500 space-y-1">
                  <li>Copy, modify, distribute, sell, or lease any part of the App or its content</li>
                  <li>Reverse engineer, decompile, or attempt to extract the source code of the App</li>
                  <li>Use the App for any illegal, fraudulent, or unauthorized purpose</li>
                  <li>Circumvent or attempt to circumvent any security or authentication measures</li>
                  <li>Use automated means (bots, scrapers, crawlers) to access the App</li>
                  <li>Upload or transmit viruses, malware, or other malicious code</li>
                  <li>Impersonate any person or entity or misrepresent your affiliation</li>
                  <li>Harass, threaten, or intimidate other users or staff</li>
                  <li>Use the App in any way that could overburden or impair our infrastructure</li>
                  <li>Violate any applicable local, state, national, or international law or regulation</li>
                </ul>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">5. Purchases and Payments</h2>
              
              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">5.1 Physical Goods</h3>
                <p className="text-sm font-medium">All products available through the App are physical goods — including sports cards, memorabilia, and related collectibles — sold directly by Burbank Sportscards. Products are shipped to customers or available for in-store pickup.</p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">5.2 Checkout and Payment Processing</h3>
                <p className="text-sm font-medium">All purchases are processed through Shopify's checkout system. Burbank Sportscards does not directly collect, store, or process your full payment card information. Payment processing is handled entirely by Shopify and its payment partners in accordance with their terms and privacy policies.</p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">5.3 Pricing and Availability</h3>
                <p className="text-sm font-medium">All prices are listed in U.S. dollars. We reserve the right to change prices, modify product availability, and correct pricing errors at any time without prior notice. Product availability is subject to change and is not guaranteed until checkout is completed.</p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">5.4 Refunds and Returns</h3>
                <p className="text-sm font-medium">Refund and return policies for purchases are available at burbankcards.com/pages/returns-exchanges. All refund requests are handled in accordance with that policy.</p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">5.5 Discount Codes and Promotions</h3>
                <p className="text-sm font-medium">Discount codes — including those earned through our loyalty rewards program — are subject to terms and conditions specified at the time of issuance. We reserve the right to modify or discontinue promotional offers at any time.</p>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">6. Loyalty and Rewards Program</h2>
              <p className="text-sm font-medium">The Collector's Club is a free loyalty program powered by Smile.io. Participation is voluntary and does not require any payment or subscription. Members earn points through qualifying purchases and may redeem points for discount codes.</p>
              <p className="text-sm font-medium">VIP tier status is based on cumulative points earned. Tier benefits, including percentage-based discounts, may change at our discretion. Loyalty points have no cash value and are non-transferable. We reserve the right to modify, suspend, or discontinue the rewards program at any time with notice to participants.</p>
              <p className="text-sm font-medium underline">By participating in the Collector's Club, you agree to Smile.io's terms of service and privacy policy, available at smile.io/privacy-policy.</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">7. User-Generated Content</h2>
              <p className="text-sm font-medium">By submitting content through the App or in connection with our physical storefront or social media presence (including photos, reviews, comments, or other materials), you grant us a worldwide, non-exclusive, royalty-free, perpetual, irrevocable, sublicensable license to use, reproduce, modify, publish, distribute, and display such content in any media or distribution method.</p>
              <p className="text-sm font-medium">You represent and warrant that you own or have all necessary rights to any content you submit, and that such content does not infringe the rights of any third party. We reserve the right to remove any content at our sole discretion.</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">8. Intellectual Property</h2>
              <p className="text-sm font-medium">All content, features, and functionality of the App — including but not limited to text, graphics, logos, icons, images, audio clips, software, and code — are owned by Burbank Sportscards or its licensors and are protected by United States and international copyright, trademark, patent, trade secret, and other intellectual property laws.</p>
              <p className="text-sm font-medium">You are granted no right or license to use any intellectual property owned by us or our affiliates except as expressly permitted in these Terms. Any unauthorized use is strictly prohibited and may result in civil and criminal penalties.</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">9. Recording and Session Data Consent</h2>
              <p className="text-sm font-medium">By entering our physical store locations or using the App, you acknowledge and consent to the following:</p>
              
              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">9.1 In-Store Recording</h3>
                <p className="text-sm font-medium">When you visit any Burbank Sportscards physical location, you may be photographed, filmed, or otherwise recorded via surveillance cameras, staff-operated cameras, mobile devices, or other recording equipment. Such recordings may be made without additional notice beyond this disclosure.</p>
              </div>

              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">9.2 App Session Recording</h3>
                <p className="text-sm font-medium">When using the App, we use LogRocket to capture session recordings — including taps, scrolls, navigation patterns, and screen content — for internal review, quality assurance, bug diagnosis, and usability improvement. You may opt out of session recording and analytics data collection through the App by navigating to Profile &gt; Settings &gt; Usage Data and disabling analytics.</p>
              </div>

              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">9.3 Use of Recordings</h3>
                <p className="text-sm font-medium">Any recordings — whether made in-store or digitally — may be used by Burbank Sportscards for any lawful purpose, including but not limited to:</p>
                <ul className="list-disc pl-5 text-sm font-medium text-neutral-500 space-y-1">
                  <li>Social media posts and campaigns across any platform</li>
                  <li>Marketing, promotional, and advertising materials (digital and print)</li>
                  <li>Website and App content</li>
                  <li>Internal training, quality assurance, and operational review</li>
                  <li>Security and loss prevention</li>
                  <li>Any other commercial or non-commercial purpose at our sole discretion</li>
                </ul>
                <p className="text-sm font-medium pt-2">By entering our stores or using our App, you grant Burbank Sportscards a royalty-free, perpetual, irrevocable, worldwide license to use your likeness, voice, and image in any such recordings for the purposes described above. If you do not consent to being recorded, please notify a staff member immediately upon entering a store location.</p>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">10. Third-Party Services</h2>
              <p className="text-sm font-medium">We use various third-party tools and platforms to operate, improve, and support the App and our business. By using the App, you acknowledge and consent to your information being processed by these services in accordance with their respective privacy policies.</p>
              
              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">10.1 Shopify</h3>
                <p className="text-sm font-medium">We use Shopify to power customer authentication, product catalog management, checkout and payment processing, and order fulfillment. Shopify receives your account information, payment details, and order history.</p>
              </div>

              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">10.2 Smile.io</h3>
                <p className="text-sm font-medium">We use Smile.io to power our Collector's Club loyalty and rewards program. Smile.io may receive your email address and account information in order to manage your rewards account and communications.</p>
              </div>

              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">10.3 LogRocket</h3>
                <p className="text-sm font-medium">We use LogRocket to help us understand how users interact with the App. Data is used solely to improve the experience and diagnose issues.</p>
              </div>

              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">10.4 Expo</h3>
                <p className="text-sm font-medium">We use Expo's push notification service to deliver notifications to your device.</p>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">11. Disclaimers of Warranties</h2>
              <div className="p-4 bg-brand-red/5 border border-brand-red/10 rounded-xl">
                <p className="text-[10px] font-black uppercase tracking-widest text-brand-red">THE APP IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, NON-INFRINGEMENT, OR COURSE OF DEALING.</p>
              </div>
              <p className="text-sm font-medium">WE DO NOT WARRANT THAT: (A) THE APP WILL MEET YOUR REQUIREMENTS; (B) THE APP WILL BE UNINTERRUPTED, TIMELY, SECURE, OR ERROR-FREE; (C) RESULTS OBTAINED FROM USE OF THE APP WILL BE ACCURATE OR RELIABLE; OR (D) ANY ERRORS IN THE APP WILL BE CORRECTED.</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">12. Limitation of Liability</h2>
              <p className="text-sm font-medium">TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, BURBANK SPORTSCARDS AND ITS OFFICERS, DIRECTORS, EMPLOYEES, AGENTS, AFFILIATES, SUCCESSORS, AND ASSIGNS SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, PUNITIVE, OR EXEMPLARY DAMAGES ARISING OUT OF OR IN CONNECTION WITH YOUR USE OF THE APP.</p>
              <p className="text-sm font-medium">OUR TOTAL LIABILITY TO YOU FOR ALL CLAIMS SHALL NOT EXCEED THE GREATER OF: (A) THE AMOUNT YOU PAID TO US IN THE TWELVE (12) MONTHS PRECEDING THE CLAIM, OR (B) ONE HUNDRED DOLLARS ($100.00).</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">13. Indemnification</h2>
              <p className="text-sm font-medium text-neutral-400">You agree to defend, indemnify, and hold harmless Burbank Sportscards from and against any claims, liabilities, damages, and expenses arising out of or relating to your violation of these Terms, your use of the App, your violation of any third-party rights, or any fraudulent or illegal conduct by you.</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">14. Termination</h2>
              <p className="text-sm font-medium">We reserve the right to suspend or terminate your access to the App at any time, with or without cause or notice, in our sole discretion. Sections 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, and 17 shall survive termination.</p>
              <p className="text-sm font-medium">You may terminate your account at any time by using the account deletion feature within the App or by contacting us.</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">15. Governing Law and Dispute Resolution</h2>
              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">15.1 Governing Law</h3>
                <p className="text-sm font-medium">These Terms shall be governed by the laws of the State of California. You consent to the exclusive jurisdiction of courts located in Los Angeles County, California.</p>
              </div>
              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">15.2 Mandatory Arbitration</h3>
                <p className="text-sm font-medium">ANY DISPUTE SHALL BE RESOLVED BY BINDING INDIVIDUAL ARBITRATION. YOU WAIVE YOUR RIGHT TO A JURY TRIAL AND TO PARTICIPATE IN CLASS ACTIONS.</p>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">16. General Provisions</h2>
              <p className="text-sm font-medium">These Terms, together with our Privacy Policy, constitute the entire agreement. If any provision is found unenforceable, the remaining provisions remain in effect. Our failure to enforce any provision shall not constitute a waiver.</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">17. Contact Information</h2>
              <div className="flex flex-col gap-1">
                <p className="text-sm font-bold text-white uppercase italic tracking-tighter">Burbank Sportscards</p>
                <p className="text-sm text-neutral-400">Burbank, California</p>
                <p className="text-brand-red font-black italic text-sm mt-1">info@burbankcards.com</p>
              </div>
            </section>

            <div className="pt-8 border-t border-white/5 text-center flex flex-col gap-2">
              <div className="w-12 h-1 w-full bg-brand-red/10 rounded-full mb-4" />
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-600">© 2026 Burbank Sportscards. All Rights Reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPrivacyScreen = () => (
    <div className="flex flex-col h-full overflow-hidden bg-surface-lowest">
      <SubScreenHeader title="Privacy & Policy" onBack={() => setActiveSubScreen(null)} />
      {/* Scrollable Content- Optimized for high readability with custom scrollbar behavior */}
      <div 
        className="flex-1 overflow-y-auto no-scrollbar scroll-smooth px-4 pb-32"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <div className="max-w-3xl mx-auto pt-6">
           <div className="bg-surface-low p-8 rounded-[32px] border border-white/5 shadow-2xl text-neutral-400 space-y-8 leading-relaxed font-sans">
            <section className="space-y-4">
              <h2 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">1. Introduction</h2>
              <p className="text-sm font-medium">Burbank Sportscards ("we," "us," or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use the Burbank Sportscards mobile application and related services (collectively, the "App").</p>
              <div className="p-4 bg-brand-red/10 border border-brand-red/20 rounded-xl">
                <p className="text-[11px] font-black uppercase tracking-widest text-brand-red leading-tight">BY USING THE APP, YOU CONSENT TO THE DATA PRACTICES DESCRIBED IN THIS POLICY. IF YOU DO NOT AGREE TO THIS POLICY, DO NOT USE THE APP.</p>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">2. Information We Collect</h2>
              
              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">2.1 Information You Provide Directly</h3>
                <p className="text-sm font-medium text-neutral-400">We collect information you voluntarily provide, including:</p>
                <ul className="list-disc pl-5 text-sm font-medium text-neutral-500 space-y-1">
                  <li>Full name, email address, phone number, and mailing address</li>
                  <li>Account preferences and notification settings</li>
                  <li>Messages and communications with our support team</li>
                  <li>Profile information you provide when creating or updating your account</li>
                </ul>
              </div>

              <div className="space-y-3 pt-4">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">2.2 Information Collected Automatically</h3>
                <p className="text-sm font-medium text-neutral-400">When you use the App, we automatically collect:</p>
                <ul className="list-disc pl-5 text-sm font-medium text-neutral-500 space-y-1">
                  <li>Device type, operating system version, and device identifiers (such as your Expo push notification token)</li>
                  <li>App usage data, screens viewed, features used, and time spent</li>
                  <li>Purchase and order history</li>
                  <li>Search queries entered within the App</li>
                  <li>Crash reports, performance data, and diagnostic information</li>
                  <li>Session recordings and interaction data (taps, scrolls, navigation patterns) captured via LogRocket</li>
                </ul>
              </div>

              <div className="space-y-3 pt-4">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">2.3 Information from Third Parties</h3>
                <p className="text-sm font-medium text-neutral-400">We may receive information about you from:</p>
                <ul className="list-disc pl-5 text-sm font-medium text-neutral-500 space-y-1">
                  <li>Shopify, our e-commerce platform, including account details, order history, and partial payment information (such as the last four digits of your payment card)</li>
                  <li>Smile.io, our loyalty and rewards platform, including points balance and VIP tier status</li>
                  <li>LogRocket, our session analytics provider, including aggregated usage and performance data</li>
                </ul>
              </div>

              <div className="space-y-3 pt-4">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">2.4 In-Store and Event Recording</h3>
                <p className="text-sm font-bold text-neutral-400">When you visit our physical store locations or attend events associated with Burbank Sportscards, we may collect your image, likeness, and voice through photography, video recording, or other capture methods. Please see Section 8 of our Terms of Use for additional details regarding our recording practices and your consent.</p>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">3. How We Use Your Information</h2>
              <p className="text-sm font-medium text-neutral-400">We use your information to:</p>
              <ul className="list-disc pl-5 text-sm font-medium text-neutral-500 space-y-2">
                <li>Create and manage your account and process transactions</li>
                <li>Provide, maintain, and improve the App and its features</li>
                <li>Facilitate checkout and payment processing through Shopify</li>
                <li>Send transactional notifications, including order confirmations, shipping updates, and delivery alerts</li>
                <li>Send push notifications based on your selected preferences (daily product drops, sealed product releases, delivery updates, and blog posts)</li>
                <li>Operate and manage the Collector's Club loyalty and rewards program via Smile.io</li>
                <li>Record and replay user sessions through LogRocket to diagnose issues, improve usability, and optimize features</li>
                <li>Analyze App usage and search patterns to improve our products and services</li>
                <li>Personalize your experience, including VIP tier benefits and product recommendations</li>
                <li>Detect, investigate, and prevent fraudulent transactions and abuse</li>
                <li>Comply with legal obligations and enforce our Terms</li>
                <li>Respond to your inquiries and provide customer support</li>
                <li>Use recordings of your likeness, image, or voice for social media, marketing, and other commercial purposes as described in our Terms of Use</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">4. How We Share Your Information</h2>
              
              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">4.1 With Shopify</h3>
                <p className="text-sm font-medium">Shopify powers our customer authentication, product catalog, checkout, payment processing, and order fulfillment. Shopify receives your account information, shipping address, payment details, and order history. Burbank Sportscards does not directly collect or store your full payment card information — all payment processing is handled by Shopify and its payment partners. Shopify's data practices are governed by its own privacy policy, available at shopify.com/legal/privacy.</p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">4.2 With Smile.io</h3>
                <p className="text-sm font-medium">To operate our Collector's Club loyalty and rewards program, we share your name, email address, purchase history, and related account information with Smile.io. Smile.io may use this information to manage your rewards account, calculate points and VIP tier status, and send you rewards-related communications. Smile.io's data practices are governed by its own privacy policy, available at smile.io/privacy-policy.</p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">4.3 With LogRocket</h3>
                <p className="text-sm font-medium">To monitor and improve App performance and usability, we share session data — including interaction recordings, screen content, and device information — with LogRocket. When you are logged in, your name, email address, and VIP tier may be associated with your session recording to help us diagnose account-specific issues. LogRocket processes this data on our behalf and in accordance with its own privacy policy, available at logrocket.com/privacy. You may opt out of LogRocket data collection through the App (see Section 7.6).</p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">4.4 With Expo</h3>
                <p className="text-sm font-medium">We use Expo's push notification service to deliver notifications to your device. Expo receives your device push token in order to route notifications. Expo's data practices are governed by its own privacy policy, available at expo.dev/privacy.</p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">4.5 With Other Service Providers</h3>
                <p className="text-sm font-medium">We may share information with additional third-party vendors and service providers who assist us in operating the App, including cloud hosting providers, customer support tools, and operational services. These parties access your data only as necessary to perform services on our behalf.</p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">4.6 Business Transfers</h3>
                <p className="text-sm font-medium">If we are involved in a merger, acquisition, bankruptcy, or sale of all or a portion of our assets, your information may be transferred as part of that transaction. We will notify you via email or prominent notice within the App prior to such a transfer.</p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">4.7 Legal Requirements and Protection</h3>
                <p className="text-sm font-medium">We may disclose your information if we believe in good faith that such disclosure is necessary to: comply with applicable laws, regulations, subpoenas, or court orders; enforce our Terms of Service or other agreements; protect the rights, property, or safety of Burbank Sportscards, our users, or others; and detect and prevent fraud, security breaches, or technical issues.</p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">4.8 With Your Consent</h3>
                <p className="text-sm font-medium">We may share your information for other purposes with your explicit consent.</p>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">5. Tracking and Analytics Technologies</h2>
              <p className="text-sm font-medium">We do not track you across third-party apps or websites for advertising purposes. The App does not use advertising identifiers, and we do not participate in ad networks or sell your data to data brokers.</p>
              <p className="text-sm font-medium">We use the following technologies within the App:</p>
              <ul className="list-disc pl-5 text-sm font-medium text-neutral-500 space-y-1">
                <li>Local storage (AsyncStorage and SecureStore): To store your authentication tokens (encrypted), app preferences, notification settings, cached product data, and saved searches.</li>
                <li>LogRocket SDK: To record anonymized or identified session replays for quality assurance and bug diagnosis.</li>
                <li>Analytics events: To understand feature usage, search patterns, and app performance.</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">6. Data Retention</h2>
              <p className="text-sm font-medium">We retain your personal information for as long as your account is active or as needed to provide services, comply with our legal obligations, resolve disputes, and enforce our agreements. We may retain certain information even after you delete your account as required by law or for legitimate business purposes, including fraud prevention.</p>
              <p className="text-sm font-medium">Push notification tokens are removed from our servers when you log out or delete your account. Cached data stored locally on your device is cleared upon logout.</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">7. Your Rights and Choices</h2>
              
              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">7.1 Access and Correction</h3>
                <p className="text-sm font-medium">You may access and update your account information — including your name, email, phone number, and address — through the App by navigating to Profile &gt; Settings &gt; Profile. For other requests, contact us at info@burbankcards.com.</p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">7.2 Account Deletion</h3>
                <p className="text-sm font-medium">You may delete your account directly within the App by navigating to Profile &gt; Settings &gt; Profile &gt; Delete Account. Upon deletion, your account data — including notification preferences and activity history — will be permanently removed. Certain information may be retained as required by law or for legitimate business purposes.</p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">7.3 California Residents (CCPA)</h3>
                <p className="text-sm font-medium">California residents have additional rights under the California Consumer Privacy Act, including the right to know what personal information we collect, the right to delete personal information, the right to opt out of the sale of personal information, and the right to non-discrimination. **We do not sell your personal information.** To submit a CCPA request, contact info@burbankcards.com.</p>
              </div>

              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">7.4 Marketing Opt-Out</h3>
                <p className="text-sm font-medium">You may opt out of marketing emails by clicking the unsubscribe link in any marketing email. You may not opt out of transactional or service-related communications.</p>
              </div>

              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">7.5 Push Notifications</h3>
                <p className="text-sm font-medium">You may manage push notification categories within the App by navigating to Profile &gt; Notification Preferences. Available categories include daily product drops, sealed product releases, delivery updates, and blog posts.</p>
              </div>

              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">7.6 Analytics and Session Recording Opt-Out</h3>
                <p className="text-sm font-medium">You may opt out of analytics data collection and LogRocket session recording at any time through the App by navigating to Profile &gt; Settings &gt; Usage Data. When analytics are disabled, the App will not send usage events to our servers or record session data via LogRocket.</p>
              </div>

              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-black uppercase tracking-widest text-white/90">7.7 Rewards Communications Opt-Out</h3>
                <p className="text-sm font-medium">You may opt out of rewards and loyalty-related emails from Smile.io by clicking the unsubscribe link in any such communication or by contacting us at info@burbankcards.com.</p>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">8. Data Security</h2>
              <p className="text-sm font-medium">We implement commercially reasonable technical, administrative, and physical security measures to protect your information from unauthorized access, disclosure, alteration, and destruction. Authentication tokens are stored using encrypted on-device storage (SecureStore). All network communications use HTTPS encryption.</p>
              <div className="p-4 bg-brand-red/5 border border-brand-red/10 rounded-xl">
                <p className="text-[10px] font-black uppercase tracking-widest text-brand-red">HOWEVER, NO SECURITY SYSTEM IS IMPENETRABLE. We cannot guarantee the absolute security of your data. You use the App at your own risk.</p>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">9. Children's Privacy</h2>
              <p className="text-sm font-medium">The App is not directed to children under the age of 13. We do not knowingly collect personal information from children under 13. If you believe a child under 13 has provided us with personal information, please contact us immediately at info@burbankcards.com and we will take steps to delete such information.</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">10. Third-Party Links and Services</h2>
              <p className="text-sm font-medium">The App may contain links to third-party websites and services, including but not limited to blog articles on burbankcards.com, FAQ and policy pages, and external account management portals. This Privacy Policy does not apply to third-party services, and we are not responsible for their privacy practices.</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">11. International Data Transfers</h2>
              <p className="text-sm font-medium">Your information may be transferred to and processed in countries other than the country in which you reside, including the United States. These countries may have data protection laws that differ from your home country. By using the App, you consent to such transfers.</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">12. Changes to This Privacy Policy</h2>
              <p className="text-sm font-medium">We reserve the right to update this Privacy Policy at any time. We will notify you of material changes by posting the new policy in the App and updating the "Last Updated" date. Your continued use of the App after such changes constitutes acceptance of the updated policy.</p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-lexend font-black italic uppercase tracking-tighter text-white">13. Contact Us</h2>
              <div className="flex flex-col gap-1">
                <p className="text-sm font-bold text-white uppercase italic tracking-tighter">Burbank Sportscards — Privacy Team</p>
                <p className="text-sm text-neutral-400">Burbank, California</p>
                <p className="text-brand-red font-black italic text-sm mt-1">info@burbankcards.com</p>
              </div>
            </section>

            <div className="pt-8 border-t border-white/5 text-center flex flex-col gap-2">
              <div className="w-12 h-1 w-full bg-brand-red/10 rounded-full mb-4" />
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-600">© 2026 Burbank Sportscards. All Rights Reserved.</p>
            </div>
           </div>
        </div>
      </div>
    </div>
  );

  const renderUsageDataScreen = () => (
    <div className="flex flex-col h-full overflow-hidden bg-surface-lowest">
      <SubScreenHeader title="Usage Data" onBack={() => setActiveSubScreen(null)} />
      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar scroll-smooth px-4 pb-32">
        <div className="max-w-3xl mx-auto flex flex-col gap-5 pt-6">
          <div className="bg-surface-low rounded-xl border border-white/5 p-3 flex flex-col gap-4 shadow-lg">
            <div className="bg-white/5 border border-white/5 rounded-xl px-4 py-2 shadow-inner">
              <Toggle
                enabled={shareUsageData}
                setEnabled={setShareUsageData}
                label="Share Usage Data"
                sublabel={<>Help us improve our app by<br />sharing diagnostic data</>}
              />
            </div>
            
            <div className="flex flex-col gap-2">
              <h5 className="text-[9px] font-bold uppercase tracking-widest text-neutral-500 ml-1">What we collect</h5>
              <div className="bg-white/5 border border-white/5 rounded-xl py-2.5 px-4 shadow-inner">
                <ul className="flex flex-col gap-4 text-xs text-neutral-300">
                  <li className="flex gap-4 border-b border-white/5 pb-4">
                    <div className="mt-1 text-brand-red/60">
                      <Search size={16} />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="font-bold text-white text-[11px]">Search Queries</span>
                      <span className="text-neutral-500 text-[10px] leading-relaxed">- What you search for to improve search accuracy.</span>
                    </div>
                  </li>
                  <li className="flex gap-4 border-b border-white/5 pb-4">
                    <div className="mt-1 text-brand-red/60">
                      <Eye size={16} />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="font-bold text-white text-[11px]">Browsing Activity</span>
                      <span className="text-neutral-500 text-[10px] leading-relaxed">- Product views, filter usage, and screen navigation to understand popular inventory.</span>
                    </div>
                  </li>
                  <li className="flex gap-4 border-b border-white/5 pb-4">
                    <div className="mt-1 text-brand-red/60">
                      <Bell size={16} />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="font-bold text-white text-[11px]">Notification Attribution</span>
                      <span className="text-neutral-500 text-[10px] leading-relaxed">- Helps us understand which notifications are effective so we send fewer irrelevant alerts.</span>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <div className="mt-1 text-brand-red/60">
                      <Bug size={16} />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="font-bold text-white text-[11px]">Session Diagnostics</span>
                      <span className="text-neutral-500 text-[10px] leading-relaxed">- Anonymous crash reports and network errors to fix bugs faster.</span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <p className="text-center text-[10px] text-neutral-600 -mt-2">Usage data is kept only as long as needed</p>
        </div>
      </div>
    </div>
  );

  const MenuLink = ({ title, icon: Icon, onClick }: { title: string, icon: any, onClick: () => void }) => (
    <button
      onClick={onClick}
      className="w-full flex justify-between items-center p-4 bg-surface-low rounded-xl border border-white/5 hover:bg-white/5 hover:border-brand-red/30 transition-all cursor-pointer group shadow-lg"
    >
      <div className="flex items-center gap-4">
        <div className="text-brand-red transition-transform group-active:scale-110">
          <Icon size={20} />
        </div>
        <span className="text-[11px] font-black uppercase tracking-[0.15em] text-on-surface group-hover:text-white transition-colors">{title}</span>
      </div>
      <ChevronDown size={14} className="-rotate-90 text-neutral-600 group-hover:text-brand-red transition-colors" />
    </button>
  );

  // Render Sub-screen if active
  const renderSubScreen = () => (
    <AnimatePresence mode="wait">
      {activeSubScreen && (
        <motion.div
          key={activeSubScreen}
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 200, mass: 0.8 }}
          className="fixed inset-0 z-[100] bg-black"
        >
          {activeSubScreen === 'personal' && renderPersonalScreen()}
          {activeSubScreen === 'password' && renderPasswordScreen()}
          {activeSubScreen === 'payment' && renderPaymentScreen()}
          {activeSubScreen === 'account' && renderFaqScreen()}
          {activeSubScreen === 'preferences' && renderPreferencesScreen()}
          {activeSubScreen === 'help' && renderHelpScreen()}
          {activeSubScreen === 'terms' && renderTermsScreen()}
          {activeSubScreen === 'privacy' && renderPrivacyScreen()}
          {activeSubScreen === 'usage' && renderUsageDataScreen()}
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <div
        className="max-w-3xl mx-auto px-4 pt-10 pb-20 mb-24 flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500 min-h-screen"
      >
        <div className="flex flex-col gap-2.5">
          <MenuLink title="Profile" icon={User} onClick={() => setActiveSubScreen('personal')} />
          <MenuLink title="Payment Methods" icon={CreditCard} onClick={() => setActiveSubScreen('payment')} />
          <MenuLink title="Preferences" icon={Bell} onClick={() => setActiveSubScreen('preferences')} />
          <MenuLink title="Help & Support" icon={HelpCircle} onClick={() => setActiveSubScreen('help')} />
          <MenuLink title="FAQs" icon={FileText} onClick={() => setActiveSubScreen('account')} />
          <MenuLink title="Usage Data" icon={Eye} onClick={() => setActiveSubScreen('usage')} />
          <MenuLink title="Feature Requests" icon={Zap} onClick={() => setFeatureModalOpen(true)} />
          <MenuLink title="Privacy & Policy" icon={ShieldCheck} onClick={() => setActiveSubScreen('privacy')} />
          <MenuLink title="Terms & Conditions" icon={FileText} onClick={() => setActiveSubScreen('terms')} />
        </div>

        <button
          onClick={() => navigate('/')}
          className="w-full bg-surface-high text-neutral-400 border border-white/5 rounded-xl py-4 font-black uppercase tracking-widest hover:bg-brand-red hover:text-white transition-all flex items-center justify-center gap-2 active:scale-95 mt-6 shadow-xl"
        >
          <LogOut size={20} /> Sign Out
        </button>

        <div className="text-center text-[8px] font-bold text-neutral-600 uppercase tracking-[0.3em] mt-8 opacity-50">
          Burbank Sportscards v2.4.0
        </div>
      </div>
      {renderSubScreen()}

      {/* Feature Request Modal */}
      <AnimatePresence>
        {featureModalOpen && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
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
    </>
  );
}
