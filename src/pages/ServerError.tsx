import { ServerCrash } from 'lucide-react';
import ErrorPage from './ErrorPage';

export default function ServerError() {
  return <ErrorPage code="500" title="Server error" message="Something went wrong on our end. Our team has been notified and is working on it." icon={ServerCrash} />;
}
