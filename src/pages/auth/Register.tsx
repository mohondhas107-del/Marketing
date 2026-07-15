import { Link } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight, Github, Chrome, Building2 } from 'lucide-react';
import AuthLayout from '../../components/layouts/AuthLayout';
import { Input } from '../../components/ui/Form';
import Button from '../../components/ui/Button';

export default function Register() {
  return (
    <AuthLayout title="Create your account" subtitle="Start your 14-day free trial. No credit card required.">
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div className="grid grid-cols-2 gap-4">
          <Input label="First name" placeholder="Sarah" icon={<User className="w-4 h-4" />} />
          <Input label="Last name" placeholder="Chen" />
        </div>
        <Input label="Company name" placeholder="Lumen Fashion" icon={<Building2 className="w-4 h-4" />} />
        <Input label="Work email" type="email" placeholder="you@company.com" icon={<Mail className="w-4 h-4" />} />
        <Input label="Password" type="password" placeholder="Min. 8 characters" icon={<Lock className="w-4 h-4" />} />
        <label className="flex items-start gap-2 text-sm text-neutral-600 dark:text-neutral-400">
          <input type="checkbox" className="w-4 h-4 mt-0.5 rounded border-neutral-300 text-primary-600 focus:ring-primary-500" />
          <span>I agree to the <a href="#" className="text-primary-500 hover:underline">Terms of Service</a> and <a href="#" className="text-primary-500 hover:underline">Privacy Policy</a></span>
        </label>
        <Link to="/onboarding">
          <Button className="w-full" size="lg">Create account <ArrowRight className="w-4 h-4" /></Button>
        </Link>
      </form>

      <div className="my-6 flex items-center gap-3">
        <div className="flex-1 h-px bg-neutral-200 dark:bg-neutral-800" />
        <span className="text-xs text-neutral-400">or sign up with</span>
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
        Already have an account? <Link to="/login" className="text-primary-500 font-semibold hover:underline">Sign in</Link>
      </p>
    </AuthLayout>
  );
}
