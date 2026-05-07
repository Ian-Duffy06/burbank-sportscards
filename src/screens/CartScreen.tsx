import { ShoppingCart } from 'lucide-react';

export default function CartScreen() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 p-4 text-center">
      <div className="w-20 h-20 bg-surface-high rounded-full flex items-center justify-center text-on-surface-variant">
        <ShoppingCart size={40} />
      </div>
      <h1 className="text-2xl font-bold uppercase italic">Your Cart is Empty</h1>
      <p className="text-on-surface-variant text-sm max-w-xs">Looks like you haven't added any cards to your cart yet. Time to go hunting!</p>
    </div>
  );
}
