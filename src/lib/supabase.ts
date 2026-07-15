import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

export type Workspace = {
  id: string;
  name: string;
  owner_id: string;
  plan: string;
  status: string;
  business_name?: string;
  business_category?: string;
  website_url?: string;
  description?: string;
  country?: string;
  timezone?: string;
  currency?: string;
  language?: string;
  support_email?: string;
  support_phone?: string;
  logo_url?: string;
  trial_ends_at?: string;
  created_at?: string;
};

export type Conversation = {
  id: string;
  workspace_id: string;
  contact_id?: string;
  channel: string;
  status: string;
  priority: string;
  assigned_to?: string;
  ai_agent_id?: string;
  subject?: string;
  last_message_at?: string;
  last_message_text?: string;
  unread_count?: number;
  is_ai_handled?: boolean;
  tags?: string[];
  created_at?: string;
};

export type Message = {
  id: string;
  workspace_id: string;
  conversation_id: string;
  sender_type: string;
  sender_id?: string;
  content: string;
  content_type?: string;
  attachments?: any[];
  status?: string;
  ai_agent_id?: string;
  confidence_score?: number;
  created_at?: string;
};

export type Contact = {
  id: string;
  workspace_id: string;
  name?: string;
  email?: string;
  phone?: string;
  external_id?: string;
  channel?: string;
  tags?: string[];
  notes?: string;
  source?: string;
  created_at?: string;
};

export type Product = {
  id: string;
  workspace_id: string;
  name: string;
  sku?: string;
  category_id?: string;
  description?: string;
  regular_price?: number;
  discount_price?: number;
  currency?: string;
  product_url?: string;
  brand?: string;
  tags?: string[];
  status?: string;
  is_active?: boolean;
  created_at?: string;
};

export type Order = {
  id: string;
  workspace_id: string;
  contact_id?: string;
  order_number?: string;
  status: string;
  items?: any[];
  subtotal?: number;
  discount?: number;
  tax?: number;
  shipping?: number;
  total?: number;
  currency?: string;
  payment_status?: string;
  created_at?: string;
};

export type AIAgent = {
  id: string;
  workspace_id: string;
  name: string;
  description?: string;
  avatar_url?: string;
  department?: string;
  role?: string;
  tone?: string;
  is_default?: boolean;
  is_active?: boolean;
  created_at?: string;
};
