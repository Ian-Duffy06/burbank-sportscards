import { ChevronRight } from 'lucide-react';

export default function OrdersScreen() {
  const orders = [
    { id: '#BB-84920', status: 'Delivered', date: 'Oct 12, 2023', items: 3, price: '$1,450.00', statusColor: 'bg-surface-highest text-on-surface-variant' },
    { id: '#BB-84915', status: 'Shipped', date: 'Oct 05, 2023', items: 1, price: '$3,200.00', statusColor: 'bg-brand-red text-white' },
    { id: '#BB-84899', status: 'Processing', date: 'Sep 28, 2023', items: 5, price: '$850.50', statusColor: 'border border-white/20 text-neutral-400' },
    { id: '#BB-84501', status: 'Delivered', date: 'Aug 15, 2023', items: 2, price: '$4,100.00', statusColor: 'bg-surface-highest text-on-surface-variant' },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 mb-24 flex flex-col gap-6 animate-in slide-in-from-left-4 duration-500">
      <div className="flex flex-col gap-3">
        {orders.map((order) => (
          <button key={order.id} className="w-full text-left bg-surface-low hover:bg-surface-high transition-all rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-white/5 active:scale-[0.99] group shadow-xl">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-3">
                <span className="font-bold text-sm text-on-surface">{order.id}</span>
                <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-[0.15em] ${order.statusColor}`}>
                  {order.status}
                </span>
              </div>
              <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">{order.date} • {order.items} Items</span>
            </div>
            <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-6 sm:gap-8">
              <span className="text-lg font-bold text-brand-red tracking-tight">{order.price}</span>
              <ChevronRight size={20} className="text-neutral-600 group-hover:text-white transition-colors" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
