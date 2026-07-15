import { type ReactNode } from 'react';
import DashboardLayout from '../../components/layouts/DashboardLayout';
import PageHeader from '../../components/ui/PageHeader';
import GlassCard from '../../components/ui/GlassCard';

interface Props {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
}

export default function DashboardPage({ title, subtitle, icon, action, children }: Props) {
  return (
    <DashboardLayout>
      <PageHeader title={title} subtitle={subtitle} icon={icon} action={action} />
      {children}
    </DashboardLayout>
  );
}
