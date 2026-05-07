import { Layers, Package2, Home, Heart, ShoppingCart, ClipboardList, Trophy, User } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';

export default function BottomNavBar() {
  const location = useLocation();
  const navigate = useNavigate();

  const profilePaths = ['/profile', '/orders', '/club'];
  const isProfileMode = profilePaths.includes(location.pathname);

  const mainNavItems = [
    { label: 'Singles', icon: Layers, path: '/singles' },
    { label: 'Sealed', icon: Package2, path: '/sealed' },
    { label: 'Home', icon: Home, path: '/' },
    { label: 'Wishlist', icon: Heart, path: '/wishlist' },
    { label: 'Cart', icon: ShoppingCart, path: '/cart' },
  ];

  const profileNavItems = [
    { label: 'Orders', icon: ClipboardList, path: '/orders' },
    { label: "Club", icon: Trophy, path: '/club' },
    { label: 'Profile', icon: User, path: '/profile' },
  ];

  const navItems = isProfileMode ? profileNavItems : mainNavItems;

  return (
    <nav className="bg-surface-lowest border-t border-white/5 shadow-2xl fixed bottom-0 left-0 w-full z-50 flex justify-around items-end pb-4 px-2 rounded-t-xl transition-all">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        const Icon = item.icon;

        return (
          <button
            key={item.path}
            onClick={() => {
              if (isActive) {
                const scrollContainer = document.getElementById('main-scroll-container');
                if (scrollContainer) {
                  scrollContainer.scrollTo({ top: 0, behavior: 'smooth' });
                }
              } else {
                navigate(item.path);
              }
            }}
            className="flex flex-col items-center justify-center relative transition-all group"
          >
            {isActive ? (
              <motion.div
                layoutId="active-nav-indicator"
                className="bg-brand-red text-white rounded-full w-12 h-12 flex items-center justify-center shadow-lg shadow-brand-red/20 mb-1 ring-2 ring-brand-red ring-offset-2 ring-offset-black"
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              >
                <Icon size={24} className="filled-icon" />
              </motion.div>
            ) : (
              <div className="flex flex-col items-center justify-center text-neutral-500 hover:text-brand-red p-2 transition-colors">
                <Icon size={24} className="mb-1 group-active:scale-90 transition-transform" />
                <span className="font-bold text-[10px] uppercase tracking-wider">{item.label}</span>
              </div>
            )}
            {item.label === 'Cart' && !isActive && (
              <span className="absolute top-2 right-2 w-2 h-2 bg-brand-red rounded-full border border-black"></span>
            )}
          </button>
        );
      })}
    </nav>
  );
}
