/*
# OmniReply AI — Billing, Automations, and Chat Widget Tables

Creates:
- subscriptions (workspace billing plans)
- invoices (billing records)
- coupons (discount codes)
- automations (workflow automations)
- chat_widget_configs (website widget settings)
- tasks (internal task management)
- api_keys (workspace API keys)
*/

-- ============ SUBSCRIPTIONS ============
CREATE TABLE IF NOT EXISTS subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  plan text NOT NULL,
  status text DEFAULT 'active',
  billing_cycle text DEFAULT 'monthly',
  seats integer DEFAULT 1,
  amount numeric DEFAULT 0,
  currency text DEFAULT 'USD',
  current_period_start timestamptz,
  current_period_end timestamptz,
  canceled_at timestamptz,
  trial_end timestamptz,
  payment_method_id text,
  provider text,
  provider_subscription_id text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_ws_subscriptions" ON subscriptions;
CREATE POLICY "select_ws_subscriptions" ON subscriptions
  FOR SELECT TO authenticated USING (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "insert_ws_subscriptions" ON subscriptions;
CREATE POLICY "insert_ws_subscriptions" ON subscriptions
  FOR INSERT TO authenticated WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "update_ws_subscriptions" ON subscriptions;
CREATE POLICY "update_ws_subscriptions" ON subscriptions
  FOR UPDATE TO authenticated USING (workspace_member_check(workspace_id)) WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "delete_ws_subscriptions" ON subscriptions;
CREATE POLICY "delete_ws_subscriptions" ON subscriptions
  FOR DELETE TO authenticated USING (workspace_member_check(workspace_id));

-- ============ INVOICES ============
CREATE TABLE IF NOT EXISTS invoices (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  invoice_number text NOT NULL,
  subscription_id uuid REFERENCES subscriptions(id) ON DELETE SET NULL,
  amount numeric NOT NULL DEFAULT 0,
  currency text DEFAULT 'USD',
  status text DEFAULT 'pending',
  due_date timestamptz,
  paid_at timestamptz,
  items jsonb DEFAULT '[]',
  pdf_url text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_ws_invoices" ON invoices;
CREATE POLICY "select_ws_invoices" ON invoices
  FOR SELECT TO authenticated USING (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "insert_ws_invoices" ON invoices;
CREATE POLICY "insert_ws_invoices" ON invoices
  FOR INSERT TO authenticated WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "update_ws_invoices" ON invoices;
CREATE POLICY "update_ws_invoices" ON invoices
  FOR UPDATE TO authenticated USING (workspace_member_check(workspace_id)) WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "delete_ws_invoices" ON invoices;
CREATE POLICY "delete_ws_invoices" ON invoices
  FOR DELETE TO authenticated USING (workspace_member_check(workspace_id));

-- ============ COUPONS ============
CREATE TABLE IF NOT EXISTS coupons (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  code text NOT NULL,
  type text NOT NULL DEFAULT 'percentage',
  value numeric NOT NULL DEFAULT 0,
  max_uses integer,
  used_count integer DEFAULT 0,
  valid_from timestamptz,
  valid_until timestamptz,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE coupons ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_ws_coupons" ON coupons;
CREATE POLICY "select_ws_coupons" ON coupons
  FOR SELECT TO authenticated USING (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "insert_ws_coupons" ON coupons;
CREATE POLICY "insert_ws_coupons" ON coupons
  FOR INSERT TO authenticated WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "update_ws_coupons" ON coupons;
CREATE POLICY "update_ws_coupons" ON coupons
  FOR UPDATE TO authenticated USING (workspace_member_check(workspace_id)) WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "delete_ws_coupons" ON coupons;
CREATE POLICY "delete_ws_coupons" ON coupons
  FOR DELETE TO authenticated USING (workspace_member_check(workspace_id));

-- ============ AUTOMATIONS ============
CREATE TABLE IF NOT EXISTS automations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text,
  trigger_type text NOT NULL,
  trigger_config jsonb DEFAULT '{}',
  actions jsonb DEFAULT '[]',
  status text DEFAULT 'active',
  run_count integer DEFAULT 0,
  last_run_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE automations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_ws_automations" ON automations;
CREATE POLICY "select_ws_automations" ON automations
  FOR SELECT TO authenticated USING (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "insert_ws_automations" ON automations;
CREATE POLICY "insert_ws_automations" ON automations
  FOR INSERT TO authenticated WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "update_ws_automations" ON automations;
CREATE POLICY "update_ws_automations" ON automations
  FOR UPDATE TO authenticated USING (workspace_member_check(workspace_id)) WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "delete_ws_automations" ON automations;
CREATE POLICY "delete_ws_automations" ON automations
  FOR DELETE TO authenticated USING (workspace_member_check(workspace_id));

-- ============ CHAT WIDGET CONFIG ============
CREATE TABLE IF NOT EXISTS chat_widget_configs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  agent_id uuid REFERENCES ai_agents(id) ON DELETE SET NULL,
  title text DEFAULT 'Chat with us',
  subtitle text,
  welcome_message text,
  position text DEFAULT 'bottom-right',
  primary_color text DEFAULT '#3385fc',
  widget_style text DEFAULT 'rounded',
  auto_open boolean DEFAULT false,
  auto_open_delay integer DEFAULT 5,
  show_on_pages text DEFAULT '*',
  hide_on_pages text,
  require_name boolean DEFAULT false,
  require_email boolean DEFAULT false,
  collect_phone boolean DEFAULT false,
  offline_message text,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(workspace_id)
);

ALTER TABLE chat_widget_configs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_ws_widget" ON chat_widget_configs;
CREATE POLICY "select_ws_widget" ON chat_widget_configs
  FOR SELECT TO authenticated USING (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "insert_ws_widget" ON chat_widget_configs;
CREATE POLICY "insert_ws_widget" ON chat_widget_configs
  FOR INSERT TO authenticated WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "update_ws_widget" ON chat_widget_configs;
CREATE POLICY "update_ws_widget" ON chat_widget_configs
  FOR UPDATE TO authenticated USING (workspace_member_check(workspace_id)) WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "delete_ws_widget" ON chat_widget_configs;
CREATE POLICY "delete_ws_widget" ON chat_widget_configs
  FOR DELETE TO authenticated USING (workspace_member_check(workspace_id));

-- ============ TASKS ============
CREATE TABLE IF NOT EXISTS tasks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text,
  status text DEFAULT 'todo',
  priority text DEFAULT 'normal',
  assigned_to uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  due_date timestamptz,
  related_conversation_id uuid REFERENCES conversations(id) ON DELETE SET NULL,
  related_contact_id uuid REFERENCES contacts(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_ws_tasks" ON tasks;
CREATE POLICY "select_ws_tasks" ON tasks
  FOR SELECT TO authenticated USING (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "insert_ws_tasks" ON tasks;
CREATE POLICY "insert_ws_tasks" ON tasks
  FOR INSERT TO authenticated WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "update_ws_tasks" ON tasks;
CREATE POLICY "update_ws_tasks" ON tasks
  FOR UPDATE TO authenticated USING (workspace_member_check(workspace_id)) WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "delete_ws_tasks" ON tasks;
CREATE POLICY "delete_ws_tasks" ON tasks
  FOR DELETE TO authenticated USING (workspace_member_check(workspace_id));

-- ============ API KEYS ============
CREATE TABLE IF NOT EXISTS api_keys (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  name text NOT NULL,
  key_prefix text NOT NULL,
  key_hash text NOT NULL,
  permissions jsonb DEFAULT '[]',
  last_used_at timestamptz,
  expires_at timestamptz,
  is_active boolean DEFAULT true,
  created_by uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE api_keys ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_ws_api_keys" ON api_keys;
CREATE POLICY "select_ws_api_keys" ON api_keys
  FOR SELECT TO authenticated USING (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "insert_ws_api_keys" ON api_keys;
CREATE POLICY "insert_ws_api_keys" ON api_keys
  FOR INSERT TO authenticated WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "update_ws_api_keys" ON api_keys;
CREATE POLICY "update_ws_api_keys" ON api_keys
  FOR UPDATE TO authenticated USING (workspace_member_check(workspace_id)) WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "delete_ws_api_keys" ON api_keys;
CREATE POLICY "delete_ws_api_keys" ON api_keys
  FOR DELETE TO authenticated USING (workspace_member_check(workspace_id));

-- ============ INDEXES ============
CREATE INDEX IF NOT EXISTS idx_workspaces_owner ON workspaces(owner_id);
CREATE INDEX IF NOT EXISTS idx_workspace_members_user ON workspace_members(user_id);
CREATE INDEX IF NOT EXISTS idx_conversations_workspace ON conversations(workspace_id);
CREATE INDEX IF NOT EXISTS idx_conversations_status ON conversations(status);
CREATE INDEX IF NOT EXISTS idx_messages_conversation ON messages(conversation_id);
CREATE INDEX IF NOT EXISTS idx_products_workspace ON products(workspace_id);
CREATE INDEX IF NOT EXISTS idx_orders_workspace ON orders(workspace_id);
CREATE INDEX IF NOT EXISTS idx_contacts_workspace ON contacts(workspace_id);