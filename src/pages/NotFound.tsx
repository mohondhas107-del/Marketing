import { FileQuestion } from 'lucide-react';
import ErrorPage from './ErrorPage';

export default function NotFound() {
  return <ErrorPage code="404" title="Page not found" message="The page you're looking for doesn't exist or has been moved." icon={FileQuestion} />;
}
