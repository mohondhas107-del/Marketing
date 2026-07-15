import { useState } from 'react';
import { Building2, Save, Upload, Clock, Globe, DollarSign, Image, MapPin, Phone, Mail, Calendar } from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Select, Textarea } from '../../components/ui/Form';
import Toggle from '../../components/ui/Toggle';

export default function WorkspaceSettings() {
  const [workingDays, setWorkingDays] = useState({
    mon: true, tue: true, wed: true, thu: true, fri: true, sat: false, sun: false,
  });

  const days = [
    { key: 'mon', label: 'Monday' },
    { key: 'tue', label: 'Tuesday' },
    { key: 'wed', label: 'Wednesday' },
    { key: 'thu', label: 'Thursday' },
    { key: 'fri', label: 'Friday' },
    { key: 'sat', label: 'Saturday' },
    { key: 'sun', label: 'Sunday' },
  ];

  return (
    <DashboardPage
      title="Workspace Settings"
      subtitle="Configure your workspace and business details"
      icon={<Building2 className="w-5 h-5" />}
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Business info */}
        <GlassCard hover={false} className="lg:col-span-2 p-6">
          <div className="flex items-center gap-2 mb-5">
            <Building2 className="w-5 h-5 text-primary-500" />
            <h3 className="font-semibold text-lg">Business Information</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Input label="Workspace Name" defaultValue="OmniReply Store" icon={<Building2 className="w-4 h-4" />} />
            <Input label="Website" defaultValue="https://omnireply.ai" icon={<Globe className="w-4 h-4" />} />
            <Input label="Business Email" defaultValue="support@omnireply.ai" icon={<Mail className="w-4 h-4" />} />
            <Input label="Phone Number" defaultValue="+1 (415) 555-0142" icon={<Phone className="w-4 h-4" />} />
            <Select label="Industry" options={[
              { value: 'ecommerce', label: 'E-Commerce' },
              { value: 'saas', label: 'SaaS / Software' },
              { value: 'retail', label: 'Retail' },
              { value: 'services', label: 'Services' },
              { value: 'healthcare', label: 'Healthcare' },
              { value: 'finance', label: 'Finance' },
              { value: 'education', label: 'Education' },
              { value: 'other', label: 'Other' },
            ]} />
            <Select label="Company Size" options={[
              { value: '1-10', label: '1-10 employees' },
              { value: '11-50', label: '11-50 employees' },
              { value: '51-200', label: '51-200 employees' },
              { value: '201-500', label: '201-500 employees' },
              { value: '500+', label: '500+ employees' },
            ]} />
            <Input label="Address Line 1" defaultValue="123 Market Street" icon={<MapPin className="w-4 h-4" />} />
            <Input label="Address Line 2" defaultValue="Suite 400" />
            <Input label="City" defaultValue="San Francisco" />
            <Input label="State / Province" defaultValue="California" />
            <Input label="Postal Code" defaultValue="94103" />
            <Select label="Country" options={[
              { value: 'us', label: 'United States' },
              { value: 'uk', label: 'United Kingdom' },
              { value: 'ca', label: 'Canada' },
              { value: 'au', label: 'Australia' },
              { value: 'de', label: 'Germany' },
              { value: 'fr', label: 'France' },
              { value: 'jp', label: 'Japan' },
              { value: 'in', label: 'India' },
            ]} />
            <Textarea label="Business Description" placeholder="Tell us about your business..." rows={3} defaultValue="OmniReply Store is a premium electronics retailer specializing in audio equipment and smart home devices." className="sm:col-span-2" />
          </div>
        </GlassCard>

        {/* Branding */}
        <div className="space-y-6">
          <GlassCard hover={false} className="p-6">
            <div className="flex items-center gap-2 mb-5">
              <Image className="w-5 h-5 text-primary-500" />
              <h3 className="font-semibold text-lg">Branding</h3>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">Logo</label>
                <div className="border-2 border-dashed border-neutral-200/60 dark:border-neutral-800/60 rounded-2xl p-6 text-center hover:border-primary-500/50 hover:bg-primary-500/5 transition-all cursor-pointer">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center mx-auto mb-3 shadow-glow">
                    <Building2 className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-sm font-semibold">Click to upload</p>
                  <p className="text-xs text-neutral-400 mt-1">PNG, JPG or SVG up to 2MB</p>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">Brand Color</label>
                <div className="flex items-center gap-3">
                  <input type="color" defaultValue="#6366f1" className="w-12 h-12 rounded-xl border-2 border-neutral-200/40 dark:border-neutral-800/40 cursor-pointer" />
                  <Input defaultValue="#6366f1" className="flex-1" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">Favicon</label>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-500">
                    <Image className="w-5 h-5" />
                  </div>
                  <Button variant="secondary" size="sm"><Upload className="w-3.5 h-3.5" /> Upload</Button>
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Localization */}
          <GlassCard hover={false} className="p-6">
            <div className="flex items-center gap-2 mb-5">
              <Globe className="w-5 h-5 text-primary-500" />
              <h3 className="font-semibold text-lg">Localization</h3>
            </div>
            <div className="space-y-4">
              <Select label="Timezone" options={[
                { value: 'pst', label: '(PST) Pacific Time' },
                { value: 'est', label: '(EST) Eastern Time' },
                { value: 'cst', label: '(CST) Central Time' },
                { value: 'gmt', label: '(GMT) Greenwich Mean Time' },
                { value: 'cet', label: '(CET) Central European' },
                { value: 'ist', label: '(IST) India Standard' },
                { value: 'jst', label: '(JST) Japan Standard' },
                { value: 'aedt', label: '(AEDT) Australian Eastern' },
              ]} />
              <Select label="Currency" options={[
                { value: 'usd', label: 'USD — US Dollar ($)' },
                { value: 'eur', label: 'EUR — Euro (€)' },
                { value: 'gbp', label: 'GBP — British Pound (£)' },
                { value: 'jpy', label: 'JPY — Japanese Yen (¥)' },
                { value: 'cad', label: 'CAD — Canadian Dollar (C$)' },
                { value: 'aud', label: 'AUD — Australian Dollar (A$)' },
                { value: 'inr', label: 'INR — Indian Rupee (₹)' },
              ]} />
              <Select label="Date Format" options={[
                { value: 'mdy', label: 'MM/DD/YYYY (US)' },
                { value: 'dmy', label: 'DD/MM/YYYY (EU)' },
                { value: 'ymd', label: 'YYYY-MM-DD (ISO)' },
              ]} />
              <Select label="Default Language" options={[
                { value: 'en', label: 'English' },
                { value: 'es', label: 'Spanish' },
                { value: 'fr', label: 'French' },
                { value: 'de', label: 'German' },
                { value: 'ja', label: 'Japanese' },
                { value: 'pt', label: 'Portuguese' },
              ]} />
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Working hours */}
      <GlassCard hover={false} className="p-6 mt-6">
        <div className="flex items-center gap-2 mb-5">
          <Clock className="w-5 h-5 text-primary-500" />
          <h3 className="font-semibold text-lg">Working Hours</h3>
          <Badge tone="primary"><Calendar className="w-3 h-3" /> Business Hours</Badge>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Select label="Opening Time" options={[
            { value: '08:00', label: '08:00 AM' },
            { value: '09:00', label: '09:00 AM' },
            { value: '10:00', label: '10:00 AM' },
          ]} />
          <Select label="Closing Time" options={[
            { value: '17:00', label: '05:00 PM' },
            { value: '18:00', label: '06:00 PM' },
            { value: '19:00', label: '07:00 PM' },
            { value: '20:00', label: '08:00 PM' },
          ]} />
          <Select label="Outside Hours Behavior" options={[
            { value: 'bot', label: 'AI handles all messages' },
            { value: 'queue', label: 'Queue for next day' },
            { value: 'away', label: 'Send away message' },
          ]} />
          <Select label="Away Message" options={[
            { value: 'custom', label: 'Custom message' },
            { value: 'default', label: 'Default template' },
          ]} />
        </div>
        <div className="space-y-2">
          {days.map((day) => (
            <div key={day.key} className="flex items-center justify-between p-3 rounded-xl bg-neutral-500/5 border border-neutral-200/30 dark:border-neutral-800/30">
              <span className="text-sm font-medium w-32">{day.label}</span>
              <Toggle
                checked={workingDays[day.key as keyof typeof workingDays]}
                onChange={(v) => setWorkingDays({ ...workingDays, [day.key]: v })}
                size="sm"
              />
              <div className="flex items-center gap-2 text-sm text-neutral-500">
                {workingDays[day.key as keyof typeof workingDays] ? (
                  <>
                    <Clock className="w-3.5 h-3.5" /> 9:00 AM – 6:00 PM
                    <DollarSign className="w-3.5 h-3.5 ml-2" />
                  </>
                ) : (
                  <Badge tone="neutral">Closed</Badge>
                )}
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      <div className="flex justify-end mt-6">
        <Button size="lg"><Save className="w-4 h-4" /> Save All Changes</Button>
      </div>
    </DashboardPage>
  );
}
