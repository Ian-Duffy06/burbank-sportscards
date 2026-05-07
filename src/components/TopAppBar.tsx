import { useState } from 'react';
import { Bell, UserCircle, Search, SlidersHorizontal, ArrowLeft, X, BellOff } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

export default function TopAppBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [showNotifications, setShowNotifications] = useState(false);

  const isProfileRelated = ['/profile', '/orders', '/club'].includes(location.pathname);
  const isDailyDrop = ['/daily-drop', '/new-sealed'].includes(location.pathname);
  const showSearch = ['/', '/wishlist', '/sealed', '/supplies', '/singles', '/daily-drop', '/new-sealed'].includes(location.pathname);
  const showFilter = ['/sealed', '/supplies', '/singles', '/daily-drop', '/new-sealed'].includes(location.pathname);

  return (
    <>
      <header className="bg-black w-full sticky top-0 z-[60] border-b border-white/10 flex flex-col px-4 pt-1 gap-1 shadow-none transition-all">
        <div className="flex justify-between items-center w-full pt-1 text-white">
          {(!isProfileRelated && !isDailyDrop) ? (
            <button 
              onClick={() => setShowNotifications(true)}
              className="text-neutral-400 hover:opacity-80 active:scale-95 transition-all flex items-center justify-center w-10 h-10"
            >
              <Bell size={24} />
            </button>
          ) : (
            <button
              className="text-neutral-400 hover:opacity-80 active:scale-95 transition-all flex items-center justify-center w-10 h-10"
              onClick={() => {
                if (isProfileRelated) navigate('/');
                else if (location.pathname === '/new-sealed') navigate('/sealed');
                else navigate(-1);
              }}
            >
              <ArrowLeft size={24} />
            </button>
          )}

          <h1
            className={`font-black italic font-lexend uppercase tracking-tighter text-center flex-1 
              ${isDailyDrop ? 'text-white text-xl' : 'text-brand-red text-lg'}`}
          >
            {location.pathname === '/orders' ? 'ORDER HISTORY' : 
             location.pathname === '/club' ? "COLLECTOR'S CLUB" :
             location.pathname === '/profile' ? 'PROFILE' : 
             location.pathname === '/daily-drop' ? 'DAILY SINGLES DROP' :
             location.pathname === '/new-sealed' ? 'NEW SEALED RELEASES' :
             'BURBANK SPORTSCARDS'}
          </h1>

          {(isProfileRelated || isDailyDrop) ? (
            <div className="w-10 h-10" /> // Right spacer
          ) : (
            <button
              className="text-neutral-400 hover:opacity-80 active:scale-95 transition-all flex items-center justify-center w-10 h-10"
              onClick={() => navigate('/profile')}
            >
              <UserCircle size={24} />
            </button>
          )}
        </div>

        {showSearch && (
          <div className="w-full flex items-center gap-2 pb-3 pt-1">
            <div className="flex-1 bg-surface-high rounded-full flex items-center px-4 py-2 border border-white/10 focus-within:border-brand-red/50 transition-colors">
              <Search size={18} className="text-on-surface-variant mr-2" />
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent border-none text-on-surface w-full focus:ring-0 placeholder:text-on-surface-variant text-sm"
              />
            </div>
            {showFilter && (
              <button
                className="bg-surface-high border border-white/10 rounded-full w-10 h-10 flex items-center justify-center text-on-surface hover:bg-surface-highest transition-colors active:scale-95"
                onClick={() => {
                  const map: Record<string, string> = {
                    '/': 'home',
                    '/wishlist': 'wishlist',
                    '/sealed': 'sealed',
                    '/supplies': 'supplies',
                    '/singles': 'singles',
                    '/daily-drop': 'daily-drop',
                    '/new-sealed': 'new-sealed'
                  };
                  const type = map[location.pathname] || 'home';
                  navigate(`/filters/${type}`);
                }}
              >
                <SlidersHorizontal size={18} />
              </button>
            )}
          </div>
        )}
      </header>

      {/* Notifications Drawer */}
      <AnimatePresence>
        {showNotifications && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowNotifications(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[70]"
            />
            <motion.div
              initial={{ y: '-100%' }}
              animate={{ y: 0 }}
              exit={{ y: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 inset-x-0 h-1/2 bg-neutral-950 border-b border-white/10 z-[80] rounded-b-[32px] flex flex-col"
            >
              <div className="flex items-center justify-center px-6 py-6 border-b border-white/5 relative">
                <button 
                  onClick={() => setShowNotifications(false)}
                  className="absolute left-6 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-neutral-400 hover:text-white"
                >
                  <ArrowLeft size={20} />
                </button>
                <h2 className="text-xl font-black italic uppercase tracking-tighter">Notifications</h2>
              </div>
              
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                <div className="w-16 h-16 bg-neutral-900 rounded-full flex items-center justify-center mb-4 border border-white/5">
                  <BellOff size={32} className="text-neutral-600" />
                </div>
                <p className="text-sm font-bold uppercase tracking-widest text-neutral-500">
                  No notifications right now,<br />come back later
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
