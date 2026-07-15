import { ShoppingCart, Plus, Download, Eye, TrendingUp } from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import DataTable from '../../components/ui/DataTable';

interface Order {
  id: string;
  customer: string;
  avatar: string;
  product: string;
  amount: string;
  status: 'completed' | 'pending' | 'shipped' | 'cancelled';
  date: string;
}

const orders: Order[] = [
  { id: '#ORD-4821', customer: 'Sarah Chen', avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', product: 'Aurora Wireless Headphones', amount: '$249.00', status: 'pending', date: 'Jul 14, 2024' },
  { id: '#ORD-4820', customer: 'Marcus Webb', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', product: 'Pulse Smart Watch', amount: '$399.00', status: 'shipped', date: 'Jul 14, 2024' },
  { id: '#ORD-4819', customer: 'Priya Patel', avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', product: 'Nimbus Bluetooth Speaker', amount: '$129.00', status: 'completed', date: 'Jul 13, 2024' },
  { id: '#ORD-4818', customer: 'Tomás Rivera', avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', product: 'Vertex Mechanical Keyboard', amount: '$179.00', status: 'completed', date: 'Jul 13, 2024' },
  { id: '#ORD-4817', customer: 'Yuki Tanaka', avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', product: 'Lumen Desk Lamp', amount: '$89.00', status: 'cancelled', date: 'Jul 12, 2024' },
  { id: '#ORD-4816', customer: 'Olivia Brooks', avatar: 'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', product: 'Echo Noise-Canceling Earbuds', amount: '$159.00', status: 'shipped', date: 'Jul 12, 2024' },
  { id: '#ORD-4815', customer: 'David Kim', avatar: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', product: 'Flux Wireless Charger', amount: '$49.00', status: 'completed', date: 'Jul 11, 2024' },
  { id: '#ORD-4814', customer: 'Emma Wilson', avatar: 'https://images.pexels.com/photos/1462630/pexels-photo-1462630.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', product: 'Quartz Smart Pen', amount: '$119.00', status: 'pending', date: 'Jul 11, 2024' },
  { id: '#ORD-4813', customer: 'Liam Murphy', avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', product: 'Orbit Webcam 4K', amount: '$229.00', status: 'shipped', date: 'Jul 10, 2024' },
  { id: '#ORD-4812', customer: 'Sofia Garcia', avatar: 'https://images.pexels.com/photos/1392714/pexels-photo-1392714.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', product: 'Spectrum LED Strip Kit', amount: '$69.00', status: 'completed', date: 'Jul 10, 2024' },
];

const statusConfig = {
  completed: { tone: 'success' as const, label: 'Completed' },
  pending: { tone: 'warning' as const, label: 'Pending' },
  shipped: { tone: 'primary' as const, label: 'Shipped' },
  cancelled: { tone: 'error' as const, label: 'Cancelled' },
};

export default function Orders() {
  const columns = [
    { key: 'id', label: 'Order ID', render: (r: any) => <span className="font-mono font-semibold text-primary-500">{r.id}</span> },
    {
      key: 'customer',
      label: 'Customer',
      render: (r: any) => (
        <div className="flex items-center gap-3">
          <img src={r.avatar} alt={r.customer} className="w-9 h-9 rounded-full object-cover" />
          <span className="font-medium">{r.customer}</span>
        </div>
      ),
    },
    { key: 'product', label: 'Product' },
    { key: 'amount', label: 'Amount', render: (r: any) => <span className="font-bold">{r.amount}</span> },
    { key: 'status', label: 'Status', render: (r: any) => <Badge tone={statusConfig[r.status as keyof typeof statusConfig].tone}>{statusConfig[r.status as keyof typeof statusConfig].label}</Badge> },
    { key: 'date', label: 'Date' },
    {
      key: 'actions',
      label: '',
      render: () => <button className="text-neutral-400 hover:text-primary-500 transition-colors"><Eye className="w-4 h-4" /></button>,
    },
  ];

  return (
    <DashboardPage
      title="Orders"
      subtitle="Track and manage customer orders"
      icon={<ShoppingCart className="w-5 h-5" />}
      action={
        <div className="flex gap-2">
          <Button variant="secondary"><Download className="w-4 h-4" /> Export</Button>
          <Button><Plus className="w-4 h-4" /> New Order</Button>
        </div>
      }
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Orders" value="1,284" icon={<ShoppingCart className="w-5 h-5" />} trend={8.4} color="text-primary-500" />
        <StatCard title="Pending" value="42" icon={<ShoppingCart className="w-5 h-5" />} color="text-warning-500" />
        <StatCard title="Completed" value="1,197" icon={<ShoppingCart className="w-5 h-5" />} trend={5.2} color="text-success-500" />
        <StatCard title="Revenue" value="$284K" icon={<TrendingUp className="w-5 h-5" />} trend={12.8} color="text-primary-500" />
      </div>

      <DataTable columns={columns} data={orders} />
    </DashboardPage>
  );
}
