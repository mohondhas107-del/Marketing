import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';

// Landing
import Navbar from './components/Navbar';
import Hero3D from './components/Hero3D';
import LogoMarquee from './components/sections/LogoMarquee';
import Features from './components/sections/Features';
import HowItWorks from './components/sections/HowItWorks';
import Channels from './components/sections/Channels';
import Pricing from './components/sections/Pricing';
import Testimonials from './components/sections/Testimonials';
import FAQ from './components/sections/FAQ';
import CTA from './components/sections/CTA';
import Footer from './components/Footer';
import { useGlobalScrollReveal } from './hooks/useScrollReveal';

// Auth
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import ResetPassword from './pages/auth/ResetPassword';
import VerifyEmail from './pages/auth/VerifyEmail';
import Onboarding from './pages/auth/Onboarding';

// Public pages
import PublicFeatures from './pages/public/Features';
import WhatsappAI from './pages/public/WhatsappAI';
import MessengerAI from './pages/public/MessengerAI';
import VoiceAnalysis from './pages/public/VoiceAnalysis';
import ImageAnalysis from './pages/public/ImageAnalysis';
import WebsiteChatbot from './pages/public/WebsiteChatbot';
import Integrations from './pages/public/Integrations';
import Solutions from './pages/public/Solutions';
import SolutionsEcommerce from './pages/public/SolutionsEcommerce';
import SolutionsRestaurant from './pages/public/SolutionsRestaurant';
import SolutionsServiceBusiness from './pages/public/SolutionsServiceBusiness';
import SolutionsRealEstate from './pages/public/SolutionsRealEstate';
import SolutionsEducation from './pages/public/SolutionsEducation';
import PricingPage from './pages/public/PricingPage';
import Demo from './pages/public/Demo';
import Help from './pages/public/Help';
import Blog from './pages/public/Blog';
import BlogPost from './pages/public/BlogPost';
import Contact from './pages/public/Contact';
import About from './pages/public/About';
import PrivacyPolicy from './pages/public/PrivacyPolicy';
import Terms from './pages/public/Terms';
import RefundPolicy from './pages/public/RefundPolicy';
import CookiePolicy from './pages/public/CookiePolicy';
import DataProcessingAgreement from './pages/public/DataProcessingAgreement';
import AcceptableUsePolicy from './pages/public/AcceptableUsePolicy';

// Dashboard
import DashboardHome from './pages/dashboard/DashboardHome';
import Inbox from './pages/dashboard/Inbox';
import InboxConversation from './pages/dashboard/InboxConversation';
import Analytics from './pages/dashboard/Analytics';
import Reports from './pages/dashboard/Reports';
import Conversations from './pages/dashboard/Conversations';
import Contacts from './pages/dashboard/Contacts';
import Broadcast from './pages/dashboard/Broadcast';
import Broadcasts from './pages/dashboard/Broadcasts';
import Templates from './pages/dashboard/Templates';
import Orders from './pages/dashboard/Orders';
import Products from './pages/dashboard/Products';
import Inventory from './pages/dashboard/Inventory';
import Discounts from './pages/dashboard/Discounts';
import Billing from './pages/dashboard/Billing';
import AITraining from './pages/dashboard/AITraining';
import Workflows from './pages/dashboard/Workflows';
import ImageAI from './pages/dashboard/ImageAI';
import VoiceAI from './pages/dashboard/VoiceAI';
import WhatsApp from './pages/dashboard/WhatsApp';
import Messenger from './pages/dashboard/Messenger';
import WebsiteChat from './pages/dashboard/WebsiteChat';
import Email from './pages/dashboard/Email';
import HelpCenter from './pages/dashboard/Help';
import Settings from './pages/dashboard/Settings';
import AIAgents from './pages/dashboard/AIAgents';
import DashboardChannels from './pages/dashboard/Channels';
import KnowledgeBase from './pages/dashboard/KnowledgeBase';
import Appointments from './pages/dashboard/Appointments';
import CRM from './pages/dashboard/CRM';
import Automations from './pages/dashboard/Automations';
import QuickReplies from './pages/dashboard/QuickReplies';
import ChatWidget from './pages/dashboard/ChatWidget';
import Team from './pages/dashboard/Team';
import DashboardIntegrations from './pages/dashboard/Integrations';
import ApiWebhooks from './pages/dashboard/ApiWebhooks';
import Usage from './pages/dashboard/Usage';
import Notifications from './pages/dashboard/Notifications';
import Support from './pages/dashboard/Support';
import WorkspaceSettings from './pages/dashboard/WorkspaceSettings';
import AccountSettings from './pages/dashboard/AccountSettings';

// Admin
import AdminHome from './pages/admin/AdminHome';
import AdminAnalytics from './pages/admin/Analytics';
import Health from './pages/admin/Health';
import AuditLogs from './pages/admin/AuditLogs';
import AdminUsers from './pages/admin/Users';
import Tenants from './pages/admin/Tenants';
import Roles from './pages/admin/Roles';
import ApiKeys from './pages/admin/ApiKeys';
import Subscriptions from './pages/admin/Subscriptions';
import Invoices from './pages/admin/Invoices';
import Revenue from './pages/admin/Revenue';
import Coupons from './pages/admin/Coupons';
import AIModels from './pages/admin/AIModels';
import TrainingData from './pages/admin/TrainingData';
import Servers from './pages/admin/Servers';
import AdminIntegrations from './pages/admin/Integrations';
import Webhooks from './pages/admin/Webhooks';
import FeatureFlags from './pages/admin/FeatureFlags';
import Tickets from './pages/admin/Tickets';
import Announcements from './pages/admin/Announcements';
import Incidents from './pages/admin/Incidents';
import AdminMaintenance from './pages/admin/Maintenance';
import Content from './pages/admin/Content';
import AdminSettings from './pages/admin/Settings';
import Backups from './pages/admin/Backups';
import Security from './pages/admin/Security';
import Workspaces from './pages/admin/Workspaces';
import AgencyAccounts from './pages/admin/AgencyAccounts';
import AdminAIAgents from './pages/admin/AdminAIAgents';
import ConnectedChannels from './pages/admin/ConnectedChannels';
import WhatsappAccounts from './pages/admin/WhatsappAccounts';
import MessengerPages from './pages/admin/MessengerPages';
import AdminConversations from './pages/admin/AdminConversations';
import PricingPlans from './pages/admin/PricingPlans';
import Payments from './pages/admin/Payments';
import Trials from './pages/admin/Trials';
import AdminUsage from './pages/admin/Usage';
import AICosts from './pages/admin/AICosts';
import MessagingCosts from './pages/admin/MessagingCosts';
import FailedMessages from './pages/admin/FailedMessages';
import FailedWebhooks from './pages/admin/FailedWebhooks';
import QueueMonitor from './pages/admin/QueueMonitor';
import KnowledgeSources from './pages/admin/KnowledgeSources';
import FileStorage from './pages/admin/FileStorage';
import AbuseReports from './pages/admin/AbuseReports';
import EmailTemplates from './pages/admin/EmailTemplates';
import EmailLogs from './pages/admin/EmailLogs';
import ApiSettings from './pages/admin/ApiSettings';
import OpenAISettings from './pages/admin/OpenAISettings';
import MetaSettings from './pages/admin/MetaSettings';
import PaymentSettings from './pages/admin/PaymentSettings';
import SmtpSettings from './pages/admin/SmtpSettings';
import WebsiteSettings from './pages/admin/WebsiteSettings';
import LogoBranding from './pages/admin/LogoBranding';
import SeoSettings from './pages/admin/SeoSettings';
import LegalPages from './pages/admin/LegalPages';
import AdminAdminUsers from './pages/admin/AdminUsers';
import ActivityLogs from './pages/admin/ActivityLogs';
import MaintenanceMode from './pages/admin/MaintenanceMode';

// Error
import NotFound from './pages/NotFound';
import Forbidden from './pages/Forbidden';
import ServerError from './pages/ServerError';
import MaintenancePage from './pages/Maintenance';

function LandingPage() {
  useGlobalScrollReveal();
  useEffect(() => {
    const timer = setTimeout(() => {
      const elements = document.querySelectorAll('.reveal:not(.is-visible)');
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -50px 0px' }
      );
      elements.forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-base)] noise-overlay relative">
      <Navbar />
      <main>
        <Hero3D />
        <LogoMarquee />
        <Features />
        <HowItWorks />
        <Channels />
        <Pricing />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Landing */}
          <Route path="/" element={<LandingPage />} />

          {/* Auth */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/verify-email" element={<VerifyEmail />} />
          <Route path="/onboarding" element={<Onboarding />} />

          {/* Public */}
          <Route path="/features" element={<PublicFeatures />} />
          <Route path="/whatsapp-ai" element={<WhatsappAI />} />
          <Route path="/messenger-ai" element={<MessengerAI />} />
          <Route path="/voice-analysis" element={<VoiceAnalysis />} />
          <Route path="/image-analysis" element={<ImageAnalysis />} />
          <Route path="/website-chatbot" element={<WebsiteChatbot />} />
          <Route path="/integrations" element={<Integrations />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/solutions/ecommerce" element={<SolutionsEcommerce />} />
          <Route path="/solutions/restaurant" element={<SolutionsRestaurant />} />
          <Route path="/solutions/service-business" element={<SolutionsServiceBusiness />} />
          <Route path="/solutions/real-estate" element={<SolutionsRealEstate />} />
          <Route path="/solutions/education" element={<SolutionsEducation />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/demo" element={<Demo />} />
          <Route path="/help" element={<Help />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/refund-policy" element={<RefundPolicy />} />
          <Route path="/cookie-policy" element={<CookiePolicy />} />
          <Route path="/data-processing-agreement" element={<DataProcessingAgreement />} />
          <Route path="/acceptable-use-policy" element={<AcceptableUsePolicy />} />

          {/* Dashboard */}
          <Route path="/dashboard" element={<DashboardHome />} />
          <Route path="/dashboard/inbox" element={<Inbox />} />
          <Route path="/dashboard/inbox/:conversationId" element={<InboxConversation />} />
          <Route path="/dashboard/analytics" element={<Analytics />} />
          <Route path="/dashboard/reports" element={<Reports />} />
          <Route path="/dashboard/conversations" element={<Conversations />} />
          <Route path="/dashboard/contacts" element={<Contacts />} />
          <Route path="/dashboard/broadcast" element={<Broadcast />} />
          <Route path="/dashboard/broadcasts" element={<Broadcasts />} />
          <Route path="/dashboard/templates" element={<Templates />} />
          <Route path="/dashboard/orders" element={<Orders />} />
          <Route path="/dashboard/products" element={<Products />} />
          <Route path="/dashboard/inventory" element={<Inventory />} />
          <Route path="/dashboard/discounts" element={<Discounts />} />
          <Route path="/dashboard/billing" element={<Billing />} />
          <Route path="/dashboard/ai-training" element={<AITraining />} />
          <Route path="/dashboard/ai-agents" element={<AIAgents />} />
          <Route path="/dashboard/channels" element={<DashboardChannels />} />
          <Route path="/dashboard/knowledge-base" element={<KnowledgeBase />} />
          <Route path="/dashboard/appointments" element={<Appointments />} />
          <Route path="/dashboard/crm" element={<CRM />} />
          <Route path="/dashboard/automations" element={<Automations />} />
          <Route path="/dashboard/quick-replies" element={<QuickReplies />} />
          <Route path="/dashboard/chat-widget" element={<ChatWidget />} />
          <Route path="/dashboard/team" element={<Team />} />
          <Route path="/dashboard/integrations" element={<DashboardIntegrations />} />
          <Route path="/dashboard/api-webhooks" element={<ApiWebhooks />} />
          <Route path="/dashboard/usage" element={<Usage />} />
          <Route path="/dashboard/notifications" element={<Notifications />} />
          <Route path="/dashboard/support" element={<Support />} />
          <Route path="/dashboard/workspace-settings" element={<WorkspaceSettings />} />
          <Route path="/dashboard/account-settings" element={<AccountSettings />} />
          <Route path="/dashboard/workflows" element={<Workflows />} />
          <Route path="/dashboard/image-ai" element={<ImageAI />} />
          <Route path="/dashboard/voice-ai" element={<VoiceAI />} />
          <Route path="/dashboard/whatsapp" element={<WhatsApp />} />
          <Route path="/dashboard/messenger" element={<Messenger />} />
          <Route path="/dashboard/website-chat" element={<WebsiteChat />} />
          <Route path="/dashboard/email" element={<Email />} />
          <Route path="/dashboard/help" element={<HelpCenter />} />
          <Route path="/dashboard/settings" element={<Settings />} />

          {/* Admin */}
          <Route path="/admin" element={<AdminHome />} />
          <Route path="/admin/analytics" element={<AdminAnalytics />} />
          <Route path="/admin/health" element={<Health />} />
          <Route path="/admin/audit-logs" element={<AuditLogs />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/tenants" element={<Tenants />} />
          <Route path="/admin/workspaces" element={<Workspaces />} />
          <Route path="/admin/roles" element={<Roles />} />
          <Route path="/admin/api-keys" element={<ApiKeys />} />
          <Route path="/admin/subscriptions" element={<Subscriptions />} />
          <Route path="/admin/invoices" element={<Invoices />} />
          <Route path="/admin/revenue" element={<Revenue />} />
          <Route path="/admin/coupons" element={<Coupons />} />
          <Route path="/admin/ai-models" element={<AIModels />} />
          <Route path="/admin/training-data" element={<TrainingData />} />
          <Route path="/admin/ai-agents" element={<AdminAIAgents />} />
          <Route path="/admin/servers" element={<Servers />} />
          <Route path="/admin/integrations" element={<AdminIntegrations />} />
          <Route path="/admin/webhooks" element={<Webhooks />} />
          <Route path="/admin/feature-flags" element={<FeatureFlags />} />
          <Route path="/admin/tickets" element={<Tickets />} />
          <Route path="/admin/announcements" element={<Announcements />} />
          <Route path="/admin/incidents" element={<Incidents />} />
          <Route path="/admin/maintenance" element={<AdminMaintenance />} />
          <Route path="/admin/content" element={<Content />} />
          <Route path="/admin/settings" element={<AdminSettings />} />
          <Route path="/admin/backups" element={<Backups />} />
          <Route path="/admin/security" element={<Security />} />
          <Route path="/admin/agency-accounts" element={<AgencyAccounts />} />
          <Route path="/admin/connected-channels" element={<ConnectedChannels />} />
          <Route path="/admin/whatsapp-accounts" element={<WhatsappAccounts />} />
          <Route path="/admin/messenger-pages" element={<MessengerPages />} />
          <Route path="/admin/conversations" element={<AdminConversations />} />
          <Route path="/admin/pricing-plans" element={<PricingPlans />} />
          <Route path="/admin/payments" element={<Payments />} />
          <Route path="/admin/trials" element={<Trials />} />
          <Route path="/admin/usage" element={<AdminUsage />} />
          <Route path="/admin/ai-costs" element={<AICosts />} />
          <Route path="/admin/messaging-costs" element={<MessagingCosts />} />
          <Route path="/admin/failed-messages" element={<FailedMessages />} />
          <Route path="/admin/failed-webhooks" element={<FailedWebhooks />} />
          <Route path="/admin/queue-monitor" element={<QueueMonitor />} />
          <Route path="/admin/knowledge-sources" element={<KnowledgeSources />} />
          <Route path="/admin/file-storage" element={<FileStorage />} />
          <Route path="/admin/abuse-reports" element={<AbuseReports />} />
          <Route path="/admin/email-templates" element={<EmailTemplates />} />
          <Route path="/admin/email-logs" element={<EmailLogs />} />
          <Route path="/admin/api-settings" element={<ApiSettings />} />
          <Route path="/admin/openai-settings" element={<OpenAISettings />} />
          <Route path="/admin/meta-settings" element={<MetaSettings />} />
          <Route path="/admin/payment-settings" element={<PaymentSettings />} />
          <Route path="/admin/smtp-settings" element={<SmtpSettings />} />
          <Route path="/admin/website-settings" element={<WebsiteSettings />} />
          <Route path="/admin/logo-branding" element={<LogoBranding />} />
          <Route path="/admin/seo-settings" element={<SeoSettings />} />
          <Route path="/admin/legal-pages" element={<LegalPages />} />
          <Route path="/admin/admin-users" element={<AdminAdminUsers />} />
          <Route path="/admin/activity-logs" element={<ActivityLogs />} />
          <Route path="/admin/maintenance-mode" element={<MaintenanceMode />} />

          {/* Error */}
          <Route path="/403" element={<Forbidden />} />
          <Route path="/500" element={<ServerError />} />
          <Route path="/maintenance" element={<MaintenancePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
