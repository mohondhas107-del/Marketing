import { Link } from 'react-router-dom';
import { Mail, ArrowRight } from 'lucide-react';
import AuthLayout from '../../components/layouts/AuthLayout';
import { Input } from '../../components/ui/Form';
import Button from '../../components/ui/Button';

export default function ForgotPassword() {
  return (
    <AuthLayout title="Reset your password" subtitle="Enter your email and we'll send you a reset link.">
      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        <Input label="Email address" type="email" placeholder="you@company.com" icon={<Mail className="w-4 h-4" />} />
        <Button className="w-full" size="lg">Send reset link <ArrowRight className="w-4 h-4" /></Button>
      </form>
      <p className="mt-6 text-center text-sm text-neutral-500">
        Remember your password? <Link to="/login" className="text-primary-500 font-semibold hover:underline">Back to sign in</Link>
      </p>
    </AuthLayout>
  );
}
