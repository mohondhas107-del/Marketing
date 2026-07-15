import { Boxes, AlertTriangle, Package, TrendingDown, Plus } from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Progress from '../../components/ui/Progress';
import DataTable from '../../components/ui/DataTable';

interface InventoryItem {
  id: string;
  product: string;
  sku: string;
  stock: number;
  max: number;
  status: 'in' | 'low' | 'out';
}

const inventory: InventoryItem[] = [
  { id: 'i1', product: 'Aurora Wireless Headphones', sku: 'AUR-WH-001', stock: 84, max: 100, status: 'in' },
  { id: 'i2', product: 'Pulse Smart Watch', sku: 'PUL-SW-002', stock: 42, max: 100, status: 'in' },
  { id: 'i3', product: 'Nimbus Bluetooth Speaker', sku: 'NIM-BS-003', stock: 156, max: 200, status: 'in' },
  { id: 'i4', product: 'Vertex Mechanical Keyboard', sku: 'VTX-KB-004', stock: 28, max: 100, status: 'in' },
  { id: 'i5', product: 'Lumen Desk Lamp', sku: 'LUM-DL-005', stock: 12, max: 80, status: 'low' },
  { id: 'i6', product: 'Echo Noise-Canceling Earbuds', sku: 'ECH-NE-006', stock: 112, max: 150, status: 'in' },
  { id: 'i7', product: 'Flux Wireless Charger', sku: 'FLX-WC-007', stock: 234, max: 300, status: 'in' },
  { id: 'i8', product: 'Quartz Smart Pen', sku: 'QTZ-SP-008', stock: 8, max: 60, status: 'low' },
  { id: 'i9', product: 'Orbit Webcam 4K', sku: 'ORB-WC-009', stock: 53, max: 100, status: 'in' },
  { id: 'i10', product: 'Spectrum LED Strip Kit', sku: 'SPC-LS-010', stock: 0, max: 100, status: 'out' },
  { id: 'i11', product: 'Zenith Standing Desk', sku: 'ZEN-SD-011', stock: 14, max: 50, status: 'in' },
  { id: 'i12', product: 'Drift Mouse Pro', sku: 'DRF-MP-012', stock: 5, max: 80, status: 'low' },
];

const statusConfig = {
  in: { tone: 'success' as const, label: 'In Stock' },
  low: { tone: 'warning' as const, label: 'Low Stock' },
  out: { tone: 'error' as const, label: 'Out of Stock' },
};

const lowStockItems = inventory.filter((i) => i.status === 'low' || i.status === 'out');

export default function Inventory() {
  const columns = [
    { key: 'product', label: 'Product', render: (r: any) => <span className="font-medium">{r.product}</span> },
    { key: 'sku', label: 'SKU', render: (r: any) => <span className="font-mono text-neutral-500">{r.sku}</span> },
    {
      key: 'stock',
      label: 'Stock Level',
      render: (r: any) => (
        <div className="min-w-[140px]">
          <div className="flex justify-between text-xs mb-1.5">
            <span className="font-semibold">{r.stock}</span>
            <span className="text-neutral-400">/ {r.max}</span>
          </div>
          <Progress
            value={r.stock}
            max={r.max}
            color={r.status === 'out' ? 'bg-error-500' : r.status === 'low' ? 'bg-warning-500' : 'bg-success-500'}
            size="sm"
          />
        </div>
      ),
    },
    { key: 'status', label: 'Status', render: (r: any) => <Badge tone={statusConfig[r.status as keyof typeof statusConfig].tone}>{statusConfig[r.status as keyof typeof statusConfig].label}</Badge> },
    {
      key: 'action',
      label: '',
      render: () => <Button variant="ghost" size="sm"><Plus className="w-3.5 h-3.5" /> Restock</Button>,
    },
  ];

  return (
    <DashboardPage
      title="Inventory"
      subtitle="Track stock levels and manage restocking"
      icon={<Boxes className="w-5 h-5" />}
      action={<Button><Plus className="w-4 h-4" /> Add Item</Button>}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Items" value="142" icon={<Package className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="In Stock" value="128" icon={<Package className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Low Stock" value="9" icon={<TrendingDown className="w-5 h-5" />} color="text-warning-500" />
        <StatCard title="Out of Stock" value="5" icon={<AlertTriangle className="w-5 h-5" />} color="text-error-500" />
      </div>

      {lowStockItems.length > 0 && (
        <GlassCard hover={false} className="p-5 mb-6 border-l-4 border-warning-500">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-warning-500" />
            <h3 className="font-semibold text-sm">Low Stock Alerts</h3>
            <Badge tone="warning">{lowStockItems.length} items</Badge>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {lowStockItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-3 rounded-xl bg-neutral-500/5 border border-neutral-200/30 dark:border-neutral-800/30">
                <div>
                  <div className="text-sm font-medium">{item.product}</div>
                  <div className="text-xs text-neutral-500 font-mono">{item.sku}</div>
                </div>
                <div className="text-right">
                  <div className={`text-lg font-bold ${item.status === 'out' ? 'text-error-500' : 'text-warning-500'}`}>{item.stock}</div>
                  <div className="text-xs text-neutral-400">left</div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      <DataTable columns={columns} data={inventory} />
    </DashboardPage>
  );
}
