/*
# OmniReply AI — Core Database Schema

Creates the complete backend schema for OmniReply AI platform:
- Workspaces, workspace_members
- AI agents, knowledge base, FAQs
- Products, categories, inventory
- Orders, contacts, CRM leads
- Conversations, messages
- Templates, broadcasts, quick replies, automations
- Appointments, tasks, notifications
- Support tickets, channel connections
- Usage, subscriptions, invoices, coupons

Security: RLS enabled on all tables with workspace membership checks.
*/

-- ============ WORKSPACES ============
CREATE TABLE IF NOT EXISTS workspaces (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  owner_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  plan text NOT NULL DEFAULT 'trial',
  status text NOT NULL DEFAULT 'active',
  business_name text,
  business_category text,
  website_url text,
  description text,
  country text,
  timezone text DEFAULT 'UTC',
  currency text DEFAULT 'USD',
  language text DEFAULT 'en',
  support_email text,
  support_phone text,
  address text,
  working_hours jsonb DEFAULT '{}',
  logo_url text,
  trial_ends_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE workspaces ENABLE ROW LEVEL SECURITY;

-- ============ WORKSPACE MEMBERS ============
CREATE TABLE IF NOT EXISTS workspace_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  role text NOT NULL DEFAULT 'viewer',
  department text,
  status text NOT NULL DEFAULT 'active',
  invited_at timestamptz DEFAULT now(),
  joined_at timestamptz,
  created_at timestamptz DEFAULT now(),
  UNIQUE(workspace_id, user_id)
);

ALTER TABLE workspace_members ENABLE ROW LEVEL SECURITY;

-- ============ HELPER FUNCTION ============
CREATE OR REPLACE FUNCTION workspace_member_check(ws_id uuid)
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1 FROM workspaces w
    WHERE w.id = ws_id AND w.owner_id = auth.uid()
  ) OR EXISTS (
    SELECT 1 FROM workspace_members wm
    WHERE wm.workspace_id = ws_id AND wm.user_id = auth.uid() AND wm.status = 'active'
  );
$$;

-- Workspaces policies
DROP POLICY IF EXISTS "select_own_workspaces" ON workspaces;
CREATE POLICY "select_own_workspaces" ON workspaces
  FOR SELECT TO authenticated
  USING (owner_id = auth.uid() OR EXISTS (
    SELECT 1 FROM workspace_members WHERE workspace_members.workspace_id = workspaces.id AND workspace_members.user_id = auth.uid()
  ));

DROP POLICY IF EXISTS "insert_own_workspaces" ON workspaces;
CREATE POLICY "insert_own_workspaces" ON workspaces
  FOR INSERT TO authenticated
  WITH CHECK (owner_id = auth.uid());

DROP POLICY IF EXISTS "update_own_workspaces" ON workspaces;
CREATE POLICY "update_own_workspaces" ON workspaces
  FOR UPDATE TO authenticated
  USING (owner_id = auth.uid()) WITH CHECK (owner_id = auth.uid());

DROP POLICY IF EXISTS "delete_own_workspaces" ON workspaces;
CREATE POLICY "delete_own_workspaces" ON workspaces
  FOR DELETE TO authenticated
  USING (owner_id = auth.uid());

-- Workspace members policies
DROP POLICY IF EXISTS "select_own_membership" ON workspace_members;
CREATE POLICY "select_own_membership" ON workspace_members
  FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR EXISTS (
    SELECT 1 FROM workspaces WHERE workspaces.id = workspace_members.workspace_id AND workspaces.owner_id = auth.uid()
  ));

DROP POLICY IF EXISTS "insert_membership" ON workspace_members;
CREATE POLICY "insert_membership" ON workspace_members
  FOR INSERT TO authenticated
  WITH CHECK (EXISTS (
    SELECT 1 FROM workspaces WHERE workspaces.id = workspace_members.workspace_id AND workspaces.owner_id = auth.uid()
  ));

DROP POLICY IF EXISTS "update_membership" ON workspace_members;
CREATE POLICY "update_membership" ON workspace_members
  FOR UPDATE TO authenticated
  USING (EXISTS (
    SELECT 1 FROM workspaces WHERE workspaces.id = workspace_members.workspace_id AND workspaces.owner_id = auth.uid()
  ));

DROP POLICY IF EXISTS "delete_membership" ON workspace_members;
CREATE POLICY "delete_membership" ON workspace_members
  FOR DELETE TO authenticated
  USING (EXISTS (
    SELECT 1 FROM workspaces WHERE workspaces.id = workspace_members.workspace_id AND workspaces.owner_id = auth.uid()
  ));

-- ============ AI AGENTS ============
CREATE TABLE IF NOT EXISTS ai_agents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text,
  avatar_url text,
  department text,
  role text,
  tone text DEFAULT 'professional',
  reply_length text DEFAULT 'medium',
  default_language text DEFAULT 'en',
  auto_language_detection boolean DEFAULT true,
  supported_languages text[] DEFAULT ARRAY['en'],
  emoji_enabled boolean DEFAULT false,
  welcome_message text,
  goodbye_message text,
  unknown_answer_message text,
  human_transfer_message text,
  outside_hours_message text,
  confidence_threshold numeric DEFAULT 0.7,
  creativity_level numeric DEFAULT 0.3,
  sales_aggressiveness numeric DEFAULT 0.5,
  follow_up_enabled boolean DEFAULT true,
  include_product_links boolean DEFAULT true,
  include_prices boolean DEFAULT true,
  include_stock_info boolean DEFAULT true,
  allow_order_lookup boolean DEFAULT true,
  allow_appointment_booking boolean DEFAULT true,
  restricted_topics text[] DEFAULT '{}',
  forbidden_words text[] DEFAULT '{}',
  custom_instructions text,
  is_default boolean DEFAULT false,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE ai_agents ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_ws_agents" ON ai_agents;
CREATE POLICY "select_ws_agents" ON ai_agents
  FOR SELECT TO authenticated
  USING (workspace_member_check(workspace_id));

DROP POLICY IF EXISTS "insert_ws_agents" ON ai_agents;
CREATE POLICY "insert_ws_agents" ON ai_agents
  FOR INSERT TO authenticated
  WITH CHECK (workspace_member_check(workspace_id));

DROP POLICY IF EXISTS "update_ws_agents" ON ai_agents;
CREATE POLICY "update_ws_agents" ON ai_agents
  FOR UPDATE TO authenticated
  USING (workspace_member_check(workspace_id)) WITH CHECK (workspace_member_check(workspace_id));

DROP POLICY IF EXISTS "delete_ws_agents" ON ai_agents;
CREATE POLICY "delete_ws_agents" ON ai_agents
  FOR DELETE TO authenticated
  USING (workspace_member_check(workspace_id));

-- ============ KNOWLEDGE SOURCES ============
CREATE TABLE IF NOT EXISTS knowledge_sources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  type text NOT NULL,
  title text NOT NULL,
  content text,
  file_name text,
  file_size bigint,
  url text,
  status text DEFAULT 'pending',
  priority integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE knowledge_sources ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_ws_knowledge" ON knowledge_sources;
CREATE POLICY "select_ws_knowledge" ON knowledge_sources
  FOR SELECT TO authenticated USING (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "insert_ws_knowledge" ON knowledge_sources;
CREATE POLICY "insert_ws_knowledge" ON knowledge_sources
  FOR INSERT TO authenticated WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "update_ws_knowledge" ON knowledge_sources;
CREATE POLICY "update_ws_knowledge" ON knowledge_sources
  FOR UPDATE TO authenticated USING (workspace_member_check(workspace_id)) WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "delete_ws_knowledge" ON knowledge_sources;
CREATE POLICY "delete_ws_knowledge" ON knowledge_sources
  FOR DELETE TO authenticated USING (workspace_member_check(workspace_id));

-- ============ MANUAL FAQs ============
CREATE TABLE IF NOT EXISTS manual_faqs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  question text NOT NULL,
  answer text NOT NULL,
  category text,
  language text DEFAULT 'en',
  priority integer DEFAULT 0,
  is_active boolean DEFAULT true,
  source text DEFAULT 'manual',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE manual_faqs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_ws_faqs" ON manual_faqs;
CREATE POLICY "select_ws_faqs" ON manual_faqs
  FOR SELECT TO authenticated USING (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "insert_ws_faqs" ON manual_faqs;
CREATE POLICY "insert_ws_faqs" ON manual_faqs
  FOR INSERT TO authenticated WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "update_ws_faqs" ON manual_faqs;
CREATE POLICY "update_ws_faqs" ON manual_faqs
  FOR UPDATE TO authenticated USING (workspace_member_check(workspace_id)) WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "delete_ws_faqs" ON manual_faqs;
CREATE POLICY "delete_ws_faqs" ON manual_faqs
  FOR DELETE TO authenticated USING (workspace_member_check(workspace_id));

-- ============ PRODUCT CATEGORIES ============
CREATE TABLE IF NOT EXISTS product_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  name text NOT NULL,
  parent_id uuid REFERENCES product_categories(id) ON DELETE SET NULL,
  image_url text,
  sort_order integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE product_categories ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_ws_categories" ON product_categories;
CREATE POLICY "select_ws_categories" ON product_categories
  FOR SELECT TO authenticated USING (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "insert_ws_categories" ON product_categories;
CREATE POLICY "insert_ws_categories" ON product_categories
  FOR INSERT TO authenticated WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "update_ws_categories" ON product_categories;
CREATE POLICY "update_ws_categories" ON product_categories
  FOR UPDATE TO authenticated USING (workspace_member_check(workspace_id)) WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "delete_ws_categories" ON product_categories;
CREATE POLICY "delete_ws_categories" ON product_categories
  FOR DELETE TO authenticated USING (workspace_member_check(workspace_id));

-- ============ PRODUCTS ============
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  name text NOT NULL,
  sku text,
  barcode text,
  category_id uuid REFERENCES product_categories(id) ON DELETE SET NULL,
  description text,
  regular_price numeric,
  discount_price numeric,
  currency text DEFAULT 'USD',
  product_url text,
  brand text,
  tags text[] DEFAULT '{}',
  variants jsonb DEFAULT '[]',
  status text DEFAULT 'active',
  ai_search_keywords text,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_ws_products" ON products;
CREATE POLICY "select_ws_products" ON products
  FOR SELECT TO authenticated USING (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "insert_ws_products" ON products;
CREATE POLICY "insert_ws_products" ON products
  FOR INSERT TO authenticated WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "update_ws_products" ON products;
CREATE POLICY "update_ws_products" ON products
  FOR UPDATE TO authenticated USING (workspace_member_check(workspace_id)) WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "delete_ws_products" ON products;
CREATE POLICY "delete_ws_products" ON products
  FOR DELETE TO authenticated USING (workspace_member_check(workspace_id));

-- ============ INVENTORY ============
CREATE TABLE IF NOT EXISTS inventory_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id uuid NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  product_id uuid REFERENCES products(id) ON DELETE CASCADE,
  variant_id text,
  branch text DEFAULT 'main',
  warehouse text DEFAULT 'default',
  total_quantity integer DEFAULT 0,
  reserved_quantity integer DEFAULT 0,
  low_stock_threshold integer DEFAULT 5,
  source text DEFAULT 'manual',
  last_synchronized timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE inventory_items ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_ws_inventory" ON inventory_items;
CREATE POLICY "select_ws_inventory" ON inventory_items
  FOR SELECT TO authenticated USING (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "insert_ws_inventory" ON inventory_items;
CREATE POLICY "insert_ws_inventory" ON inventory_items
  FOR INSERT TO authenticated WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "update_ws_inventory" ON inventory_items;
CREATE POLICY "update_ws_inventory" ON inventory_items
  FOR UPDATE TO authenticated USING (workspace_member_check(workspace_id)) WITH CHECK (workspace_member_check(workspace_id));
DROP POLICY IF EXISTS "delete_ws_inventory" ON inventory_items;
CREATE POLICY "delete_ws_inventory" ON inventory_items
  FOR DELETE TO authenticated USING (workspace_member_check(workspace_id));