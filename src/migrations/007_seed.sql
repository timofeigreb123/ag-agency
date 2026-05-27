-- Admin user (password: admin123)
INSERT INTO users (email, password_hash, name, phone, company_name, role)
VALUES (
  'admin@admin.com',
  '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
  'Administrator',
  '+7 000 000 0000',
  'Ad Agency',
  'admin'
) ON CONFLICT (email) DO NOTHING;

-- Services
INSERT INTO services (name, description, price, category) VALUES
  ('Google Ads Campaign',  'Full management of Google Search and Display ad campaigns. Includes audience setup, bid strategy, A/B testing, and monthly reports.', 1000.00, 'ads'),
  ('SMM Package',          'Comprehensive social media management: content calendar, daily posts, community management, and analytics across Instagram, Facebook, VK.', 800.00,  'social'),
  ('Content Creation',     'Professional copywriting and design for your brand: blog posts, landing page copy, ad creatives, and infographic production.', 500.00,  'content'),
  ('SEO Optimization',     'Technical and on-page SEO audit, keyword research, link building outreach, and monthly ranking progress reports.', 700.00,  'seo'),
  ('Email Marketing',      'Campaign strategy, template design, list segmentation, automation flows, and detailed open/click performance analytics.', 400.00,  'email')
ON CONFLICT DO NOTHING;

-- Case studies
INSERT INTO cases (title, description, category, results) VALUES
  ('Sales Growth for E-Commerce Client',
   'Launched targeted Google Shopping and remarketing campaigns that drove a 150% increase in online revenue over 6 months.',
   'ads',
   '{"roi": 2.5, "revenue_growth": "150%", "duration_months": 6}'),
  ('Brand Awareness Campaign',
   'Multi-channel social media strategy that grew the client''s Instagram audience from 2k to 110k followers and tripled organic reach.',
   'social',
   '{"impressions": 100000, "follower_growth": "5400%", "channels": ["Instagram","VK"]}'),
  ('SEO for SaaS Startup',
   'Full technical SEO overhaul combined with content strategy that moved 40+ target keywords to page 1 within 4 months.',
   'seo',
   '{"keywords_page1": 42, "organic_traffic_growth": "320%", "duration_months": 4}')
ON CONFLICT DO NOTHING;
