import { useState } from 'react';
import { Calendar, Clock, Plus, ChevronLeft, ChevronRight, Video, Phone, MapPin, User, X } from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Select, Textarea } from '../../components/ui/Form';
import Avatar from '../../components/ui/Avatar';

interface Appointment {
  id: string;
  title: string;
  customer: string;
  avatar: string;
  time: string;
  date: string;
  duration: string;
  type: 'video' | 'call' | 'in-person';
  status: 'upcoming' | 'confirmed' | 'completed' | 'cancelled';
}

const appointments: Appointment[] = [
  { id: 'ap1', title: 'Product Demo Call', customer: 'Sarah Chen', avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', time: '09:00 AM', date: 'Jul 15', duration: '30 min', type: 'video', status: 'confirmed' },
  { id: 'ap2', title: 'Onboarding Session', customer: 'Marcus Webb', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', time: '11:30 AM', date: 'Jul 15', duration: '45 min', type: 'video', status: 'upcoming' },
  { id: 'ap3', title: 'Support Follow-up', customer: 'Priya Patel', avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', time: '02:00 PM', date: 'Jul 15', duration: '20 min', type: 'call', status: 'confirmed' },
  { id: 'ap4', title: 'Sales Consultation', customer: 'Tomás Rivera', avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', time: '04:15 PM', date: 'Jul 15', duration: '60 min', type: 'in-person', status: 'upcoming' },
  { id: 'ap5', title: 'Quarterly Review', customer: 'Yuki Tanaka', avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', time: '10:00 AM', date: 'Jul 16', duration: '90 min', type: 'video', status: 'confirmed' },
  { id: 'ap6', title: 'Renewal Discussion', customer: 'Olivia Brooks', avatar: 'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', time: '03:30 PM', date: 'Jul 17', duration: '30 min', type: 'call', status: 'upcoming' },
];

const monthDays = Array.from({ length: 31 }, (_, i) => i + 1);
const firstDayOffset = 0;
const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const today = 15;
const appointmentDays = [15, 16, 17, 22, 24, 29];

const typeConfig = {
  video: { icon: Video, color: 'text-primary-500', bg: 'bg-primary-500/10', label: 'Video' },
  call: { icon: Phone, color: 'text-success-500', bg: 'bg-success-500/10', label: 'Phone' },
  'in-person': { icon: MapPin, color: 'text-warning-500', bg: 'bg-warning-500/10', label: 'In-Person' },
};

const statusTone = { upcoming: 'warning' as const, confirmed: 'success' as const, completed: 'neutral' as const, cancelled: 'error' as const };

export default function Appointments() {
  const [showForm, setShowForm] = useState(false);

  return (
    <DashboardPage
      title="Appointments"
      subtitle="Schedule and manage customer appointments"
      icon={<Calendar className="w-5 h-5" />}
      action={<Button onClick={() => setShowForm(!showForm)}><Plus className="w-4 h-4" /> New Appointment</Button>}
    >
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-5 mb-6">
        <StatCard title="Today" value={appointments.filter((a) => a.date === 'Jul 15').length} icon={<Calendar className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="This Week" value="14" icon={<Clock className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Confirmed" value={appointments.filter((a) => a.status === 'confirmed').length} icon={<User className="w-5 h-5" />} color="text-warning-500" />
        <StatCard title="Completion Rate" value="92%" icon={<Calendar className="w-5 h-5" />} color="text-primary-500" />
      </div>

      {showForm && (
        <GlassCard hover={false} className="p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-lg">Create Appointment</h3>
            <button onClick={() => setShowForm(false)} className="w-8 h-8 rounded-lg glass flex items-center justify-center text-neutral-400 hover:text-error-500 transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Input label="Title" placeholder="Appointment title" defaultValue="Product Demo" />
            <Input label="Customer" placeholder="Customer name" />
            <Input label="Date" type="date" />
            <Input label="Time" type="time" />
            <Select label="Type" options={[
              { value: 'video', label: 'Video Call' },
              { value: 'call', label: 'Phone Call' },
              { value: 'in-person', label: 'In-Person' },
            ]} />
            <Select label="Duration" options={[
              { value: '15', label: '15 minutes' },
              { value: '30', label: '30 minutes' },
              { value: '45', label: '45 minutes' },
              { value: '60', label: '1 hour' },
              { value: '90', label: '1.5 hours' },
            ]} />
            <Textarea label="Notes" placeholder="Add any notes for this appointment..." className="sm:col-span-2" rows={3} />
          </div>
          <div className="flex justify-end gap-2 mt-5">
            <Button variant="secondary" onClick={() => setShowForm(false)}>Cancel</Button>
            <Button><Plus className="w-4 h-4" /> Create</Button>
          </div>
        </GlassCard>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <GlassCard hover={false} className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-lg">July 2024</h3>
            <div className="flex gap-1">
              <button className="w-8 h-8 rounded-lg glass flex items-center justify-center hover:scale-105 transition-transform">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button className="w-8 h-8 rounded-lg glass flex items-center justify-center hover:scale-105 transition-transform">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2 mb-2">
            {weekDays.map((d) => (
              <div key={d} className="text-center text-xs font-semibold text-neutral-400 py-2">{d}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: firstDayOffset }).map((_, i) => (
              <div key={`e${i}`} className="aspect-square" />
            ))}
            {monthDays.map((day) => {
              const hasAppt = appointmentDays.includes(day);
              const isToday = day === today;
              return (
                <div
                  key={day}
                  className={`aspect-square rounded-xl flex flex-col items-center justify-center text-sm cursor-pointer transition-all ${
                    isToday
                      ? 'bg-primary-600 text-white font-bold shadow-glow'
                      : hasAppt
                      ? 'glass border border-primary-500/30 hover:scale-105'
                      : 'hover:bg-primary-500/5'
                  }`}
                >
                  <span>{day}</span>
                  {hasAppt && !isToday && (
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-0.5" />
                  )}
                </div>
              );
            })}
          </div>
        </GlassCard>

        {/* Upcoming list */}
        <div className="space-y-3">
          <h3 className="font-semibold text-lg px-1">Upcoming</h3>
          {appointments.map((apt) => {
            const { icon: TypeIcon, color, bg, label } = typeConfig[apt.type];
            return (
              <GlassCard key={apt.id} className="p-4">
                <div className="flex items-start gap-3">
                  <Avatar src={apt.avatar} alt={apt.customer} size="md" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-sm truncate">{apt.title}</span>
                      <Badge tone={statusTone[apt.status]}>{apt.status}</Badge>
                    </div>
                    <div className="text-xs text-neutral-500 mt-0.5">{apt.customer}</div>
                    <div className="flex items-center gap-3 mt-2 text-xs text-neutral-500">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {apt.time}</span>
                      <span>{apt.date}</span>
                      <span className={`flex items-center gap-1 ${color}`}>
                        <span className={`w-5 h-5 rounded ${bg} flex items-center justify-center`}>
                          <TypeIcon className="w-3 h-3" />
                        </span>
                        {label}
                      </span>
                    </div>
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </DashboardPage>
  );
}
