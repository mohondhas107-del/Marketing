import { ShieldAlert } from 'lucide-react';
import ErrorPage from './ErrorPage';

export default function Forbidden() {
  return <ErrorPage code="403" title="Access denied" message="You don't have permission to access this page. Please contact your administrator." icon={ShieldAlert} />;
}
