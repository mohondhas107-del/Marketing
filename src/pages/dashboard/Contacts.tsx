import { Users, Plus, Search, Mail, Phone, Download, MoreVertical } from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import DataTable from '../../components/ui/DataTable';

interface Contact {
  id: string;
  name: string;
  avatar: string;
  email: string;
  phone: string;
  channel: string;
  lastContact: string;
}

const contacts: Contact[] = [
  { id: 'u1', name: 'Sarah Chen', avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', email: 'sarah.chen@email.com', phone: '+1 (415) 555-0142', channel: 'WhatsApp', lastContact: 'Jul 14, 2024' },
  { id: 'u2', name: 'Marcus Webb', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', email: 'marcus.webb@email.com', phone: '+1 (212) 555-0198', channel: 'Messenger', lastContact: 'Jul 14, 2024' },
  { id: 'u3', name: 'Priya Patel', avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', email: 'priya.patel@email.com', phone: '+44 20 7946 0958', channel: 'Email', lastContact: 'Jul 13, 2024' },
  { id: 'u4', name: 'Tomás Rivera', avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', email: 'tomas.rivera@email.com', phone: '+34 600 123 456', channel: 'Website', lastContact: 'Jul 13, 2024' },
  { id: 'u5', name: 'Yuki Tanaka', avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', email: 'yuki.tanaka@email.com', phone: '+81 90 1234 5678', channel: 'WhatsApp', lastContact: 'Jul 12, 2024' },
  { id: 'u6', name: 'Olivia Brooks', avatar: 'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', email: 'olivia.brooks@email.com', phone: '+1 (310) 555-0177', channel: 'Messenger', lastContact: 'Jul 12, 2024' },
  { id: 'u7', name: 'David Kim', avatar: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', email: 'david.kim@email.com', phone: '+82 10 1234 5678', channel: 'Email', lastContact: 'Jul 11, 2024' },
  { id: 'u8', name: 'Emma Wilson', avatar: 'https://images.pexels.com/photos/1462630/pexels-photo-1462630.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', email: 'emma.wilson@email.com', phone: '+61 412 345 678', channel: 'Website', lastContact: 'Jul 10, 2024' },
  { id: 'u9', name: 'Liam Murphy', avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', email: 'liam.murphy@email.com', phone: '+353 87 123 4567', channel: 'WhatsApp', lastContact: 'Jul 10, 2024' },
  { id: 'u10', name: 'Sofia Garcia', avatar: 'https://images.pexels.com/photos/1392714/pexels-photo-1392714.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', email: 'sofia.garcia@email.com', phone: '+34 677 654 321', channel: 'Instagram', lastContact: 'Jul 9, 2024' },
];

const channelTone: Record<string, 'success' | 'primary' | 'warning' | 'neutral'> = {
  WhatsApp: 'success', Messenger: 'primary', Email: 'warning', Website: 'neutral', Instagram: 'primary',
};

export default function Contacts() {
  const columns = [
    {
      key: 'name',
      label: 'Name',
      render: (r: any) => (
        <div className="flex items-center gap-3">
          <img src={r.avatar} alt={r.name} className="w-10 h-10 rounded-full object-cover" />
          <span className="font-medium">{r.name}</span>
        </div>
      ),
    },
    { key: 'email', label: 'Email', render: (r: any) => <span className="flex items-center gap-1.5 text-neutral-500"><Mail className="w-3.5 h-3.5" />{r.email}</span> },
    { key: 'phone', label: 'Phone', render: (r: any) => <span className="flex items-center gap-1.5 text-neutral-500"><Phone className="w-3.5 h-3.5" />{r.phone}</span> },
    { key: 'channel', label: 'Channel', render: (r: any) => <Badge tone={channelTone[r.channel] || 'neutral'}>{r.channel}</Badge> },
    { key: 'lastContact', label: 'Last Contact' },
    {
      key: 'actions',
      label: '',
      render: () => <button className="text-neutral-400 hover:text-primary-500 transition-colors"><MoreVertical className="w-4 h-4" /></button>,
    },
  ];

  return (
    <DashboardPage
      title="Contacts"
      subtitle="Manage your customer contact directory"
      icon={<Users className="w-5 h-5" />}
      action={
        <div className="flex gap-2">
          <Button variant="secondary"><Download className="w-4 h-4" /> Export</Button>
          <Button><Plus className="w-4 h-4" /> Add Contact</Button>
        </div>
      }
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
        <StatCard title="Total Contacts" value="2,847" icon={<Users className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="Active This Month" value="1,294" icon={<Mail className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="New This Week" value="87" icon={<Plus className="w-5 h-5" />} color="text-warning-500" />
      </div>

      <div className="flex items-center justify-between gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input
            placeholder="Search contacts by name, email, or phone..."
            className="w-full pl-11 pr-4 py-2.5 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50"
          />
        </div>
      </div>

      <DataTable columns={columns} data={contacts} />
    </DashboardPage>
  );
}
