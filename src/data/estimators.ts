import { ServiceEstimatorConfig } from '@/types/estimator';

export const CURRENCY_RATES: Record<string, { symbol: string; rate: number }> = {
  USD: { symbol: '$', rate: 1 },
  EUR: { symbol: '€', rate: 0.92 },
  GBP: { symbol: '£', rate: 0.79 },
  PKR: { symbol: 'Rs', rate: 278 },
};

export const ESTIMATOR_CONFIGS: Record<string, ServiceEstimatorConfig> = {
  'app-development': {
    slug: 'app-development',
    title: 'App Development Estimator',
    subtitle: 'Configure your Android, iOS, or cross-platform mobile product.',
    basePrice: 1200,
    baseWeeks: 2,
    billingModel: 'project',
    groups: [
      {
        id: 'platform',
        title: 'Target Platform',
        type: 'single',
        required: true,
        defaultSelected: ['cross-platform'],
        options: [
          { id: 'android', label: 'Android Application', description: 'Native Kotlin / Jetpack Compose', price: 3200, weeks: 4, phase: 'Development' },
          { id: 'ios', label: 'iOS Application', description: 'Native Swift / SwiftUI', price: 3500, weeks: 4, phase: 'Development' },
          { id: 'cross-platform', label: 'Cross-Platform (iOS & Android)', description: 'Single codebase via React Native or Flutter', price: 4800, weeks: 5, phase: 'Development' },
        ],
      },
      {
        id: 'ui-ux',
        title: 'UI/UX Design Requirements',
        type: 'single',
        required: true,
        defaultSelected: ['custom-ui'],
        options: [
          { id: 'standard-ui', label: 'Standard System UI', description: 'Clean native components', price: 600, weeks: 1, phase: 'Design' },
          { id: 'custom-ui', label: 'Custom Brand UI/UX', description: 'Figma prototypes & custom flows', price: 1500, weeks: 2, phase: 'Design' },
          { id: 'motion-ui', label: 'Custom Design System + Motion', description: 'Micro-interactions & full design tokens', price: 2600, weeks: 3, phase: 'Design' },
        ],
      },
      {
        id: 'complexity',
        title: 'Application Complexity',
        type: 'single',
        required: true,
        defaultSelected: ['growth'],
        options: [
          { id: 'mvp', label: 'MVP / Core Screens', description: '5–10 core screens', price: 800, weeks: 1, phase: 'Development' },
          { id: 'growth', label: 'Growth / Multi-Flow', description: '11–25 screens with state sync', price: 2200, weeks: 3, phase: 'Development' },
          { id: 'enterprise', label: 'Enterprise Scale', description: '25+ screens, offline-first architecture', price: 4500, weeks: 5, phase: 'Development' },
        ],
      },
      {
        id: 'auth-roles',
        title: 'Authentication & Access',
        type: 'multi',
        defaultSelected: ['user-auth'],
        options: [
          { id: 'user-auth', label: 'User Authentication', description: 'Email, Google/Apple SSO, OTP', price: 650, weeks: 1, phase: 'Development' },
          { id: 'user-roles', label: 'User Roles & Permissions', description: 'RBAC (Admin, Staff, Customer)', price: 900, weeks: 1, phase: 'Development' },
        ],
      },
      {
        id: 'core-features',
        title: 'Integrations & Real-Time Modules',
        type: 'multi',
        options: [
          { id: 'payments', label: 'Payment Gateway Integration', description: 'Stripe, JazzCash, EasyPaisa, or IAP', price: 1100, weeks: 1, phase: 'Development' },
          { id: 'push', label: 'Push Notifications', description: 'Firebase / APNs targeted alerts', price: 500, weeks: 0.5, phase: 'Development' },
          { id: 'realtime', label: 'Real-Time Functionality', description: 'WebSockets, live chat, or GPS tracking', price: 1800, weeks: 2, phase: 'Development' },
          { id: 'api-integrations', label: 'API & Third-Party Integrations', description: 'Maps, CRM, SMS, or analytics SDKs', price: 950, weeks: 1, phase: 'Development' },
        ],
      },
      {
        id: 'backend-admin',
        title: 'Backend, Database & Admin',
        type: 'multi',
        defaultSelected: ['backend-db'],
        options: [
          { id: 'backend-db', label: 'Backend & Database', description: 'PostgreSQL / Supabase REST or GraphQL API', price: 1600, weeks: 2, phase: 'Development' },
          { id: 'admin-dashboard', label: 'Admin Dashboard', description: 'Web panel for users, content & metrics', price: 1900, weeks: 2, phase: 'Development' },
          { id: 'extra-modules', label: 'Additional Features & Modules', description: 'Multi-language, dark mode, export PDFs', price: 850, weeks: 1, phase: 'QA & Launch' },
        ],
      },
    ],
  },

  'web-development': {
    slug: 'web-development',
    title: 'Web Development Estimator',
    subtitle: 'Scope your high-performance Next.js website or web application.',
    basePrice: 800,
    baseWeeks: 1,
    billingModel: 'project',
    groups: [
      {
        id: 'type',
        title: 'Project Type',
        type: 'single',
        required: true,
        defaultSelected: ['corporate'],
        options: [
          { id: 'landing', label: 'High-Converting Landing Page', description: 'Single page, motion-ready', price: 700, weeks: 1, phase: 'Design' },
          { id: 'corporate', label: 'Multi-Page Business Site', description: 'Up to 10 dynamic pages', price: 1800, weeks: 2, phase: 'Development' },
          { id: 'web-app', label: 'Full-Stack Web Application', description: 'Dashboards, auth & custom workflows', price: 4200, weeks: 5, phase: 'Development' },
        ],
      },
      {
        id: 'addons',
        title: 'Technical Capabilities',
        type: 'multi',
        defaultSelected: ['cms'],
        options: [
          { id: 'cms', label: 'Headless CMS (Payload / Sanity)', price: 900, weeks: 1, phase: 'Development' },
          { id: 'seo-tech', label: 'Technical SEO & Schema Setup', price: 450, weeks: 0.5, phase: 'QA & Launch' },
          { id: 'animations', label: 'GSAP / Framer Motion Choreography', price: 650, weeks: 1, phase: 'Design' },
          { id: 'threejs', label: '3D / Three.js Interactive Canvas', price: 1400, weeks: 2, phase: 'Development' },
        ],
      },
    ],
  },

  'seo': {
    slug: 'seo',
    title: 'SEO Retainer Estimator',
    subtitle: 'Estimate monthly organic growth, technical audits, and content velocity.',
    basePrice: 400,
    baseWeeks: 4,
    billingModel: 'monthly',
    groups: [
      {
        id: 'scope',
        title: 'Search Target',
        type: 'single',
        required: true,
        defaultSelected: ['national'],
        options: [
          { id: 'local', label: 'Local SEO', description: 'Google Business & city-level rankings', price: 300, weeks: 0, phase: 'Discovery' },
          { id: 'national', label: 'National / Industry SEO', description: 'Competitive commercial keywords', price: 750, weeks: 0, phase: 'Development' },
          { id: 'international', label: 'International / Multi-Region SEO', description: 'Hreflang & global scale', price: 1300, weeks: 0, phase: 'Development' },
        ],
      },
      {
        id: 'deliverables',
        title: 'Monthly Deliverables',
        type: 'multi',
        defaultSelected: ['content-4'],
        options: [
          { id: 'content-4', label: '4 SEO Articles / Month', price: 450, weeks: 0, phase: 'Development' },
          { id: 'content-8', label: '8 SEO Articles / Month', price: 850, weeks: 0, phase: 'Development' },
          { id: 'link-building', label: 'Digital PR & Backlink Outreach', price: 600, weeks: 0, phase: 'QA & Launch' },
          { id: 'tech-seo', label: 'Core Web Vitals & Schema Fixes', price: 400, weeks: 0, phase: 'Development' },
        ],
      },
    ],
  },

  'ads-campaigns': {
    slug: 'ads-campaigns',
    title: 'Ads Campaigns Estimator',
    subtitle: 'Monthly management fee estimate for Meta, Google, and TikTok paid media.',
    basePrice: 350,
    baseWeeks: 2,
    billingModel: 'monthly',
    groups: [
      {
        id: 'channels',
        title: 'Ad Platforms',
        type: 'multi',
        defaultSelected: ['google-ads'],
        options: [
          { id: 'google-ads', label: 'Google Search & PMax', price: 450, weeks: 0, phase: 'Development' },
          { id: 'meta-ads', label: 'Meta (Facebook & Instagram)', price: 400, weeks: 0, phase: 'Development' },
          { id: 'tiktok-ads', label: 'TikTok Ads', price: 350, weeks: 0, phase: 'Development' },
          { id: 'linkedin-ads', label: 'LinkedIn B2B Ads', price: 500, weeks: 0, phase: 'Development' },
        ],
      },
      {
        id: 'creative',
        title: 'Creative & Conversion',
        type: 'multi',
        options: [
          { id: 'ad-creatives', label: 'Ad Creative Design Pack (10/mo)', price: 450, weeks: 0, phase: 'Design' },
          { id: 'tracking', label: 'Server-Side CAPI & GA4 Tracking', price: 350, weeks: 0, phase: 'Discovery' },
        ],
      },
    ],
  },

  'ecommerce': {
    slug: 'ecommerce',
    title: 'E-commerce Development Estimator',
    subtitle: 'Build a conversion-focused online storefront with payments and inventory.',
    basePrice: 1200,
    baseWeeks: 2,
    billingModel: 'project',
    groups: [
      {
        id: 'platform',
        title: 'Storefront Architecture',
        type: 'single',
        required: true,
        defaultSelected: ['headless'],
        options: [
          { id: 'shopify', label: 'Custom Shopify Theme', price: 1400, weeks: 2, phase: 'Development' },
          { id: 'headless', label: 'Headless Next.js + Payload / Shopify', price: 3200, weeks: 4, phase: 'Development' },
          { id: 'multi-vendor', label: 'Multi-Vendor Marketplace', price: 5500, weeks: 6, phase: 'Development' },
        ],
      },
      {
        id: 'features',
        title: 'Store Modules',
        type: 'multi',
        defaultSelected: ['checkout'],
        options: [
          { id: 'checkout', label: 'Custom Checkout & Payment Gateways', price: 850, weeks: 1, phase: 'Development' },
          { id: 'erp', label: 'ERP / Inventory Sync', price: 1100, weeks: 1.5, phase: 'Development' },
          { id: 'subscriptions', label: 'Subscriptions & Loyalty Points', price: 950, weeks: 1, phase: 'Development' },
        ],
      },
    ],
  },

  'social-media': {
    slug: 'social-media',
    title: 'Social Media Marketing Estimator',
    subtitle: 'Monthly content production, scheduling, and community management.',
    basePrice: 300,
    baseWeeks: 4,
    billingModel: 'monthly',
    groups: [
      {
        id: 'platforms',
        title: 'Managed Channels',
        type: 'multi',
        defaultSelected: ['ig-fb'],
        options: [
          { id: 'ig-fb', label: 'Instagram & Facebook', price: 350, weeks: 0, phase: 'Design' },
          { id: 'linkedin', label: 'LinkedIn Executive Brand', price: 400, weeks: 0, phase: 'Design' },
          { id: 'tiktok-yt', label: 'TikTok & YouTube Shorts', price: 550, weeks: 0, phase: 'Design' },
        ],
      },
      {
        id: 'production',
        title: 'Content Volume',
        type: 'single',
        required: true,
        defaultSelected: ['std'],
        options: [
          { id: 'std', label: '12 Posts + 4 Reels / Month', price: 400, weeks: 0, phase: 'Development' },
          { id: 'growth', label: '20 Posts + 10 Reels / Month', price: 850, weeks: 0, phase: 'Development' },
        ],
      },
    ],
  },

  'branding': {
    slug: 'branding',
    title: 'Branding & Creative Design Estimator',
    subtitle: 'Visual identity systems, typography, logos, and brand guidelines.',
    basePrice: 500,
    baseWeeks: 1,
    billingModel: 'project',
    groups: [
      {
        id: 'identity',
        title: 'Identity Package',
        type: 'single',
        required: true,
        defaultSelected: ['full-brand'],
        options: [
          { id: 'logo', label: 'Logo & Monogram Suite', price: 450, weeks: 1, phase: 'Design' },
          { id: 'full-brand', label: 'Complete Visual Identity System', price: 1400, weeks: 2, phase: 'Design' },
          { id: 'rebrand', label: 'Enterprise Rebrand + Guidelines', price: 2800, weeks: 4, phase: 'Design' },
        ],
      },
      {
        id: 'collateral',
        title: 'Brand Collateral',
        type: 'multi',
        options: [
          { id: 'deck', label: 'Pitch Deck Template', price: 550, weeks: 1, phase: 'Design' },
          { id: 'social-kit', label: 'Social Media Design Kit', price: 350, weeks: 0.5, phase: 'Design' },
          { id: 'packaging', label: 'Packaging & Print Assets', price: 900, weeks: 1.5, phase: 'Design' },
        ],
      },
    ],
  },

  'custom-software': {
    slug: 'custom-software',
    title: 'Custom Software Development Estimator',
    subtitle: 'Tailored internal tools, SaaS platforms, CRMs, and automated pipelines.',
    basePrice: 2000,
    baseWeeks: 2,
    billingModel: 'project',
    groups: [
      {
        id: 'architecture',
        title: 'System Scope',
        type: 'single',
        required: true,
        defaultSelected: ['saas'],
        options: [
          { id: 'internal-tool', label: 'Internal Operations Dashboard', price: 3200, weeks: 4, phase: 'Development' },
          { id: 'saas', label: 'Multi-Tenant SaaS Platform', price: 6500, weeks: 7, phase: 'Development' },
          { id: 'erp-custom', label: 'Custom ERP / CRM Suite', price: 9500, weeks: 10, phase: 'Development' },
        ],
      },
      {
        id: 'integrations',
        title: 'Engineering Modules',
        type: 'multi',
        defaultSelected: ['api-layer'],
        options: [
          { id: 'api-layer', label: 'REST / GraphQL API Layer', price: 1500, weeks: 2, phase: 'Development' },
          { id: 'automation', label: 'Workflow Automation & Webhooks', price: 1200, weeks: 1.5, phase: 'Development' },
          { id: 'security', label: 'SSO, Audit Logs & Compliance', price: 1800, weeks: 2, phase: 'QA & Launch' },
        ],
      },
    ],
  },
};