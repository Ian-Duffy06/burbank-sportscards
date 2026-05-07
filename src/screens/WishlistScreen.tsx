import { Heart } from 'lucide-react';

export default function WishlistScreen() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 p-4 text-center">
      <div className="w-20 h-20 bg-surface-high rounded-full flex items-center justify-center text-on-surface-variant">
        <Heart size={40} />
      </div>
      <h1 className="text-2xl font-bold uppercase italic">Your Wishlist</h1>
      <p className="text-on-surface-variant text-sm max-w-xs">Keep track of the grails you're chasing. Your wishlist is currently empty.</p>
    </div>
  );
}
