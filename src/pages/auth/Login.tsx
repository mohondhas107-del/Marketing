import { Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Github, Chrome } from 'lucide-react';
import AuthLayout from '../../components/layouts/AuthLayout';
import { Input } from '../../components/ui/Form';
import Button from '../../components/ui/Button';

export default function Login() {
  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to your OmniReply AI account">
      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        <Input label="Email address" type="email" placeholder="you@company.com" icon={<Mail className="w-4 h-4" />} />
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300">Password</label>
            <Link to="/forgot-password" className="text-xs text-primary-500 hover:underline">Forgot password?</Link>
          </div>
          <Input type="password" placeholder="••••••••" icon={<Lock className="w-4 h-4" />} />
        </div>
        <label className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
          <input type="checkbox" className="w-4 h-4 rounded border-neutral-300 text-primary-600 focus:ring-primary-500" />
          Remember me for 30 days
        </label>
        <Link to="/dashboard">
          <Button className="w-full" size="lg">Sign in <ArrowRight className="w-4 h-4" /></Button>
        </Link>
      </form>

      <div className="my-6 flex items-center gap-3">
        <div className="flex-1 h-px bg-neutral-200 dark:bg-neutral-800" />
        <span className="text-xs text-neutral-400">or continue with</span>
        <div className="flex-1 h-px bg-neutral-200 dark:bg-neutral-800" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button className="flex items-center justify-center gap-2 py-3 rounded-xl glass text-sm font-medium hover:scale-105 transition-transform">
          <Chrome className="w-4 h-4" /> Google
        </button>
        <button className="flex items-center justify-center gap-2 py-3 rounded-xl glass text-sm font-medium hover:scale-105 transition-transform">
          <Github className="w-4 h-4" /> GitHub
        </button>
      </div>

      <p className="mt-6 text-center text-sm text-neutral-500">
        Don't have an account? <Link to="/register" className="text-primary-500 font-semibold hover:underline">Sign up free</Link>
      </p>
    </AuthLayout>
  );
}
