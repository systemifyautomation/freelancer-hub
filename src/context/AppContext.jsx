import { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext()

const SEED_CLIENTS = [
  { id: '1', name: 'Sarah Johnson', company: 'TechFlow Solutions', email: 'sarah@techflow.io', phone: '+1 555-0101', status: 'active', notes: 'Focused on e-commerce automation. Great communicator.', createdAt: '2024-01-15' },
  { id: '2', name: 'Marcus Lee', company: 'GrowthLab Agency', email: 'marcus@growthlab.com', phone: '+1 555-0102', status: 'active', notes: 'Needs weekly updates. Working on lead gen workflows.', createdAt: '2024-02-03' },
  { id: '3', name: 'Priya Patel', company: 'NovaStar Retail', email: 'priya@novastar.com', phone: '+1 555-0103', status: 'inactive', notes: 'Project paused pending Q2 budget approval.', createdAt: '2024-03-10' },
]

const SEED_BUILDS = [
  { id: '1', clientId: '1', name: 'E-Commerce Order Automation', description: 'Automate order processing, invoicing, and fulfillment notifications via n8n.', status: 'in-progress', startDate: '2024-03-01', dueDate: '2024-04-15', type: 'automation' },
  { id: '2', clientId: '1', name: 'CRM Integration Pipeline', description: 'Sync HubSpot with Shopify and Slack for real-time customer insights.', status: 'completed', startDate: '2024-01-20', dueDate: '2024-02-28', type: 'integration' },
  { id: '3', clientId: '2', name: 'Lead Scoring Workflow', description: 'Score inbound leads based on behavior, push to Salesforce.', status: 'in-progress', startDate: '2024-03-15', dueDate: '2024-05-01', type: 'automation' },
  { id: '4', clientId: '2', name: 'Email Drip Campaign Builder', description: 'Multi-step drip sequences triggered by form submissions.', status: 'review', startDate: '2024-02-10', dueDate: '2024-03-20', type: 'marketing' },
  { id: '5', clientId: '3', name: 'Inventory Sync Bot', description: 'Sync inventory levels across Shopify, Amazon, and internal ERP.', status: 'paused', startDate: '2024-04-01', dueDate: '2024-06-01', type: 'integration' },
]

const SEED_DELIVERABLES = [
  { id: '1', buildId: '1', title: 'Order Processing Flow Diagram', type: 'design', content: 'Full Lucidchart diagram showing the end-to-end order processing automation. Includes error handling paths and retry logic for failed webhooks.', status: 'delivered', createdAt: '2024-03-05' },
  { id: '2', buildId: '1', title: 'n8n Workflow JSON Export', type: 'code', content: '{"nodes":[{"id":"1","type":"webhook","position":[100,200]},{"id":"2","type":"httpRequest","position":[300,200]}],"connections":{}}', status: 'in-progress', createdAt: '2024-03-12' },
  { id: '3', buildId: '2', title: 'HubSpot-Shopify Sync Documentation', type: 'text', content: 'Comprehensive guide covering field mappings, sync frequency settings, conflict resolution, and manual override procedures.', status: 'delivered', createdAt: '2024-02-15' },
  { id: '4', buildId: '2', title: 'Integration Testing Report', type: 'text', content: 'Results of 48-hour integration testing. All 23 test scenarios passed. Edge cases documented with solutions applied.', status: 'delivered', createdAt: '2024-02-25' },
  { id: '5', buildId: '3', title: 'Lead Scoring Algorithm Spec', type: 'text', content: 'Scoring model assigns points based on: page visits (1pt each), form fills (10pts), email opens (2pts), demo requests (25pts). Threshold for MQL: 50pts.', status: 'delivered', createdAt: '2024-03-18' },
  { id: '6', buildId: '3', title: 'Salesforce Push Workflow', type: 'code', content: 'n8n workflow that listens to webhook events, scores leads, and pushes qualified leads to Salesforce via REST API with deduplication logic.', status: 'in-progress', createdAt: '2024-03-22' },
  { id: '7', buildId: '4', title: 'Email Sequence Copy', type: 'text', content: 'Five-email welcome series: Email 1 (Day 0): Welcome & Quick Win. Email 2 (Day 2): Case Study. Email 3 (Day 5): Value Offer. Email 4 (Day 8): FAQ. Email 5 (Day 12): CTA.', status: 'review', createdAt: '2024-02-14' },
  { id: '8', buildId: '4', title: 'Campaign Performance Dashboard', type: 'design', content: 'Looker Studio dashboard showing open rates, click rates, conversion rates, and unsubscribe rates per sequence step.', status: 'pending', createdAt: '2024-03-01' },
]

const SEED_POSTS = [
  { id: '1', platform: 'blog', title: 'How AI Automation is Transforming Small Business Operations', content: 'Small businesses often struggle with repetitive manual tasks that eat into productivity. AI automation tools like n8n allow companies to build powerful workflows without writing a single line of code. In this post, we explore five workflows every SMB should implement today...', status: 'published', publishedAt: '2024-03-20', createdAt: '2024-03-18' },
  { id: '2', platform: 'blog', title: '5 n8n Workflows That Saved Our Clients 40+ Hours Per Week', content: 'Time is money, and our clients have proven it. By implementing targeted automation workflows, our agency has helped businesses reclaim an average of 40 hours per week. Here are the exact workflows we use most often...', status: 'draft', publishedAt: null, createdAt: '2024-04-01' },
  { id: '3', platform: 'linkedin', title: 'The ROI of Automation', content: '🚀 Automation ROI isn\'t just about saving time — it\'s about scaling without hiring.\n\nOne of our clients went from processing 50 orders/day manually to 500/day with the same team. Here\'s how we did it in 3 weeks:\n\n1. Mapped every manual touchpoint\n2. Identified top 3 bottlenecks\n3. Built n8n workflows for each\n\nResult: 10x throughput, zero new hires.\n\nWant the same for your business? DM me "AUTOMATE" 👇', status: 'published', publishedAt: '2024-03-25', createdAt: '2024-03-24' },
  { id: '4', platform: 'instagram', title: 'Behind the Build', content: '🔧 Behind the build: We just shipped an AI-powered lead scoring system for a SaaS client.\n\nThe workflow:\n✅ Tracks every touchpoint\n✅ Scores leads in real-time\n✅ Auto-notifies the sales team\n✅ Pushes hot leads to CRM\n\nAll in n8n. Zero code. Pure automation magic. 🤖\n\n#AIAutomation #n8n #NoCode #FreelancerLife #AutomationAgency', status: 'published', publishedAt: '2024-03-28', createdAt: '2024-03-27' },
  { id: '5', platform: 'linkedin', title: 'Client Win Wednesday', content: '🏆 Client Win Wednesday!\n\nThis week we helped a growing e-commerce brand automate their entire post-purchase journey:\n\n📦 Order confirmation → Personalized email\n🚚 Shipping update → SMS notification\n⭐ 7 days post-delivery → Review request\n\nTime saved: 25 hrs/week\nCustomer satisfaction score: Up 18%\n\nThis is why I love what we do. 💪\n\n#Automation #Ecommerce #CustomerExperience', status: 'draft', publishedAt: null, createdAt: '2024-04-02' },
]

const SEED_NICHES = [
  {
    id: '1',
    name: 'E-Commerce & Retail',
    description: 'Online stores and retail businesses looking to automate order management, customer communication, and inventory.',
    icp: 'Shopify/WooCommerce store owners doing $20k-$500k/month in revenue. Tech-savvy founders aged 28-45 who understand the value of automation but lack technical resources. Pain points: manual order processing, poor customer communication, inventory chaos.',
    offers: [
      { id: '1', nicheId: '1', title: 'E-Commerce Automation Starter Pack', description: 'Complete automation of order processing, fulfillment notifications, review requests, and inventory alerts.', price: '$2,500', deliverables: '4 n8n workflows, documentation, 30-day support' },
      { id: '2', nicheId: '1', title: 'Full E-Commerce Growth Engine', description: 'Everything in Starter Pack plus abandoned cart recovery, customer segmentation, loyalty program automation, and analytics dashboard.', price: '$6,500', deliverables: '10+ workflows, custom dashboard, 90-day support, monthly optimization calls' },
    ],
    emailSequences: [
      { id: '1', nicheId: '1', name: 'Cold Outreach - E-Commerce', subject: 'Saving {{company}} 20+ hours/week on order management', body: 'Hi {{name}},\n\nI noticed {{company}} is scaling fast on Shopify — congrats on the growth!\n\nMost stores at your stage are losing 20+ hours/week to manual order processing, customer emails, and inventory updates.\n\nWe\'ve built automation systems for 15+ Shopify stores that eliminate this entirely.\n\nWould it be worth a 20-minute call to show you exactly what\'s possible?\n\nBest,\n{{sender}}', delayDays: 0 },
      { id: '2', nicheId: '1', name: 'Follow Up #1 - E-Commerce', subject: 'Quick question about {{company}}\'s order volume', body: 'Hi {{name}},\n\nJust following up on my last note.\n\nQuick question: how many orders does {{company}} process per day? I ask because the ROI on automation varies significantly based on volume.\n\nFor stores doing 50+ orders/day, our clients typically see full ROI within 6 weeks.\n\nHappy to share a case study if helpful.\n\n{{sender}}', delayDays: 3 },
      { id: '3', nicheId: '1', name: 'Follow Up #2 - Value Add', subject: 'Free workflow blueprint for Shopify stores', body: 'Hi {{name}},\n\nLast follow-up, I promise!\n\nI put together a free automation blueprint specifically for Shopify stores — it covers the 5 workflows that have the highest ROI.\n\nNo catch, just value. Reply "BLUEPRINT" and I\'ll send it over.\n\n{{sender}}', delayDays: 7 },
    ],
  },
  {
    id: '2',
    name: 'SaaS & Tech Startups',
    description: 'Software companies needing to automate onboarding, customer success workflows, and internal operations.',
    icp: 'SaaS founders and operations leads at companies with 10-100 employees, $500k-$5M ARR. They\'ve outgrown manual processes but aren\'t ready to hire a full ops team. Key pain: customer churn from poor onboarding, manual reporting, siloed tools.',
    offers: [
      { id: '3', nicheId: '2', title: 'SaaS Onboarding Automation', description: 'Automate user onboarding sequences, in-app event triggers, health score tracking, and churn risk alerts.', price: '$3,500', deliverables: '6 workflows, onboarding email sequence, health score dashboard, 60-day support' },
      { id: '4', nicheId: '2', title: 'Full Ops Automation Suite', description: 'Complete automation of customer success, sales handoffs, billing workflows, and executive reporting.', price: '$8,500', deliverables: '15+ workflows, custom Slack bots, executive dashboard, 6-month support retainer' },
    ],
    emailSequences: [
      { id: '4', nicheId: '2', name: 'Cold Outreach - SaaS', subject: 'How are you handling onboarding at {{company}}?', body: 'Hi {{name}},\n\nI\'ve been following {{company}}\'s growth — impressive trajectory!\n\nOne thing I\'ve noticed with SaaS companies at your stage: onboarding becomes the #1 bottleneck. New users don\'t activate, CS gets overwhelmed, and churn creeps up.\n\nWe build automated onboarding systems that increase activation rates by 30-50% on average.\n\nWould love to share how we did this for a similar SaaS — interested?\n\n{{sender}}', delayDays: 0 },
      { id: '5', nicheId: '2', name: 'Follow Up - SaaS Case Study', subject: 'Case study: 40% reduction in churn with automation', body: 'Hi {{name}},\n\nSharing a quick case study from a SaaS client we worked with last quarter:\n\n- Problem: 22% month-1 churn due to poor onboarding\n- Solution: Automated 7-step onboarding with behavioral triggers\n- Result: Churn dropped to 12%, activation up 45%\n\nWe built everything in n8n — no new tools, no new hires.\n\nWant to explore if something similar could work for {{company}}?\n\n{{sender}}', delayDays: 4 },
      { id: '6', nicheId: '2', name: 'Break-Up Email - SaaS', subject: 'Closing the loop on {{company}}', body: 'Hi {{name}},\n\nI\'ll keep this short — I know your inbox is busy.\n\nIf now\'s not the right time for automation at {{company}}, totally understood. I\'ll stop reaching out.\n\nBut if you ever want to explore how to scale ops without growing headcount, my calendar is always open: [CALENDAR_LINK]\n\nWishing {{company}} continued growth! 🚀\n\n{{sender}}', delayDays: 10 },
    ],
  },
]

const SEED_TEAM = [
  { id: '1', name: 'Alex Rivera', role: 'Admin', email: 'alex@automationagency.io', createdAt: '2024-01-01' },
  { id: '2', name: 'Jordan Kim', role: 'Manager', email: 'jordan@automationagency.io', createdAt: '2024-02-15' },
  { id: '3', name: 'Taylor Morgan', role: 'Editor', email: 'taylor@automationagency.io', createdAt: '2024-03-10' },
]

const SEED_BRAND = {
  businessName: 'Systemify Automation',
  tagline: 'Build smarter. Scale faster.',
  description: 'We help growth-stage businesses eliminate manual work through custom AI and n8n automation systems. From e-commerce to SaaS, we build the workflows that let you scale without growing your team.',
  website: 'https://systemifyautomation.com',
  industry: 'AI Automation Agency',
  targetMarket: 'E-commerce stores and SaaS companies doing $20k-$500k/month looking to automate operations.',
  uvp: 'We deliver production-ready automation systems in 2-4 weeks, not months — with full documentation and ongoing support.',
  primaryColor: '#0f172a',
  secondaryColor: '#6366f1',
  accentColor: '#a855f7',
  logoUrl: '',
  linkedin: 'https://linkedin.com/company/systemifyautomation',
  instagram: 'https://instagram.com/systemifyautomation',
  twitter: 'https://twitter.com/systemifyauto',
  facebook: '',
  contactEmail: 'hello@systemifyautomation.com',
  contactPhone: '+1 555-0100',
}

function loadFromStorage(key, fallback) {
  try {
    const stored = localStorage.getItem(key)
    return stored ? JSON.parse(stored) : fallback
  } catch {
    return fallback
  }
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2)
}

export function AppProvider({ children }) {
  const [clients, setClients] = useState(() => loadFromStorage('fh_clients', SEED_CLIENTS))
  const [builds, setBuilds] = useState(() => loadFromStorage('fh_builds', SEED_BUILDS))
  const [deliverables, setDeliverables] = useState(() => loadFromStorage('fh_deliverables', SEED_DELIVERABLES))
  const [posts, setPosts] = useState(() => loadFromStorage('fh_posts', SEED_POSTS))
  const [niches, setNiches] = useState(() => loadFromStorage('fh_niches', SEED_NICHES))
  const [team, setTeam] = useState(() => loadFromStorage('fh_team', SEED_TEAM))
  const [brand, setBrand] = useState(() => loadFromStorage('fh_brand', SEED_BRAND))

  useEffect(() => { localStorage.setItem('fh_clients', JSON.stringify(clients)) }, [clients])
  useEffect(() => { localStorage.setItem('fh_builds', JSON.stringify(builds)) }, [builds])
  useEffect(() => { localStorage.setItem('fh_deliverables', JSON.stringify(deliverables)) }, [deliverables])
  useEffect(() => { localStorage.setItem('fh_posts', JSON.stringify(posts)) }, [posts])
  useEffect(() => { localStorage.setItem('fh_niches', JSON.stringify(niches)) }, [niches])
  useEffect(() => { localStorage.setItem('fh_team', JSON.stringify(team)) }, [team])
  useEffect(() => { localStorage.setItem('fh_brand', JSON.stringify(brand)) }, [brand])

  // Clients CRUD
  const addClient = (data) => setClients(prev => [...prev, { ...data, id: generateId(), createdAt: new Date().toISOString().slice(0, 10) }])
  const updateClient = (id, data) => setClients(prev => prev.map(c => c.id === id ? { ...c, ...data } : c))
  const deleteClient = (id) => setClients(prev => prev.filter(c => c.id !== id))

  // Builds CRUD
  const addBuild = (data) => setBuilds(prev => [...prev, { ...data, id: generateId() }])
  const updateBuild = (id, data) => setBuilds(prev => prev.map(b => b.id === id ? { ...b, ...data } : b))
  const deleteBuild = (id) => setBuilds(prev => prev.filter(b => b.id !== id))

  // Deliverables CRUD
  const addDeliverable = (data) => setDeliverables(prev => [...prev, { ...data, id: generateId(), createdAt: new Date().toISOString().slice(0, 10) }])
  const updateDeliverable = (id, data) => setDeliverables(prev => prev.map(d => d.id === id ? { ...d, ...data } : d))
  const deleteDeliverable = (id) => setDeliverables(prev => prev.filter(d => d.id !== id))

  // Posts CRUD
  const addPost = (data) => setPosts(prev => [...prev, { ...data, id: generateId(), createdAt: new Date().toISOString().slice(0, 10) }])
  const updatePost = (id, data) => setPosts(prev => prev.map(p => p.id === id ? { ...p, ...data } : p))
  const deletePost = (id) => setPosts(prev => prev.filter(p => p.id !== id))

  // Niches CRUD
  const addNiche = (data) => setNiches(prev => [...prev, { ...data, id: generateId(), offers: [], emailSequences: [] }])
  const updateNiche = (id, data) => setNiches(prev => prev.map(n => n.id === id ? { ...n, ...data } : n))
  const deleteNiche = (id) => setNiches(prev => prev.filter(n => n.id !== id))

  // Offers CRUD (nested in niche)
  const addOffer = (nicheId, data) => setNiches(prev => prev.map(n => n.id === nicheId ? { ...n, offers: [...n.offers, { ...data, id: generateId(), nicheId }] } : n))
  const updateOffer = (nicheId, offerId, data) => setNiches(prev => prev.map(n => n.id === nicheId ? { ...n, offers: n.offers.map(o => o.id === offerId ? { ...o, ...data } : o) } : n))
  const deleteOffer = (nicheId, offerId) => setNiches(prev => prev.map(n => n.id === nicheId ? { ...n, offers: n.offers.filter(o => o.id !== offerId) } : n))

  // Email Sequences CRUD (nested in niche)
  const addEmailSequence = (nicheId, data) => setNiches(prev => prev.map(n => n.id === nicheId ? { ...n, emailSequences: [...n.emailSequences, { ...data, id: generateId(), nicheId }] } : n))
  const updateEmailSequence = (nicheId, seqId, data) => setNiches(prev => prev.map(n => n.id === nicheId ? { ...n, emailSequences: n.emailSequences.map(s => s.id === seqId ? { ...s, ...data } : s) } : n))
  const deleteEmailSequence = (nicheId, seqId) => setNiches(prev => prev.map(n => n.id === nicheId ? { ...n, emailSequences: n.emailSequences.filter(s => s.id !== seqId) } : n))

  // Team CRUD
  const addTeamMember = (data) => setTeam(prev => [...prev, { ...data, id: generateId(), createdAt: new Date().toISOString().slice(0, 10) }])
  const updateTeamMember = (id, data) => setTeam(prev => prev.map(m => m.id === id ? { ...m, ...data } : m))
  const deleteTeamMember = (id) => setTeam(prev => prev.filter(m => m.id !== id))

  // Brand
  const updateBrand = (data) => setBrand(prev => ({ ...prev, ...data }))

  return (
    <AppContext.Provider value={{
      clients, addClient, updateClient, deleteClient,
      builds, addBuild, updateBuild, deleteBuild,
      deliverables, addDeliverable, updateDeliverable, deleteDeliverable,
      posts, addPost, updatePost, deletePost,
      niches, addNiche, updateNiche, deleteNiche,
      addOffer, updateOffer, deleteOffer,
      addEmailSequence, updateEmailSequence, deleteEmailSequence,
      team, addTeamMember, updateTeamMember, deleteTeamMember,
      brand, updateBrand,
    }}>
      {children}
    </AppContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp() {
  return useContext(AppContext)
}
