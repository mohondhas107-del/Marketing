/*
# OmniReply AI — Conversations, Contacts, Orders, and Engagement Tables

Creates:
- contacts (CRM)
- crm_leads (sales pipeline)
- conversations (unified inbox)
- messages (individual messages within conversations)
- orders
- appointments
- tasks
- notifications
- support_tickets
- templates, broadcasts, quick_replies, automations
- channel_connections
- chat_widget_configs
- usage_records, subscriptions, invoices, coupons
*/

-- ============ CONTACTS ============
CREATE TABLE IF NOT EXISTS contacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  name text,
  email text,
  phone text,
  external_id text,
  channel text,
  tags text[] DEFAULT '{}',
  notes text,
  source text DEFAULT 'chat',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_ws_contacts" ON contacts;
CREATE POLICY "select_ws_contacts" ON contacts
  FOR SELECT TO authenticated USING (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "insert_ws_contacts" ON contacts;
CREATE POLICY "insert_ws_contacts" ON contacts
  FOR INSERT TO authenticated WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "update_ws_contacts" ON contacts;
CREATE POLICY "update_ws_contacts" ON contacts
  FOR UPDATE TO authenticated USING (workspace_member_check(workspace_id)) WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "delete_ws_contacts" ON contacts;
CREATE POLICY "delete_ws_contacts" ON contacts
  FOR DELETE TO authenticated USING (workspace_member_check(workspace_id));

-- ============ CRM LEADS ============
CREATE TABLE IF NOT EXISTS crm_leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  contact_id uuid REFERENCES contacts(id) ON DELETE SET NULL,
  title text,
  value numeric DEFAULT 0,
  currency text DEFAULT 'USD',
  stage text DEFAULT 'new',
  source text,
  assigned_to uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  notes text,
  expected_close_date date,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE crm_leads ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_ws_leads" ON crm_leads;
CREATE POLICY "select_ws_leads" ON crm_leads
  FOR SELECT TO authenticated USING (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "insert_ws_leads" ON crm_leads;
CREATE POLICY "insert_ws_leads" ON crm_leads
  FOR INSERT TO authenticated WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "update_ws_leads" ON crm_leads;
CREATE POLICY "update_ws_leads" ON crm_leads
  FOR UPDATE TO authenticated USING (workspace_member_check(workspace_id)) WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "delete_ws_leads" ON crm_leads;
CREATE POLICY "delete_ws_leads" ON crm_leads
  FOR DELETE TO authenticated USING (workspace_member_check(workspace_id));

-- ============ CONVERSATIONS ============
CREATE TABLE IF NOT EXISTS conversations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  contact_id uuid REFERENCES contacts(id) ON DELETE SET NULL,
  channel text NOT NULL,
  channel_conversation_id text,
  status text DEFAULT 'open',
  priority text DEFAULT 'normal',
  assigned_to uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  ai_agent_id uuid REFERENCES ai_agents(id) ON DELETE SET NULL,
  subject text,
  last_message_at timestamptz DEFAULT now(),
  last_message_text text,
  unread_count integer DEFAULT 0,
  is_ai_handled boolean DEFAULT true,
  sentiment text,
  tags text[] DEFAULT '{}',
  metadata jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_ws_conversations" ON conversations;
CREATE POLICY "select_ws_conversations" ON conversations
  FOR SELECT TO authenticated USING (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "insert_ws_conversations" ON conversations;
CREATE POLICY "insert_ws_conversations" ON conversations
  FOR INSERT TO authenticated WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "update_ws_conversations" ON conversations;
CREATE POLICY "update_ws_conversations" ON conversations
  FOR UPDATE TO authenticated USING (workspace_member_check(workspace_id)) WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "delete_ws_conversations" ON conversations;
CREATE POLICY "delete_ws_conversations" ON conversations
  FOR DELETE TO authenticated USING (workspace_member_check(workspace_id));

-- ============ MESSAGES ============
CREATE TABLE IF NOT EXISTS messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  conversation_id uuid NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
  sender_type text NOT NULL,
  sender_id text,
  content text,
  content_type text DEFAULT 'text',
  attachments jsonb DEFAULT '[]',
  status text DEFAULT 'sent',
  ai_agent_id uuid REFERENCES ai_agents(id) ON DELETE SET NULL,
  confidence_score numeric,
  is_edited boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_ws_messages" ON messages;
CREATE POLICY "select_ws_messages" ON messages
  FOR SELECT TO authenticated USING (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "insert_ws_messages" ON messages;
CREATE POLICY "insert_ws_messages" ON messages
  FOR INSERT TO authenticated WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "update_ws_messages" ON messages;
CREATE POLICY "update_ws_messages" ON messages
  FOR UPDATE TO authenticated USING (workspace_member_check(workspace_id)) WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "delete_ws_messages" ON messages;
CREATE POLICY "delete_ws_messages" ON messages
  FOR DELETE TO authenticated USING (workspace_member_check(workspace_id));

-- ============ ORDERS ============
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  contact_id uuid REFERENCES contacts(id) ON DELETE SET NULL,
  conversation_id uuid REFERENCES conversations(id) ON DELETE SET NULL,
  order_number text,
  status text DEFAULT 'pending',
  items jsonb DEFAULT '[]',
  subtotal numeric DEFAULT 0,
  discount numeric DEFAULT 0,
  tax numeric DEFAULT 0,
  shipping numeric DEFAULT 0,
  total numeric DEFAULT 0,
  currency text DEFAULT 'USD',
  payment_status text DEFAULT 'unpaid',
  payment_method text,
  shipping_address text,
  notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_ws_orders" ON orders;
CREATE POLICY "select_ws_orders" ON orders
  FOR SELECT TO authenticated USING (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "insert_ws_orders" ON orders;
CREATE POLICY "insert_ws_orders" ON orders
  FOR INSERT TO authenticated WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "update_ws_orders" ON orders;
CREATE POLICY "update_ws_orders" ON orders
  FOR UPDATE TO authenticated USING (workspace_member_check(workspace_id)) WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "delete_ws_orders" ON orders;
CREATE POLICY "delete_ws_orders" ON orders
  FOR DELETE TO authenticated USING (workspace_member_check(workspace_id));

-- ============ APPOINTMENTS ============
CREATE TABLE IF NOT EXISTS appointments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  contact_id uuid REFERENCES contacts(id) ON DELETE SET NULL,
  conversation_id uuid REFERENCES conversations(id) ON DELETE SET NULL,
  title text NOT NULL,
  description text,
  start_time timestamptz NOT NULL,
  end_time timestamptz,
  duration_minutes integer DEFAULT 30,
  status text DEFAULT 'scheduled',
  assigned_to uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  location text,
  notes text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_ws_appointments" ON appointments;
CREATE POLICY "select_ws_appointments" ON appointments
  FOR SELECT TO authenticated USING (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "insert_ws_appointments" ON appointments;
CREATE POLICY "insert_ws_appointments" ON appointments
  FOR INSERT TO authenticated WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "update_ws_appointments" ON appointments;
CREATE POLICY "update_ws_appointments" ON appointments
  FOR UPDATE TO authenticated USING (workspace_member_check(workspace_id)) WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "delete_ws_appointments" ON appointments;
CREATE POLICY "delete_ws_appointments" ON appointments
  FOR DELETE TO authenticated USING (workspace_member_check(workspace_id));

-- ============ TEMPLATES ============
CREATE TABLE IF NOT EXISTS templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  name text NOT NULL,
  content text NOT NULL,
  category text,
  channel text,
  language text DEFAULT 'en',
  variables text[] DEFAULT '{}',
  status text DEFAULT 'approved',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE templates ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_ws_templates" ON templates;
CREATE POLICY "select_ws_templates" ON templates
  FOR SELECT TO authenticated USING (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "insert_ws_templates" ON templates;
CREATE POLICY "insert_ws_templates" ON templates
  FOR INSERT TO authenticated WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "update_ws_templates" ON templates;
CREATE POLICY "update_ws_templates" ON templates
  FOR UPDATE TO authenticated USING (workspace_member_check(workspace_id)) WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "delete_ws_templates" ON templates;
CREATE POLICY "delete_ws_templates" ON templates
  FOR DELETE TO authenticated USING (workspace_member_check(workspace_id));

-- ============ BROADCASTS ============
CREATE TABLE IF NOT EXISTS broadcasts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  name text NOT NULL,
  message text NOT NULL,
  channel text,
  audience_filter jsonb DEFAULT '{}',
  status text DEFAULT 'draft',
  scheduled_at timestamptz,
  sent_count integer DEFAULT 0,
  delivered_count integer DEFAULT 0,
  read_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE broadcasts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_ws_broadcasts" ON broadcasts;
CREATE POLICY "select_ws_broadcasts" ON broadcasts
  FOR SELECT TO authenticated USING (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "insert_ws_broadcasts" ON broadcasts;
CREATE POLICY "insert_ws_broadcasts" ON broadcasts
  FOR INSERT TO authenticated WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "update_ws_broadcasts" ON broadcasts;
CREATE POLICY "update_ws_broadcasts" ON broadcasts
  FOR UPDATE TO authenticated USING (workspace_member_check(workspace_id)) WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "delete_ws_broadcasts" ON broadcasts;
CREATE POLICY "delete_ws_broadcasts" ON broadcasts
  FOR DELETE TO authenticated USING (workspace_member_check(workspace_id));

-- ============ QUICK REPLIES ============
CREATE TABLE IF NOT EXISTS quick_replies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  shortcut text NOT NULL,
  message text NOT NULL,
  category text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE quick_replies ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_ws_quick_replies" ON quick_replies;
CREATE POLICY "select_ws_quick_replies" ON quick_replies
  FOR SELECT TO authenticated USING (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "insert_ws_quick_replies" ON quick_replies;
CREATE POLICY "insert_ws_quick_replies" ON quick_replies
  FOR INSERT TO authenticated WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "update_ws_quick_replies" ON quick_replies;
CREATE POLICY "update_ws_quick_replies" ON quick_replies
  FOR UPDATE TO authenticated USING (workspace_member_check(workspace_id)) WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "delete_ws_quick_replies" ON quick_replies;
CREATE POLICY "delete_ws_quick_replies" ON quick_replies
  FOR DELETE TO authenticated USING (workspace_member_check(workspace_id));

-- ============ NOTIFICATIONS ============
CREATE TABLE IF NOT EXISTS notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  type text NOT NULL,
  title text NOT NULL,
  body text,
  data jsonb DEFAULT '{}',
  is_read boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_notifications" ON notifications;
CREATE POLICY "select_own_notifications" ON notifications
  FOR SELECT TO authenticated USING (user_id = auth.uid());
DROP POLICY IF EXISTS "insert_own_notifications" ON notifications;
CREATE POLICY "insert_own_notifications" ON notifications
  FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());
DROP POLICY IF EXISTS "update_own_notifications" ON notifications;
CREATE POLICY "update_own_notifications" ON notifications
  FOR UPDATE TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
DROP POLICY IF EXISTS "delete_own_notifications" ON notifications;
CREATE POLICY "delete_own_notifications" ON notifications
  FOR DELETE TO authenticated USING (user_id = auth.uid());

-- ============ SUPPORT TICKETS ============
CREATE TABLE IF NOT EXISTS support_tickets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  subject text NOT NULL,
  description text,
  category text,
  priority text DEFAULT 'normal',
  status text DEFAULT 'open',
  created_by uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  assigned_to uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE support_tickets ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_ws_tickets" ON support_tickets;
CREATE POLICY "select_ws_tickets" ON support_tickets
  FOR SELECT TO authenticated USING (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "insert_ws_tickets" ON support_tickets;
CREATE POLICY "insert_ws_tickets" ON support_tickets
  FOR INSERT TO authenticated WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "update_ws_tickets" ON support_tickets;
CREATE POLICY "update_ws_tickets" ON support_tickets
  FOR UPDATE TO authenticated USING (workspace_member_check(workspace_id)) WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "delete_ws_tickets" ON support_tickets;
CREATE POLICY "delete_ws_tickets" ON support_tickets
  FOR DELETE TO authenticated USING (workspace_member_check(workspace_id));

-- ============ CHANNEL CONNECTIONS ============
CREATE TABLE IF NOT EXISTS channel_connections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  channel text NOT NULL,
  name text,
  status text DEFAULT 'disconnected',
  credentials jsonb DEFAULT '{}',
  settings jsonb DEFAULT '{}',
  phone_number text,
  verified boolean DEFAULT false,
  last_connected_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE channel_connections ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_ws_channels" ON channel_connections;
CREATE POLICY "select_ws_channels" ON channel_connections
  FOR SELECT TO authenticated USING (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "insert_ws_channels" ON channel_connections;
CREATE POLICY "insert_ws_channels" ON channel_connections
  FOR INSERT TO authenticated WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "update_ws_channels" ON channel_connections;
CREATE POLICY "update_ws_channels" ON channel_connections
  FOR UPDATE TO authenticated USING (workspace_member_check(workspace_id)) WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "delete_ws_channels" ON channel_connections;
CREATE POLICY "delete_ws_channels" ON channel_connections
  FOR DELETE TO authenticated USING (workspace_member_check(workspace_id));

-- ============ USAGE RECORDS ============
CREATE TABLE IF NOT EXISTS usage_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  period text NOT NULL,
  conversations_count integer DEFAULT 0,
  ai_messages_count integer DEFAULT 0,
  ai_training_count integer DEFAULT 0,
  ai_training_minutes numeric DEFAULT 0,
  ai_recognition_count integer DEFAULT 0,
  ai_transcription_minutes numeric DEFAULT 0,
  ai_speech_minutes numeric DEFAULT 0,
  storage_mb numeric DEFAULT 0,
  whatsapp_messages integer DEFAULT 0,
  messenger_messages integer DEFAULT 0,
  sms_messages integer DEFAULT 0,
  email_messages integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE usage_records ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_ws_usage" ON usage_records;
CREATE POLICY "select_ws_usage" ON usage_records
  FOR SELECT TO authenticated USING (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "insert_ws_usage" ON usage_records;
CREATE POLICY "insert_ws_usage" ON usage_records
  FOR INSERT TO authenticated WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "update_ws_usage" ON usage_records;
CREATE POLICY "update_ws_usage" ON usage_records
  FOR UPDATE TO authenticated USING (workspace_member_check(workspace_id)) WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "delete_ws_usage" ON usage_records;
CREATE POLICY "delete_ws_usage" ON usage_records
  FOR DELETE TO authenticated USING (workspace_member_check(workspace_id));