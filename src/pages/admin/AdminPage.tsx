import { type ReactNode } from 'react';
import AdminLayout from '../../components/layouts/AdminLayout';
import PageHeader from '../../components/ui/PageHeader';

interface Props {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
}

export default function AdminPage({ title, subtitle, icon, action, children }: Props) {
  return (
    <AdminLayout>
      <PageHeader title={title} subtitle={subtitle} icon={icon} action={action} />
      {children}
    </AdminLayout>
  );
}
