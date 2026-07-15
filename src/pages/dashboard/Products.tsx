import { Package, Plus, Search, Edit3, Star } from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Select } from '../../components/ui/Form';

interface Product {
  id: string;
  name: string;
  price: string;
  stock: number;
  category: string;
  rating: number;
  image: string;
}

const products: Product[] = [
  { id: 'p1', name: 'Aurora Wireless Headphones', price: '$249', stock: 84, category: 'Audio', rating: 4.8, image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop' },
  { id: 'p2', name: 'Pulse Smart Watch', price: '$399', stock: 42, category: 'Wearables', rating: 4.6, image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop' },
  { id: 'p3', name: 'Nimbus Bluetooth Speaker', price: '$129', stock: 156, category: 'Audio', rating: 4.7, image: 'https://images.pexels.com/photos/1279107/pexels-photo-1279107.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop' },
  { id: 'p4', name: 'Vertex Mechanical Keyboard', price: '$179', stock: 28, category: 'Accessories', rating: 4.9, image: 'https://images.pexels.com/photos/1772123/pexels-photo-1772123.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop' },
  { id: 'p5', name: 'Lumen Desk Lamp', price: '$89', stock: 67, category: 'Home', rating: 4.5, image: 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop' },
  { id: 'p6', name: 'Echo Noise-Canceling Earbuds', price: '$159', stock: 112, category: 'Audio', rating: 4.4, image: 'https://images.pexels.com/photos/3780681/pexels-photo-3780681.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop' },
  { id: 'p7', name: 'Flux Wireless Charger', price: '$49', stock: 234, category: 'Accessories', rating: 4.3, image: 'https://images.pexels.com/photos/4526473/pexels-photo-4526473.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop' },
  { id: 'p8', name: 'Quartz Smart Pen', price: '$119', stock: 19, category: 'Accessories', rating: 4.6, image: 'https://images.pexels.com/photos/261763/pexels-photo-261763.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop' },
  { id: 'p9', name: 'Orbit Webcam 4K', price: '$229', stock: 53, category: 'Electronics', rating: 4.7, image: 'https://images.pexels.com/photos/3662850/pexels-photo-3662850.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop' },
  { id: 'p10', name: 'Spectrum LED Strip Kit', price: '$69', stock: 8, category: 'Home', rating: 4.2, image: 'https://images.pexels.com/photos/4224085/pexels-photo-4224085.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop' },
  { id: 'p11', name: 'Zenith Standing Desk', price: '$549', stock: 14, category: 'Furniture', rating: 4.8, image: 'https://images.pexels.com/photos/667838/pexels-photo-667838.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop' },
  { id: 'p12', name: 'Drift Mouse Pro', price: '$79', stock: 98, category: 'Accessories', rating: 4.5, image: 'https://images.pexels.com/photos/1712/pexels-photo-1712.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop' },
];

const stockTone = (stock: number) => {
  if (stock < 20) return 'error' as const;
  if (stock < 50) return 'warning' as const;
  return 'success' as const;
};

const stockLabel = (stock: number) => {
  if (stock < 20) return 'Low Stock';
  if (stock < 50) return 'Limited';
  return 'In Stock';
};

export default function Products() {
  return (
    <DashboardPage
      title="Products"
      subtitle="Manage your product catalog"
      icon={<Package className="w-5 h-5" />}
      action={<Button><Plus className="w-4 h-4" /> Add Product</Button>}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Products" value="142" icon={<Package className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="In Stock" value="128" icon={<Package className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Low Stock" value="9" icon={<Package className="w-5 h-5" />} color="text-warning-500" />
        <StatCard title="Out of Stock" value="5" icon={<Package className="w-5 h-5" />} color="text-error-500" />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input
            placeholder="Search products..."
            className="w-full pl-11 pr-4 py-2.5 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50"
          />
        </div>
        <div className="flex gap-2">
          <Select
            options={[
              { value: 'all', label: 'All Categories' },
              { value: 'audio', label: 'Audio' },
              { value: 'wearables', label: 'Wearables' },
              { value: 'accessories', label: 'Accessories' },
              { value: 'home', label: 'Home' },
            ]}
            className="!w-auto"
          />
          <Select
            options={[
              { value: 'all', label: 'All Stock' },
              { value: 'in', label: 'In Stock' },
              { value: 'low', label: 'Low Stock' },
              { value: 'out', label: 'Out of Stock' },
            ]}
            className="!w-auto"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {products.map((p) => (
          <GlassCard key={p.id} className="p-4">
            <div className="relative mb-4 rounded-2xl overflow-hidden h-44 bg-neutral-200/30 dark:bg-neutral-800/30">
              <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
              <div className="absolute top-2 right-2">
                <Badge tone={stockTone(p.stock)}>{stockLabel(p.stock)}</Badge>
              </div>
            </div>
            <div className="flex items-center justify-between mb-1">
              <Badge tone="neutral">{p.category}</Badge>
              <span className="flex items-center gap-1 text-xs text-warning-500 font-semibold">
                <Star className="w-3.5 h-3.5 fill-current" /> {p.rating}
              </span>
            </div>
            <h3 className="font-semibold text-sm mt-1 mb-2 leading-snug">{p.name}</h3>
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold font-display text-primary-500">{p.price}</span>
              <span className="text-xs text-neutral-500">{p.stock} in stock</span>
            </div>
            <Button variant="secondary" size="sm" className="w-full mt-4"><Edit3 className="w-3.5 h-3.5" /> Edit Product</Button>
          </GlassCard>
        ))}
      </div>
    </DashboardPage>
  );
}
