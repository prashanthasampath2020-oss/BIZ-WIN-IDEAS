/**
 * BIZ WIN IDEAS Main Application Controller
 * Handles:
 *  - Business Journey Tabs + Interactive Idea Generator + Launch Readiness Checklist + Improvement Diagnostic
 *  - 7 Consultation Support Services Grid + Detail Modal
 *  - Uploadable Photos, Videos (file or YouTube/Vimeo), and PDF Resource Hub (IndexedDB)
 *  - In-Browser Lightbox, HTML5/Embed/Deck Video Player & Native PDF Preview Viewer
 *  - Live M&E Analytics Dashboards, CSV/JSON Upload & Export, Record CRUD & External Dashboard Embeds
 *  - Auto-saving Business Model Canvas Builder
 *  - Consultation Requests & Inquiries Drawer
 */

(() => {
  'use strict';

  const STATE = {
    media: [],
    records: [],
    dashboards: [],
    inquiries: [],
    mediaTypeFilter: 'all',
    mediaServiceFilter: 'all',
    mediaSearch: '',
    dashStageFilter: 'all',
    dashSectorFilter: 'all',
    dashStatusFilter: 'all',
    dashTableSearch: '',
    activeStageTab: 'idea',
    selectedUploadFile: null,
    activeObjectUrls: [],
    cardObjectUrls: [],
    selectedServiceForModal: null,
    activeProfileTab: 'overview',
    orgCatFilter: 'all'
  };

  const STAGE_LABELS = {
    idea: 'Idea Generation',
    starting: 'Business Starting',
    improvement: 'Business Improvements'
  };

  const MONTH_ORDER = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  const ICONS = {
    link: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
    compass: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10" fill="rgba(255,255,255,0.18)"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" fill="currentColor"/></svg>',
    graduation: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z" fill="rgba(255,255,255,0.22)"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
    'heart-handshake': '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" fill="rgba(255,255,255,0.2)"/><path d="M8 10h8M8 13h5"/></svg>',
    chart: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="12" width="3.5" height="8" rx="1" fill="currentColor"/><rect x="10.25" y="7" width="3.5" height="13" rx="1" fill="currentColor"/><rect x="16.5" y="3" width="3.5" height="17" rx="1" fill="rgba(255,255,255,0.75)"/></svg>',
    layers: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2" fill="rgba(255,255,255,0.32)"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    users: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" fill="rgba(255,255,255,0.2)"/><circle cx="9" cy="7" r="4" fill="rgba(255,255,255,0.25)"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    check: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    play: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    trash: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>',
    download: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    eye: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>'
  };

  const IDEA_BANK = {
    'Agri-Business': {
      low: { title: 'Herb & Spice Micro-Packaging Unit', desc: 'Source raw dried spices from local smallholders, grade, vacuum-pack in retail pouches, and sell to regional grocers and cafes.', model: 'Bulk-to-retail value addition', margin: '32–45%' },
      medium: { title: 'Solar-Dried Fruit & Snack Brand', desc: 'Reduce post-harvest waste by solar-dehydrating mangoes, bananas, and jackfruit into shelf-stable healthy snack packs.', model: 'Direct B2B retail + gift boxes', margin: '38–50%' },
      high: { title: 'Aggregation & Cold-Chain Linkage Hub', desc: 'Consolidate fresh produce from 30+ farms with standardized grading and supply hotels, supermarkets, and meal programs.', model: 'Contract supply + margin commission', margin: '20–30%' }
    },
    'Food Processing': {
      low: { title: 'Healthy School & Office Meal Boxes', desc: 'Deliver balanced, freshly prepared breakfast and lunch packs using locally sourced grains and vegetables via weekly subscriptions.', model: 'Weekly recurring subscription', margin: '30–40%' },
      medium: { title: 'Artisan Jam, Chutney & Honey Line', desc: 'Produce small-batch natural condiments with clean labeling and target boutique stores, hotels, and weekend markets.', model: 'Retail wholesale + tourist outlets', margin: '40–55%' },
      high: { title: 'Commercial Grain & Flour Milling Service', desc: 'Process local rice, millet, and legume flours with modern hygienic packaging for retail chains and bakeries.', model: 'Toll milling + branded SKUs', margin: '25–35%' }
    },
    'Crafts & Retail': {
      low: { title: 'Eco-Friendly Packaging & Gift Wraps', desc: 'Craft biodegradable bags, kraft boxes, and woven sleeves for small food makers, bakeries, and souvenir shops.', model: 'B2B custom batch orders', margin: '35–48%' },
      medium: { title: 'Online Curated Artisan Marketplace', desc: 'Aggregate handloom, pottery, and wooden crafts from rural makers, photograph professionally, and sell nationwide via social commerce.', model: 'Commission + brand curation', margin: '25–35%' },
      high: { title: 'Community Pop-Up Retail & Showrooms', desc: 'Operate a shared retail hub showcasing 15+ local SMEs with shared staffing, POS dashboards, and tourist footfall.', model: 'Booth rent + sales revenue share', margin: '30–42%' }
    },
    'Digital Services': {
      low: { title: 'SME Bookkeeping & WhatsApp Shop Setup', desc: 'Help local shops digitize daily sales logs, catalog products on WhatsApp Business, and accept QR payments.', model: 'Setup fee + monthly retainer', margin: '65–80%' },
      medium: { title: 'Local Content & Product Photography Studio', desc: 'Offer affordable product photography, short reels, and packaging label design tailored for small producers entering retail.', model: 'Project packages + monthly plans', margin: '55–70%' },
      high: { title: 'B2B Inventory & Market Price App', desc: 'Build a simple web dashboard connecting buyers, growers, and delivery riders with transparent live pricing and order tracking.', model: 'SaaS subscription + transaction fee', margin: '60–75%' }
    },
    'Tourism & Eco': {
      low: { title: 'Guided Farm-to-Table Village Experiences', desc: 'Host half-day cooking, spice-garden, or craft tours with local families marketed through guesthouses and booking platforms.', model: 'Per-guest ticket revenue', margin: '45–60%' },
      medium: { title: 'Eco-Friendly Nature Retreat & Homestay', desc: 'Upgrade rural cottages with curated local breakfasts, trail guides, and clean online booking systems for domestic travelers.', model: 'Nightly stays + activity add-ons', margin: '40–55%' },
      high: { title: 'Regional Eco-Adventure & Transport Network', desc: 'Bundle guided hikes, local meals, artisan stops, and reliable van transfers into one seamless weekend package.', model: 'Bundled tour packages', margin: '35–45%' }
    }
  };

  function $(id) { return document.getElementById(id); }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatBytes(bytes) {
    if (!bytes || bytes === 0) return 'Built-in asset';
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  }

  function toast(message, isError = false) {
    const stack = $('toastContainer');
    const el = document.createElement('div');
    el.className = 'toast' + (isError ? ' toast--error' : '');
    el.textContent = message;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      setTimeout(() => el.remove(), 220);
    }, 3200);
  }

  function openModal(id) {
    const el = $(id);
    if (el) el.classList.add('open');
  }

  function closeModal(id) {
    const el = $(id);
    if (el) el.classList.remove('open');
    if (id === 'viewerModal') {
      // Stop any playing video and release blob URLs
      const body = $('viewerBody');
      if (body) body.innerHTML = '';
      STATE.activeObjectUrls.forEach(u => URL.revokeObjectURL(u));
      STATE.activeObjectUrls = [];
    }
  }

  function parseEmbedVideoUrl(url) {
    if (!url) return null;
    try {
      const u = new URL(url);
      if (u.hostname.includes('youtube.com')) {
        const v = u.searchParams.get('v');
        if (v) return `https://www.youtube.com/embed/${v}`;
        if (u.pathname.startsWith('/embed/')) return url;
      }
      if (u.hostname === 'youtu.be') {
        const id = u.pathname.replace('/', '');
        if (id) return `https://www.youtube.com/embed/${id}`;
      }
      if (u.hostname.includes('vimeo.com')) {
        const id = u.pathname.split('/').filter(Boolean).pop();
        if (id && /^\d+$/.test(id)) return `https://player.vimeo.com/video/${id}`;
      }
    } catch (_) {
      return null;
    }
    return null;
  }

  function getMediaUrl(item) {
    if (item.staticSrc) return item.staticSrc;
    if (item.blob instanceof Blob) {
      const url = URL.createObjectURL(item.blob);
      STATE.activeObjectUrls.push(url);
      return url;
    }
    if (item.externalUrl) return item.externalUrl;
    return '';
  }

  /* ============================================================================
     Initialization & Data Loading
     ============================================================================ */
  async function loadAllData() {
    const [media, records, dashboards, inquiries] = await Promise.all([
      BizDB.getAll('media'),
      BizDB.getAll('records'),
      BizDB.getAll('dashboards'),
      BizDB.getAll('inquiries')
    ]);
    STATE.media = media.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    STATE.records = records.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    STATE.dashboards = dashboards.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    STATE.inquiries = inquiries.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  }

  function populateServiceSelects() {
    const names = BizDB.SERVICES.map(s => s.name);
    const selects = [
      { id: 'mediaServiceFilter', includeAll: true },
      { id: 'upService', includeAll: false },
      { id: 'recService', includeAll: false },
      { id: 'reqService', includeAll: false }
    ];
    selects.forEach(({ id, includeAll }) => {
      const el = $(id);
      if (!el) return;
      el.innerHTML = (includeAll ? '<option value="all">All Services</option>' : '') +
        names.map(n => `<option value="${escapeHtml(n)}">${escapeHtml(n)}</option>`).join('');
    });
  }

  function updateHeroStats() {
    const totalBiz = STATE.records.length;
    const totalRes = STATE.media.length;
    const avgGrowth = totalBiz
      ? Math.round(STATE.records.reduce((s, r) => s + Number(r.revenueGrowth || 0), 0) / totalBiz)
      : 0;
    const totalLinkage = STATE.records.reduce((s, r) => s + Number(r.linkageValue || 0), 0);

    $('heroStatBusinesses').textContent = totalBiz;
    $('heroStatResources').textContent = totalRes;
    $('heroStatGrowth').textContent = (avgGrowth >= 0 ? '+' : '') + avgGrowth + '%';
    $('heroFloatLinkage').textContent = '$' + totalLinkage.toLocaleString();
    $('inquiryCountBadge').textContent = STATE.inquiries.length;
  }

  /* ============================================================================
     Founder & Lead Consultant Profile (from Prashantha Sampath CV)
     ============================================================================ */
  function renderProfileTab(tab) {
    STATE.activeProfileTab = tab;
    document.querySelectorAll('.profile-tab-btn').forEach(b => b.classList.toggle('active', b.dataset.profileTab === tab));
    const wrap = $('profileTabContent');
    if (!wrap) return;

    if (tab === 'overview') {
      wrap.innerHTML = `
        <p style="margin:0 0 0.9rem; color:var(--ink-700); font-size:0.96rem; line-height:1.68;">
          Results-driven <strong>MSME Development Consultant, Enterprise Trainer, and Livelihood Specialist</strong> with over <strong>13 years</strong> of experience designing and delivering business development services (BDS), value chain upgrading, financial literacy, and entrepreneurship programs across the INGO and microfinance sectors in Sri Lanka.
        </p>
        <p style="margin:0 0 1.1rem; color:var(--ink-700); font-size:0.94rem; line-height:1.65;">
          As a <strong>Certified ILO Start and Improve Your Business (SIYB) Trainer</strong>, <strong>SIYB Master Trainer Candidate</strong>, and <strong>Hon. General Secretary of the SIYB Association of Sri Lanka (2026/27)</strong>, Prashantha translates complex business concepts into practical tools for rural producers, women-led enterprises, and youth entrepreneurs.
        </p>
        <div class="comp-grid">
          <div class="comp-card">
            <h5>Full-Suite ILO-SIYB Training</h5>
            <p>Certified delivery of GYB, SYB, IYB, Farmer-focused SIYB (FGYB/FSYB/FIYB), Women in Business (WTB), and Green Business modules.</p>
          </div>
          <div class="comp-card" style="border-left-color:var(--amber-500);">
            <h5>Bankable Business Plans &amp; Feasibility</h5>
            <p>Feasibility studies, financial forecasting, cost-volume-profit pricing, formal registration, and post-training mentorship.</p>
          </div>
          <div class="comp-card" style="border-left-color:var(--amber-500);">
            <h5>Agri Value Chains &amp; Quality Standards</h5>
            <p>Kithul &amp; agri-value chain upgrading, post-harvest handling, SLS 772/521, GMP, Brix/120°C controls, traceability &amp; trilingual branding.</p>
          </div>
          <div class="comp-card">
            <h5>Market Linkages &amp; Digital Commerce</h5>
            <p>B2B buyer-producer matchmaking, wholesale onboarding, and digital marketplace integration including <strong>eKade.lk</strong>.</p>
          </div>
          <div class="comp-card">
            <h5>Financial Literacy &amp; Microfinance</h5>
            <p>Cash-flow management, VSLA facilitation, loan utilization reviews, Business Victory programs &amp; MSME financial inclusion.</p>
          </div>
          <div class="comp-card" style="border-left-color:var(--amber-500);">
            <h5>Gender-Responsive &amp; Safe Delivery</h5>
            <p>Proven results across 50/50 gender equity &amp; 90% women-led enterprise targets, plus Child Safeguarding compliance.</p>
          </div>
        </div>
      `;
    } else if (tab === 'assignments') {
      const items = [
        { org: 'Chrysalis & DevPro (IGNITE Project – 2026)', role: 'Kithul Value Chain & Business Plan Formulation', loc: 'Miyenakandura, Monaragala', desc: 'Delivered participatory technical & business training, SLS 772/521 standards, Brix/120°C process controls, traceability records, trilingual branding, and producer group business plans.' },
        { org: 'Save the Children International (Oct 2024 – Dec 2026)', role: 'Senior Coordinator – Community Mobilization (PALAM/A)', loc: 'Colombo, Nuwara Eliya & Ratnapura', desc: 'Lead multi-district capacity building & compliance across 500+ schools and community meal enterprises (90% women-led School Meal Providers), food safety SOPs, financial accountability, and MEAL coordination.' },
        { org: 'Save the Children International (Nov 2020 – Sep 2024)', role: 'Senior Community Mobilizer (District Team Leader)', loc: 'Ratnapura District', desc: 'Directed USDA-funded programming overseeing Joint Distribution Points (JDPs), last-mile supply chains, budget compliance, and Training-of-Trainers (ToT) with MOH/PHI authorities.' },
        { org: 'World Vision Lanka', role: 'SIYB Training Package & Business Plan Creation', loc: 'Puttalam & Nuwara Eliya', desc: 'Facilitated full ILO-SIYB modules for rural entrepreneurs; mentored beneficiaries to prepare viable, bankable start-up and business expansion plans.' },
        { org: 'ACTED (EU Project – Uva & Central Province)', role: 'Business Counseling & Business Planning Consultancy', loc: 'Nuwara Eliya District', desc: 'Delivered individualized business diagnostics, CEFE/MSME business counseling, financial feasibility coaching, and structured business plan development.' },
        { org: 'LEADS Organization', role: 'SIYB Entrepreneurship Packages & Business Planning', loc: 'Sri Lanka (Project Locations)', desc: 'Delivered customized SIYB training packages guiding community entrepreneurs through ideation, costing, and actionable business plans.' },
        { org: 'Berendina Micro Investment Co. Ltd. (2014 – 2020)', role: 'Senior Enterprises Development Executive (6 Years)', loc: 'Kegalle & Nuwara Eliya', desc: 'Led rural MSME development including Kotmale Kithul producers: SIYB, Financial Literacy, Business Victory, formal registration, and B2B/eKade.lk market linkages.' },
        { org: 'Sri Lanka National Youth Council & Green Farm (2013 – 2020)', role: 'Visiting Lecturer (Agriculture) & Field Ops Manager', loc: '5 Districts incl. Monaragala', desc: 'Vocational training in farm management, post-harvest handling, record keeping & agri-entrepreneurship; managed regional farmer demonstrations.' }
      ];
      wrap.innerHTML = `<div class="timeline-list">${items.map(it => `
        <div class="timeline-item">
          <div class="timeline-top">
            <div>
              <h5>${escapeHtml(it.org)}</h5>
              <span class="role-sub">${escapeHtml(it.role)}</span>
            </div>
            <span class="chip">${escapeHtml(it.loc)}</span>
          </div>
          <p>${escapeHtml(it.desc)}</p>
        </div>
      `).join('')}</div>`;
    } else if (tab === 'qualifications') {
      wrap.innerHTML = `
        <div class="qual-grid">
          <div class="qual-col">
            <h5><span class="profile-meta-ico profile-meta-ico--blue"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg></span> Academic Qualifications</h5>
            <ul class="qual-list">
              <li><strong>Master of Development Practice (Reading)</strong>PGIHS, University of Peradeniya (2025–Present)</li>
              <li><strong>B.Sc. (General) Environmental &amp; Development Studies</strong>University of Sri Jayewardenepura (2022–2025)</li>
              <li><strong>MMBA Executive Development Program</strong>Colombo School of Business Management (2020)</li>
              <li><strong>Diploma in Microfinance</strong>Institute of Bankers of Sri Lanka (2017)</li>
              <li><strong>Diploma in Agriculture</strong>School of Agriculture, Dept. of Agriculture, Kundasale (2011–2013)</li>
              <li><strong>Diploma in Archaeology</strong>University of Kelaniya (2009)</li>
            </ul>
          </div>
          <div class="qual-col">
            <h5><span class="profile-meta-ico profile-meta-ico--amber"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg></span> MSME &amp; Technical Certifications</h5>
            <ul class="qual-list">
              <li><strong>International License of SIYB Trainer</strong>International Labour Organization (ILO)</li>
              <li><strong>Hon. General Secretary (2026/27) &amp; Master Trainer Candidate</strong>SIYB Association of Sri Lanka</li>
              <li><strong>Business Counseling Training Program</strong>ACTED CEFE, Uva &amp; Central Province EU Project</li>
              <li><strong>ToT on Business Continuity Management (BCM)</strong>DMC, World Food Programme &amp; Ceylon Chamber of Commerce</li>
              <li><strong>ToT on Village Savings &amp; Lending Associations (VSLA)</strong>Save the Children International</li>
              <li><strong>NLP Practitioner Certification</strong>National Federation of NLP, Florida, USA (2020)</li>
              <li><strong>Certificate in Community Productivity</strong>National Productivity Secretariat</li>
            </ul>
          </div>
        </div>
      `;
    } else {
      const refs = [
        { name: 'Mr. Timothy A. Edward', role: 'Private Sector Engagement Initiatives Lead', org: 'World Vision Lanka, Colombo', phone: '+94 77 920 0022' },
        { name: 'Mr. Darshana Sampath', role: 'Head of Operations', org: 'Save the Children International, Colombo 06', phone: '+94 77 362 3086' },
        { name: 'Mr. R. Rajesh', role: 'Head of Operations (Former Senior Enterprise Dev. Manager)', org: 'Berendina Micro Investment Company Ltd., Nawala', phone: '+94 71 324 7059' },
        { name: 'Mr. Gemunu Wijesena', role: 'Senior Master Trainer', org: 'SIYB Association of Sri Lanka, Colombo 06', phone: '+94 77 738 5205' }
      ];
      wrap.innerHTML = `
        <p style="margin:0 0 1rem; font-size:0.86rem; color:var(--ink-500);">Available for verification on consultancy, INGO, and enterprise development assignments.</p>
        <div class="referee-grid">${refs.map(r => `
          <div class="referee-card">
            <h5>${escapeHtml(r.name)}</h5>
            <p><strong>${escapeHtml(r.role)}</strong><br />${escapeHtml(r.org)}</p>
            <a href="tel:${r.phone.replace(/\s+/g, '')}" style="display:inline-flex; align-items:center; gap:0.45rem;"><span class="profile-meta-ico profile-meta-ico--green" style="width:24px; height:24px;"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg></span> ${escapeHtml(r.phone)}</a>
          </div>
        `).join('')}</div>
      `;
    }
  }

  function applySavedProfilePhoto() {
    const dataUrl = localStorage.getItem('bizwin_profile_photo_v1');
    const mainAv = $('profileAvatarInner');
    const heroAv = $('heroFounderAvatar');
    if (dataUrl) {
      if (mainAv) mainAv.innerHTML = `<img src="${dataUrl}" alt="Prashantha Sampath" />`;
      if (heroAv) heroAv.innerHTML = `<img src="${dataUrl}" alt="Prashantha Sampath" />`;
    }
  }

  function initProfileSection() {
    renderProfileTab('overview');
    applySavedProfilePhoto();

    document.querySelectorAll('.profile-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => renderProfileTab(btn.dataset.profileTab));
    });

    const triggerUpload = () => $('profilePhotoInput')?.click();
    $('btnUploadProfilePhoto')?.addEventListener('click', triggerUpload);
    $('btnChangeProfilePhoto')?.addEventListener('click', triggerUpload);

    $('profilePhotoInput')?.addEventListener('change', (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      if (f.size > 3 * 1024 * 1024) {
        toast('Please choose a headshot image smaller than 3 MB.', true);
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        try {
          localStorage.setItem('bizwin_profile_photo_v1', reader.result);
          applySavedProfilePhoto();
          toast('Profile photo updated!');
        } catch (_) {
          toast('Could not save photo — try a smaller image.', true);
        }
      };
      reader.readAsDataURL(f);
    });
  }

  /* ============================================================================
     Sri Lanka Business Development Organizations Directory (Verified Official URLs)
     ============================================================================ */
  const SL_ORGS = [
    {
      code: 'SIYB SL',
      name: 'SIYB Association of Sri Lanka',
      cat: 'training',
      catLabel: 'Enterprise & Training',
      url: 'https://siybsrilanka.org',
      desc: 'National umbrella body & ILO copyright holder promoting GYB, SYB, IYB, EYB, FSIYB & WTB entrepreneurship training across Sri Lanka.',
      highlight: true
    },
    {
      code: 'IDB',
      name: 'Industrial Development Board (IDB)',
      cat: 'training',
      catLabel: 'Enterprise & Training',
      url: 'https://idb.gov.lk',
      desc: 'Premier state agency providing technical, industrial, technology transfer, and commercial support to Sri Lankan SMEs and manufacturers.'
    },
    {
      code: 'NEDA',
      name: 'National Enterprise Development Authority',
      cat: 'training',
      catLabel: 'Enterprise & Training',
      url: 'https://neda.gov.lk',
      desc: 'Promotes MSME policy, regional entrepreneurship clinics, market access, and enterprise development programs nationwide.'
    },
    {
      code: 'SED',
      name: 'Small Enterprises Development Division (SED)',
      cat: 'training',
      catLabel: 'Enterprise & Training',
      url: 'https://www.industry.gov.lk',
      desc: 'Island-wide government small-business extension network operating via District & Divisional Secretariats under the Ministry of Industry.'
    },
    {
      code: 'EDB',
      name: 'Sri Lanka Export Development Board (EDB)',
      cat: 'markets',
      catLabel: 'Export & Markets',
      url: 'https://www.srilankabusiness.com',
      desc: 'Official export promotion organization supporting product standards, buyer matchmaking, trade fairs, and export readiness.'
    },
    {
      code: 'eROC',
      name: 'Registrar of Companies (eROC Portal)',
      cat: 'registration',
      catLabel: 'Registration & Standards',
      url: 'https://eroc.drc.gov.lk/',
      desc: 'Online company incorporation, name reservation, annual returns, and official business entity registration services in Sri Lanka.'
    },
    {
      code: 'SLSI',
      name: 'Sri Lanka Standards Institution (SLSI)',
      cat: 'registration',
      catLabel: 'Registration & Standards',
      url: 'https://www.slsi.lk/',
      desc: 'National standards body offering SLS product certification, GMP, ISO quality systems, and food safety compliance (incl. Kithul SLS 772/521).'
    },
    {
      code: 'NPS',
      name: 'National Productivity Secretariat (NPS)',
      cat: 'registration',
      catLabel: 'Registration & Standards',
      url: 'http://productivity.lk/',
      desc: 'Drives 5S, Kaizen, community productivity certifications, and operational efficiency across Sri Lankan businesses and institutions.'
    },
    {
      code: 'CCC',
      name: 'The Ceylon Chamber of Commerce',
      cat: 'finance',
      catLabel: 'Chambers & Finance',
      url: 'https://www.chamber.lk/',
      desc: 'Sri Lanka’s premier private-sector business chamber facilitating B2B networking, trade advocacy, policy dialogue, and SME resilience.'
    },
    {
      code: 'CBSL',
      name: 'Central Bank of Sri Lanka (CBSL)',
      cat: 'finance',
      catLabel: 'Chambers & Finance',
      url: 'https://www.cbsl.gov.lk/',
      desc: 'Financial inclusion guides, concessionary MSME credit schemes, regional development loans, and national economic indicators.'
    },
    {
      code: 'ILO',
      name: 'ILO — Start & Improve Your Business',
      cat: 'training',
      catLabel: 'Enterprise & Training',
      url: 'https://www.ilo.org',
      desc: 'Global International Labour Organization framework behind the SIYB entrepreneurship training methodology deployed in 100+ countries.'
    },
    {
      code: 'eKade',
      name: 'eKade.lk (Powered by Berendina)',
      cat: 'markets',
      catLabel: 'Export & Markets',
      url: 'https://ekade.lk',
      desc: 'Local digital marketplace connecting Sri Lankan rural producers, eco-friendly crafts, and MSMEs directly to online consumers.'
    }
  ];

  function renderOrgDirectory(cat = 'all') {
    STATE.orgCatFilter = cat;
    const grid = $('orgGrid');
    if (!grid) return;
    const list = cat === 'all' ? SL_ORGS : SL_ORGS.filter(o => o.cat === cat);
    grid.innerHTML = list.map(o => `
      <article class="org-card ${o.highlight ? 'org-card--highlight' : ''}">
        <div class="org-top">
          <span class="org-badge">${escapeHtml(o.code)}</span>
          <span class="chip ${o.highlight ? 'chip--dark' : ''}">${escapeHtml(o.catLabel)}</span>
        </div>
        <h4>${escapeHtml(o.name)}</h4>
        <p>${escapeHtml(o.desc)}</p>
        <a class="org-link-btn" href="${escapeHtml(o.url)}" target="_blank" rel="noopener">
          <span>Visit Official Website</span>
          <span>↗</span>
        </a>
      </article>
    `).join('');
  }

  function initOrgDirectory() {
    renderOrgDirectory('all');
    document.querySelectorAll('[data-org-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-org-cat]').forEach(b => b.classList.toggle('active', b === btn));
        renderOrgDirectory(btn.dataset.orgCat);
      });
    });
  }

  /* ============================================================================
     3-Stage Business Journey Panel
     ============================================================================ */
  function renderJourneyPanel(stage) {
    STATE.activeStageTab = stage;
    document.querySelectorAll('.journey-tab').forEach(btn => {
      const active = btn.dataset.stage === stage;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    const panel = $('journeyPanel');

    if (stage === 'idea') {
      panel.innerHTML = `
        <div>
          <span class="chip chip--amber">Stage 1 · Idea Generation</span>
          <h3 class="journey-panel-title">Discover, Shape &amp; Validate Winning Ideas</h3>
          <p style="color:var(--ink-500); margin:0;">Great businesses begin by solving clear, everyday customer problems. We guide aspiring founders through market scanning, feasibility checks, and rapid low-cost testing.</p>
          <ul class="journey-checklist">
            <li><span class="chk">${ICONS.check}</span><span><strong>Market Opportunity Scanning:</strong> Review local demand gaps, seasonal pricing trends, and unmet buyer needs.</span></li>
            <li><span class="chk">${ICONS.check}</span><span><strong>Customer Problem Interviews:</strong> Validate willingness to pay before committing capital or equipment.</span></li>
            <li><span class="chk">${ICONS.check}</span><span><strong>New Business Model Prototyping:</strong> Map value propositions, revenue streams, and low-risk pilot tests.</span></li>
            <li><span class="chk">${ICONS.check}</span><span><strong>Starter Business Information:</strong> Access sector briefs, regulatory guides, and micro-financing lists.</span></li>
          </ul>
          <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
            <a href="#canvas-section" class="btn btn--primary btn--sm">Open Model Canvas Builder</a>
            <a href="#media" class="btn btn--outline btn--sm" data-filter-media-stage="pdf">View Validation PDFs</a>
          </div>
        </div>
        <div class="journey-tool-card">
          <h4>Quick Business Idea Generator</h4>
          <p class="hint">Pick a sector and capital level to get an instant, structured venture concept.</p>
          <div class="form-grid" style="gap:0.75rem;">
            <div class="form-group">
              <label for="ideaSector">Sector</label>
              <select class="select" id="ideaSector">
                ${Object.keys(IDEA_BANK).map(k => `<option value="${escapeHtml(k)}">${escapeHtml(k)}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label for="ideaBudget">Starting Capital</label>
              <select class="select" id="ideaBudget">
                <option value="low">Low (Starter / Home-based)</option>
                <option value="medium">Medium (Small Workshop)</option>
                <option value="high">Growth (Hub / Commercial)</option>
              </select>
            </div>
          </div>
          <button class="btn btn--amber btn--sm" id="btnGenerateIdea" type="button" style="margin-top:0.9rem; width:100%;">Generate Business Concept</button>
          <div id="ideaResult"></div>
        </div>
      `;
      const showIdea = () => {
        const sec = $('ideaSector').value;
        const cap = $('ideaBudget').value;
        const idea = IDEA_BANK[sec][cap];
        $('ideaResult').innerHTML = `
          <div class="idea-result-box">
            <h5>${escapeHtml(idea.title)}</h5>
            <p>${escapeHtml(idea.desc)}</p>
            <div class="idea-tags">
              <span class="chip">${escapeHtml(sec)}</span>
              <span class="chip chip--amber">Margin: ${escapeHtml(idea.margin)}</span>
              <span class="chip chip--neutral">${escapeHtml(idea.model)}</span>
            </div>
          </div>
        `;
      };
      $('btnGenerateIdea').addEventListener('click', showIdea);
      $('ideaSector').addEventListener('change', showIdea);
      $('ideaBudget').addEventListener('change', showIdea);
      const pdfJump = panel.querySelector('[data-filter-media-stage="pdf"]');
      if (pdfJump) {
        pdfJump.addEventListener('click', () => {
          STATE.mediaTypeFilter = 'pdf';
          document.querySelectorAll('.filter-tab').forEach(t => t.classList.toggle('active', t.dataset.mediaType === 'pdf'));
          renderMediaGrid();
        });
      }
      showIdea();
    } else if (stage === 'starting') {
      const savedChecks = JSON.parse(localStorage.getItem('bizbridge_launch_checks') || '{}');
      const items = [
        'Complete 9-block Business Model Canvas & break-even calculation',
        'Register business name, tax number & required local/health permits',
        'Open a dedicated business bank or mobile money account',
        'Standardize product packaging, pricing tiers & quality checklist',
        'Attend entrepreneurship training & simple bookkeeping workshop',
        'Secure first 2–5 trial buyers through Market Linkages support'
      ];
      panel.innerHTML = `
        <div>
          <span class="chip">Stage 2 · Business Starting</span>
          <h3 class="journey-panel-title">Build a Strong Foundation Before Launch</h3>
          <p style="color:var(--ink-500); margin:0;">Move systematically from validated concept to paying customers with practical training, registration support, startup mentoring, and buyer readiness coaching.</p>
          <ul class="journey-checklist">
            <li><span class="chk">${ICONS.check}</span><span><strong>Hands-On Training &amp; Development:</strong> Master costing, sales pitches, digital channels, and cashflow records.</span></li>
            <li><span class="chk">${ICONS.check}</span><span><strong>Business Registration &amp; Compliance:</strong> Step-by-step guidance on local licenses, food/safety standards, and invoicing.</span></li>
            <li><span class="chk">${ICONS.check}</span><span><strong>Early Market Linkages:</strong> Connect with reliable input suppliers, wholesalers, and retail trial partners.</span></li>
            <li><span class="chk">${ICONS.check}</span><span><strong>Mentor Pairing:</strong> Get matched with an experienced founder during your critical first 90 days.</span></li>
          </ul>
          <a href="#contact" class="btn btn--primary btn--sm">Request Startup Advisory</a>
        </div>
        <div class="journey-tool-card">
          <h4>Interactive Launch Readiness Checklist</h4>
          <p class="hint">Tick off each milestone — your progress auto-saves on this device.</p>
          <div id="launchChecklist" style="display:grid; gap:0.6rem; margin-bottom:1rem;">
            ${items.map((txt, idx) => `
              <label style="display:flex; align-items:flex-start; gap:0.65rem; background:var(--surface); padding:0.7rem 0.85rem; border-radius:10px; border:1px solid var(--border); cursor:pointer; font-size:0.87rem; color:var(--ink-700);">
                <input type="checkbox" data-chk-idx="${idx}" ${savedChecks[idx] ? 'checked' : ''} style="margin-top:3px; accent-color:var(--emerald-700);" />
                <span style="${savedChecks[idx] ? 'text-decoration:line-through; opacity:0.65;' : ''}">${escapeHtml(txt)}</span>
              </label>
            `).join('')}
          </div>
          <div>
            <div style="display:flex; justify-content:space-between; font-size:0.82rem; font-weight:700; margin-bottom:0.35rem; color:var(--emerald-950);">
              <span>Launch Readiness Score</span>
              <span id="launchPctText">0%</span>
            </div>
            <div class="hbar-track"><div class="hbar-fill" id="launchPctBar" style="width:0%; background:var(--emerald-700);"></div></div>
          </div>
        </div>
      `;
      const updateScore = () => {
        const checks = {};
        let done = 0;
        panel.querySelectorAll('[data-chk-idx]').forEach(cb => {
          checks[cb.dataset.chkIdx] = cb.checked;
          if (cb.checked) done++;
          const span = cb.nextElementSibling;
          span.style.textDecoration = cb.checked ? 'line-through' : 'none';
          span.style.opacity = cb.checked ? '0.65' : '1';
        });
        localStorage.setItem('bizbridge_launch_checks', JSON.stringify(checks));
        const pct = Math.round((done / items.length) * 100);
        $('launchPctText').textContent = `${pct}% (${done}/${items.length})`;
        $('launchPctBar').style.width = pct + '%';
      };
      panel.querySelectorAll('[data-chk-idx]').forEach(cb => cb.addEventListener('change', updateScore));
      updateScore();
    } else {
      panel.innerHTML = `
        <div>
          <span class="chip chip--amber">Stage 3 · Business Improvements</span>
          <h3 class="journey-panel-title">Optimize Performance, Scale Markets &amp; Track Impact</h3>
          <p style="color:var(--ink-500); margin:0;">Established enterprises grow fastest when decisions are backed by regular follow-up counselling, buyer feedback, M&amp;E scorecards, and clear financial dashboards.</p>
          <ul class="journey-checklist">
            <li><span class="chk">${ICONS.check}</span><span><strong>Business Follow-up &amp; Counselling:</strong> Monthly field reviews diagnosing cashflow leaks, stockouts, or pricing gaps.</span></li>
            <li><span class="chk">${ICONS.check}</span><span><strong>Monitoring &amp; Evaluation (M&amp;E):</strong> Track revenue growth, customer retention, defect rates, and employment impact.</span></li>
            <li><span class="chk">${ICONS.check}</span><span><strong>Value-Chain &amp; Channel Expansion:</strong> Upgrade packaging to win supermarket, hospitality, or export buyers.</span></li>
            <li><span class="chk">${ICONS.check}</span><span><strong>Strategic Mentoring:</strong> Quarterly growth planning with industry mentors and peer founder networks.</span></li>
          </ul>
          <a href="#dashboards" class="btn btn--primary btn--sm">Open Live M&amp;E Dashboards</a>
        </div>
        <div class="journey-tool-card">
          <h4>Quick Improvement Diagnostic</h4>
          <p class="hint">Estimate how much monthly profit could improve by strengthening key levers.</p>
          <div style="display:grid; gap:0.85rem;">
            <div class="form-group">
              <label for="diagSales">Current Monthly Revenue ($)</label>
              <input class="input" id="diagSales" type="number" min="100" value="4000" />
            </div>
            <div class="form-group">
              <label for="diagMargin">Current Gross Margin (%)</label>
              <input class="input" id="diagMargin" type="number" min="5" max="90" value="28" />
            </div>
            <div class="form-group">
              <label for="diagLift">Target Revenue Lift via Market Linkages (%): <strong id="diagLiftVal">18%</strong></label>
              <input id="diagLift" type="range" min="5" max="50" value="18" style="accent-color:var(--amber-500); width:100%;" />
            </div>
          </div>
          <div class="idea-result-box" id="diagOutput" style="margin-top:1rem;"></div>
        </div>
      `;
      const calcDiag = () => {
        const sales = Math.max(0, Number($('diagSales').value || 0));
        const margin = Math.max(0, Math.min(100, Number($('diagMargin').value || 0))) / 100;
        const lift = Number($('diagLift').value || 0) / 100;
        $('diagLiftVal').textContent = Math.round(lift * 100) + '%';
        const curProfit = sales * margin;
        const newSales = sales * (1 + lift);
        const improvedMargin = Math.min(0.92, margin + 0.04); // +4 pts operational efficiency
        const newProfit = newSales * improvedMargin;
        const gain = newProfit - curProfit;
        $('diagOutput').innerHTML = `
          <h5>Projected Monthly Uplift: <span style="color:var(--emerald-700);">+$${Math.round(gain).toLocaleString()}/mo</span></h5>
          <p>Combining buyer linkages (+${Math.round(lift * 100)}% sales) with a 4% cost/margin improvement raises annual gross profit by approximately <strong>$${Math.round(gain * 12).toLocaleString()}</strong>.</p>
          <div class="idea-tags">
            <span class="chip">New Rev: $${Math.round(newSales).toLocaleString()}</span>
            <span class="chip chip--amber">Target Margin: ${Math.round(improvedMargin * 100)}%</span>
          </div>
        `;
      };
      ['diagSales', 'diagMargin', 'diagLift'].forEach(id => $(id).addEventListener('input', calcDiag));
      calcDiag();
    }
  }

  /* ============================================================================
     Services Grid & Detail Modal
     ============================================================================ */
  function renderServices() {
    const grid = $('servicesGrid');
    const iconThemes = ['gold', 'teal', 'amber', 'terracotta', 'indigo', 'jade', 'plum'];
    grid.innerHTML = BizDB.SERVICES.map((svc, idx) => {
      const featured = idx === 0 ? 'service-card--featured' : '';
      const theme = iconThemes[idx % iconThemes.length];
      const relatedCount = STATE.media.filter(m => m.service === svc.name).length;
      return `
        <article class="service-card ${featured}" data-service-id="${svc.id}" tabindex="0" role="button">
          <div class="service-top">
            <div class="service-icon service-icon--${theme}">${ICONS[svc.icon] || ICONS.compass}</div>
            <span class="chip ${idx === 0 ? 'chip--dark' : ''}">${escapeHtml(svc.stageLabel)}</span>
          </div>
          <h3>${escapeHtml(svc.name)}</h3>
          <p>${escapeHtml(svc.short)}</p>
          <div class="service-footer">
            <span style="opacity:0.78;">${relatedCount} linked resource${relatedCount === 1 ? '' : 's'}</span>
            <span class="service-link">Explore service →</span>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('.service-card').forEach(card => {
      const open = () => openServiceModal(card.dataset.serviceId);
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
      });
    });
  }

  function openServiceModal(serviceId) {
    const svc = BizDB.SERVICES.find(s => s.id === serviceId);
    if (!svc) return;
    STATE.selectedServiceForModal = svc;
    $('serviceModalTitle').textContent = svc.name;
    const related = STATE.media.filter(m => m.service === svc.name);
    const pct = Math.round((svc.actual / svc.target) * 100);

    $('serviceModalBody').innerHTML = `
      <div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin-bottom:1rem;">
        <span class="chip">${escapeHtml(svc.stageLabel)}</span>
        <span class="chip chip--amber">${pct}% Annual Target Reached (${svc.actual}/${svc.target})</span>
      </div>
      <p style="margin:0 0 1.2rem; color:var(--ink-700); font-size:0.97rem; line-height:1.65;">${escapeHtml(svc.description)}</p>
      <h4 style="margin:0 0 0.65rem; font-size:0.95rem; color:var(--emerald-950);">What’s Included</h4>
      <ul class="journey-checklist" style="margin:0 0 1.35rem;">
        ${svc.deliverables.map(d => `<li><span class="chk">${ICONS.check}</span><span>${escapeHtml(d)}</span></li>`).join('')}
      </ul>
      ${related.length ? `
        <h4 style="margin:0 0 0.65rem; font-size:0.95rem; color:var(--emerald-950);">Related Media &amp; PDFs (${related.length})</h4>
        <div style="display:grid; gap:0.5rem;">
          ${related.slice(0, 4).map(m => `
            <div style="display:flex; align-items:center; justify-content:space-between; gap:0.75rem; padding:0.6rem 0.85rem; background:var(--bg-ivory); border:1px solid var(--border); border-radius:10px;">
              <div>
                <span class="chip chip--neutral" style="text-transform:uppercase; font-size:0.66rem; margin-right:0.4rem;">${escapeHtml(m.type)}</span>
                <strong style="font-size:0.88rem; color:var(--emerald-950);">${escapeHtml(m.title)}</strong>
              </div>
              <button class="btn btn--outline btn--sm" data-open-media="${m.id}" type="button">Open</button>
            </div>
          `).join('')}
        </div>
      ` : ''}
    `;

    $('serviceModalBody').querySelectorAll('[data-open-media]').forEach(btn => {
      btn.addEventListener('click', () => {
        closeModal('serviceModal');
        openMediaViewer(btn.dataset.openMedia);
      });
    });

    openModal('serviceModal');
  }

  /* ============================================================================
     Media & PDF Resource Hub (IndexedDB CRUD)
     ============================================================================ */
  function updateMediaCountsAndStorage() {
    const all = STATE.media.length;
    const photos = STATE.media.filter(m => m.type === 'photo').length;
    const videos = STATE.media.filter(m => m.type === 'video').length;
    const pdfs = STATE.media.filter(m => m.type === 'pdf').length;
    $('countAll').textContent = all;
    $('countPhoto').textContent = photos;
    $('countVideo').textContent = videos;
    $('countPdf').textContent = pdfs;

    const totalBytes = STATE.media.reduce((s, m) => s + (m.fileSize || 0), 0);
    $('storageSummary').textContent = `Local Vault: ${all} resource${all === 1 ? '' : 's'} · ${formatBytes(totalBytes)} uploaded data saved in IndexedDB`;
  }

  function renderMediaGrid() {
    updateMediaCountsAndStorage();
    const grid = $('mediaGrid');
    const q = STATE.mediaSearch.trim().toLowerCase();

    const filtered = STATE.media.filter(item => {
      if (STATE.mediaTypeFilter !== 'all' && item.type !== STATE.mediaTypeFilter) return false;
      if (STATE.mediaServiceFilter !== 'all' && item.service !== STATE.mediaServiceFilter) return false;
      if (q) {
        const hay = `${item.title} ${item.description} ${item.service} ${STAGE_LABELS[item.stage] || ''} ${item.fileName || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <h4 style="margin:0 0 0.4rem; color:var(--emerald-950);">No resources match your filter</h4>
          <p style="margin:0 0 1rem; font-size:0.9rem;">Upload a new photo, video, or PDF file, or clear your search filter.</p>
          <button class="btn btn--amber btn--sm" id="btnEmptyUpload" type="button">+ Upload New Resource</button>
        </div>
      `;
      const btn = $('btnEmptyUpload');
      if (btn) btn.addEventListener('click', () => openUploadModal());
      return;
    }

    // Revoke stale card blob URLs to prevent memory leaks across re-renders
    STATE.cardObjectUrls.forEach(u => URL.revokeObjectURL(u));
    STATE.cardObjectUrls = [];

    const makeCardBlobUrl = (blob) => {
      const u = URL.createObjectURL(blob);
      STATE.cardObjectUrls.push(u);
      return u;
    };

    grid.innerHTML = filtered.map(item => {
      let thumbHtml = '';
      if (item.type === 'photo') {
        const src = item.staticSrc ? item.staticSrc : (item.blob instanceof Blob ? makeCardBlobUrl(item.blob) : item.externalUrl || '');
        thumbHtml = `
          <img src="${escapeHtml(src)}" alt="${escapeHtml(item.title)}" loading="lazy" />
          <span class="media-type-badge">Photo</span>
        `;
      } else if (item.type === 'video') {
        const poster = item.posterSrc || 'assets/gallery-training.jpg';
        const isLocalVideo = item.blob instanceof Blob;
        thumbHtml = isLocalVideo
          ? `<video src="${makeCardBlobUrl(item.blob)}" muted preload="metadata"></video>`
          : `<img src="${escapeHtml(poster)}" alt="${escapeHtml(item.title)}" loading="lazy" />`;
        thumbHtml += `
          <div class="media-play-overlay"><span class="play-circle">${ICONS.play}</span></div>
          <span class="media-type-badge">${item.slides ? 'Briefing Deck' : 'Video'}</span>
          ${item.duration ? `<span class="media-duration-badge">${escapeHtml(item.duration)}</span>` : ''}
        `;
      } else {
        thumbHtml = `
          <div class="media-thumb--pdf">
            <div class="pdf-icon-sheet">PDF</div>
            <span style="font-size:0.78rem; opacity:0.86; max-width:90%; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(item.fileName || 'Document.pdf')}</span>
          </div>
          <span class="media-type-badge">PDF Guide</span>
        `;
      }

      return `
        <article class="media-card">
          <div class="media-thumb" data-view-id="${escapeHtml(item.id)}" role="button" tabindex="0" aria-label="Open ${escapeHtml(item.title)}">
            ${thumbHtml}
          </div>
          <div class="media-body">
            <div class="media-tags">
              <span class="chip">${escapeHtml(STAGE_LABELS[item.stage] || item.stage || 'General')}</span>
              ${item.service ? `<span class="chip chip--neutral">${escapeHtml(item.service)}</span>` : ''}
            </div>
            <h4>${escapeHtml(item.title)}</h4>
            <p>${escapeHtml(item.description || 'Uploaded consultation resource.')}</p>
            <div class="media-footer">
              <span>${escapeHtml(item.date || '')}${item.fileSize ? ' · ' + formatBytes(item.fileSize) : ''}</span>
              <div class="media-actions">
                <button class="btn btn--ghost btn--icon" data-view-id="${escapeHtml(item.id)}" title="Preview" type="button">${ICONS.eye}</button>
                ${item.blob instanceof Blob ? `<button class="btn btn--ghost btn--icon" data-dl-id="${escapeHtml(item.id)}" title="Download" type="button">${ICONS.download}</button>` : ''}
                <button class="btn btn--ghost btn--icon" data-del-id="${escapeHtml(item.id)}" title="Delete" type="button" style="color:var(--danger);">${ICONS.trash}</button>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-view-id]').forEach(el => {
      el.addEventListener('click', () => openMediaViewer(el.dataset.viewId));
    });
    grid.querySelectorAll('[data-dl-id]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        downloadMediaItem(el.dataset.dlId);
      });
    });
    grid.querySelectorAll('[data-del-id]').forEach(el => {
      el.addEventListener('click', async (e) => {
        e.stopPropagation();
        const item = STATE.media.find(m => m.id === el.dataset.delId);
        if (!item) return;
        if (confirm(`Delete "${item.title}" from the Resource Hub?`)) {
          await BizDB.remove('media', item.id);
          await loadAllData();
          renderMediaGrid();
          renderServices();
          updateHeroStats();
          toast('Resource removed.');
        }
      });
    });
  }

  function downloadMediaItem(id) {
    const item = STATE.media.find(m => m.id === id);
    if (!item || !(item.blob instanceof Blob)) return;
    const url = URL.createObjectURL(item.blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = item.fileName || `${item.title}.${item.type === 'pdf' ? 'pdf' : 'bin'}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function openMediaViewer(id) {
    const item = STATE.media.find(m => m.id === id);
    if (!item) return;

    $('viewerTitle').textContent = item.title;
    $('viewerMeta').textContent = `${item.service || 'General'} · ${STAGE_LABELS[item.stage] || ''} · ${item.date || ''}`;
    const body = $('viewerBody');
    const actions = $('viewerFooterActions');
    actions.innerHTML = '';

    if (item.type === 'photo') {
      const src = getMediaUrl(item);
      body.innerHTML = `
        <img class="viewer-photo" src="${escapeHtml(src)}" alt="${escapeHtml(item.title)}" />
        <p style="margin:1rem 0 0; color:var(--ink-700); font-size:0.93rem;">${escapeHtml(item.description || '')}</p>
      `;
      if (item.blob instanceof Blob) {
        const dl = document.createElement('button');
        dl.className = 'btn btn--primary btn--sm';
        dl.textContent = 'Download Photo';
        dl.onclick = () => downloadMediaItem(item.id);
        actions.appendChild(dl);
      }
    } else if (item.type === 'pdf') {
      const src = getMediaUrl(item);
      body.innerHTML = `
        <iframe class="viewer-pdf" src="${escapeHtml(src)}" title="${escapeHtml(item.title)}"></iframe>
        <p style="margin:0.8rem 0 0; color:var(--ink-500); font-size:0.84rem;">${escapeHtml(item.description || '')} — If your browser blocks inline PDF preview, use <strong>Open in New Tab</strong> or <strong>Download PDF</strong> below.</p>
      `;
      const openTab = document.createElement('a');
      openTab.className = 'btn btn--outline btn--sm';
      openTab.href = src;
      openTab.target = '_blank';
      openTab.rel = 'noopener';
      openTab.textContent = 'Open in New Tab';
      actions.appendChild(openTab);

      if (item.blob instanceof Blob) {
        const dl = document.createElement('button');
        dl.className = 'btn btn--primary btn--sm';
        dl.textContent = 'Download PDF';
        dl.onclick = () => downloadMediaItem(item.id);
        actions.appendChild(dl);
      }
    } else if (item.type === 'video') {
      if (item.slides && item.slides.length) {
        // Built-in interactive slide briefing player
        let slideIdx = 0;
        const renderSlide = () => {
          const sl = item.slides[slideIdx];
          body.innerHTML = `
            <div class="deck-player">
              <div>
                <span class="deck-slide-num">Briefing Slide ${slideIdx + 1} of ${item.slides.length} · ${escapeHtml(item.duration || '')}</span>
                <div class="deck-slide-content">
                  <h4>${escapeHtml(sl.heading)}</h4>
                  <p>${escapeHtml(sl.body)}</p>
                </div>
              </div>
              <div class="deck-controls">
                <button class="btn btn--outline-light btn--sm" id="deckPrev" ${slideIdx === 0 ? 'disabled style="opacity:0.4;"' : ''} type="button">← Previous</button>
                <span style="font-size:0.82rem; color:rgba(255,255,255,0.68);">Built-in Interactive Sample Briefing</span>
                <button class="btn btn--amber btn--sm" id="deckNext" type="button">${slideIdx === item.slides.length - 1 ? 'Replay ↻' : 'Next Slide →'}</button>
              </div>
            </div>
            <p style="margin:0.9rem 0 0; color:var(--ink-500); font-size:0.86rem;">${escapeHtml(item.description || '')}</p>
          `;
          $('deckPrev').onclick = () => { if (slideIdx > 0) { slideIdx--; renderSlide(); } };
          $('deckNext').onclick = () => { slideIdx = slideIdx < item.slides.length - 1 ? slideIdx + 1 : 0; renderSlide(); };
        };
        renderSlide();
      } else if (item.blob instanceof Blob) {
        const src = getMediaUrl(item);
        body.innerHTML = `
          <video class="viewer-video" src="${escapeHtml(src)}" controls autoplay playsinline></video>
          <p style="margin:0.9rem 0 0; color:var(--ink-700); font-size:0.92rem;">${escapeHtml(item.description || '')}</p>
        `;
        const dl = document.createElement('button');
        dl.className = 'btn btn--primary btn--sm';
        dl.textContent = 'Download Video';
        dl.onclick = () => downloadMediaItem(item.id);
        actions.appendChild(dl);
      } else if (item.externalUrl) {
        const embed = parseEmbedVideoUrl(item.externalUrl);
        if (embed) {
          body.innerHTML = `
            <iframe class="viewer-pdf" style="height:440px; border:none;" src="${escapeHtml(embed)}" allowfullscreen></iframe>
            <p style="margin:0.8rem 0 0; color:var(--ink-700); font-size:0.9rem;">${escapeHtml(item.description || '')}</p>
          `;
        } else {
          body.innerHTML = `
            <video class="viewer-video" src="${escapeHtml(item.externalUrl)}" controls></video>
            <p style="margin:0.8rem 0 0; color:var(--ink-700); font-size:0.9rem;">${escapeHtml(item.description || '')}</p>
          `;
        }
      }
    }

    const closeBtn = document.createElement('button');
    closeBtn.className = 'btn btn--outline btn--sm';
    closeBtn.textContent = 'Close';
    closeBtn.onclick = () => closeModal('viewerModal');
    actions.appendChild(closeBtn);

    openModal('viewerModal');
  }

  /* ============================================================================
     Upload Modal Logic
     ============================================================================ */
  function syncUploadTypeUi(type) {
    const fileInput = $('upFileInput');
    const hint = $('upAcceptHint');
    const urlGroup = $('upVideoUrlGroup');
    if (type === 'photo') {
      fileInput.accept = 'image/*';
      hint.textContent = 'Supports JPG, PNG, WebP, GIF images';
      urlGroup.style.display = 'none';
    } else if (type === 'video') {
      fileInput.accept = 'video/*';
      hint.textContent = 'Supports MP4, WebM, OGG videos — or paste a YouTube/Vimeo link below';
      urlGroup.style.display = 'flex';
    } else {
      fileInput.accept = 'application/pdf,.pdf';
      hint.textContent = 'Supports PDF documents (.pdf)';
      urlGroup.style.display = 'none';
    }
  }

  function openUploadModal(presetType = null, prefillFile = null) {
    $('uploadForm').reset();
    STATE.selectedUploadFile = null;
    $('upFileChosen').innerHTML = '';
    $('upDate').value = new Date().toISOString().split('T')[0];

    let type = presetType || 'photo';
    if (prefillFile) {
      if (prefillFile.type.startsWith('image/')) type = 'photo';
      else if (prefillFile.type.startsWith('video/')) type = 'video';
      else if (prefillFile.type === 'application/pdf' || prefillFile.name.toLowerCase().endsWith('.pdf')) type = 'pdf';
      STATE.selectedUploadFile = prefillFile;
      $('upTitle').value = prefillFile.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ');
      $('upFileChosen').innerHTML = `<span class="upload-preview-chip">✓ ${escapeHtml(prefillFile.name)} (${formatBytes(prefillFile.size)})</span>`;
    }

    $('upType').value = type;
    syncUploadTypeUi(type);
    openModal('uploadModal');
  }

  async function handleUploadSubmit(e) {
    e.preventDefault();
    const type = $('upType').value;
    const title = $('upTitle').value.trim();
    const externalUrl = $('upExternalUrl').value.trim();
    const file = STATE.selectedUploadFile;

    if (!title) {
      toast('Please enter a title for your upload.', true);
      return;
    }

    if (!file && !(type === 'video' && externalUrl)) {
      toast(type === 'video' ? 'Select a video file or paste a YouTube/Vimeo link.' : 'Please choose a file to upload.', true);
      return;
    }

    const record = {
      id: 'res-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      type,
      title,
      description: $('upDesc').value.trim(),
      service: $('upService').value,
      stage: $('upStage').value,
      date: $('upDate').value || new Date().toISOString().split('T')[0],
      fileName: file ? file.name : (externalUrl ? 'External Link' : title),
      mimeType: file ? file.type : (type === 'video' ? 'video/external' : ''),
      fileSize: file ? file.size : 0,
      blob: file || null,
      externalUrl: (!file && externalUrl) ? externalUrl : null,
      createdAt: Date.now()
    };

    try {
      await BizDB.put('media', record);
      await loadAllData();
      renderMediaGrid();
      renderServices();
      updateHeroStats();
      closeModal('uploadModal');
      toast(`Uploaded "${title}" to the ${type.toUpperCase()} hub!`);
      // Switch media tab so user sees their upload immediately
      STATE.mediaTypeFilter = 'all';
      document.querySelectorAll('.filter-tab').forEach(t => t.classList.toggle('active', t.dataset.mediaType === 'all'));
      renderMediaGrid();
    } catch (err) {
      console.error(err);
      toast('Could not save file — browser storage quota may be full.', true);
    }
  }

  /* ============================================================================
     Analytics Dashboards + CSV/JSON Upload & Export + External Embeds
     ============================================================================ */
  function populateSectorFilter() {
    const sectors = [...new Set(STATE.records.map(r => r.sector).filter(Boolean))].sort();
    const sel = $('dashSectorFilter');
    const prev = sel.value || 'all';
    sel.innerHTML = '<option value="all">All Sectors</option>' +
      sectors.map(s => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join('');
    sel.value = sectors.includes(prev) ? prev : 'all';
  }

  function getFilteredRecords() {
    const q = STATE.dashTableSearch.trim().toLowerCase();
    return STATE.records.filter(r => {
      if (STATE.dashStageFilter !== 'all' && r.stage !== STATE.dashStageFilter) return false;
      if (STATE.dashSectorFilter !== 'all' && r.sector !== STATE.dashSectorFilter) return false;
      if (STATE.dashStatusFilter !== 'all' && r.status !== STATE.dashStatusFilter) return false;
      if (q) {
        const hay = `${r.businessName} ${r.sector} ${r.service} ${r.status} ${r.month}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderDashboards() {
    populateSectorFilter();
    const rows = getFilteredRecords();

    // KPIs
    const total = rows.length;
    const completed = rows.filter(r => r.status === 'Completed').length;
    const avgGrowth = total ? (rows.reduce((s, r) => s + Number(r.revenueGrowth || 0), 0) / total) : 0;
    const totalLinkage = rows.reduce((s, r) => s + Number(r.linkageValue || 0), 0);
    const totalTrainees = rows.reduce((s, r) => s + Number(r.trainees || 0), 0);

    $('kpiTotalBusinesses').textContent = total;
    $('kpiCompletedNote').textContent = `${completed} completed milestone${completed === 1 ? '' : 's'}`;
    $('kpiAvgGrowth').textContent = (avgGrowth >= 0 ? '+' : '') + avgGrowth.toFixed(1) + '%';
    $('kpiLinkageValue').textContent = '$' + totalLinkage.toLocaleString();
    $('kpiTrainees').textContent = totalTrainees.toLocaleString();

    // Monthly Combo Chart
    const byMonth = {};
    rows.forEach(r => {
      const m = r.month || 'Dec';
      if (!byMonth[m]) byMonth[m] = { month: m, sumGrowth: 0, count: 0, totalLinkage: 0 };
      byMonth[m].sumGrowth += Number(r.revenueGrowth || 0);
      byMonth[m].totalLinkage += Number(r.linkageValue || 0);
      byMonth[m].count++;
    });
    const monthlyArr = Object.values(byMonth)
      .map(m => ({ ...m, avgGrowth: m.sumGrowth / m.count }))
      .sort((a, b) => {
        const order = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
        return order.indexOf(a.month) - order.indexOf(b.month);
      });
    BizCharts.renderMonthlyCombo($('chartMonthly'), monthlyArr);

    // Stage Donut
    const stages = [
      { label: 'Idea Generation', value: rows.filter(r => r.stage === 'idea').length, color: '#D98A2B' },
      { label: 'Business Starting', value: rows.filter(r => r.stage === 'starting').length, color: '#197A63' },
      { label: 'Business Improvements', value: rows.filter(r => r.stage === 'improvement').length, color: '#0F3D34' }
    ];
    BizCharts.renderStageDonut($('chartStageDonut'), stages);

    // Service M&E Target Bars
    BizCharts.renderServiceTargets($('chartTargets'), BizDB.SERVICES.map(s => {
      const liveExtra = Math.max(0, rows.filter(r => r.service === s.name).length - 2);
      return { name: s.name, metricLabel: s.metricLabel, target: s.target, actual: s.actual + liveExtra };
    }));

    // Top Sectors Bar Chart
    const bySector = {};
    rows.forEach(r => {
      const sec = r.sector || 'Other';
      if (!bySector[sec]) bySector[sec] = { label: sec, value: 0, sumGrowth: 0, trainees: 0, count: 0 };
      bySector[sec].value += Number(r.linkageValue || 0);
      bySector[sec].sumGrowth += Number(r.revenueGrowth || 0);
      bySector[sec].trainees += Number(r.trainees || 0);
      bySector[sec].count++;
    });
    const sectorArr = Object.values(bySector)
      .map(s => ({ ...s, avgGrowth: s.sumGrowth / s.count }))
      .sort((a, b) => b.value - a.value);
    BizCharts.renderSectorBars($('chartSectors'), sectorArr);

    // Table
    $('tableCountNote').textContent = `${rows.length} record${rows.length === 1 ? '' : 's'}`;
    const tbody = $('dashTableBody');
    if (rows.length === 0) {
      tbody.innerHTML = '<tr><td colspan="10" style="text-align:center; padding:2rem; color:var(--ink-400);">No records match the current filters.</td></tr>';
    } else {
      tbody.innerHTML = rows.map(r => {
        const statusClass = r.status === 'Completed' ? 'chip' : r.status === 'Active' ? 'chip chip--amber' : 'chip chip--neutral';
        return `
          <tr>
            <td><strong>${escapeHtml(r.businessName)}</strong></td>
            <td>${escapeHtml(r.sector)}</td>
            <td>${escapeHtml(STAGE_LABELS[r.stage] || r.stage)}</td>
            <td>${escapeHtml(r.service)}</td>
            <td>${escapeHtml(r.month)}</td>
            <td style="font-weight:700; color:var(--emerald-700);">+${Number(r.revenueGrowth || 0)}%</td>
            <td>$${Number(r.linkageValue || 0).toLocaleString()}</td>
            <td>${Number(r.trainees || 0)}</td>
            <td><span class="${statusClass}">${escapeHtml(r.status)}</span></td>
            <td><button class="btn btn--ghost btn--icon" data-del-rec="${escapeHtml(r.id)}" title="Delete row" type="button" style="color:var(--danger);">${ICONS.trash}</button></td>
          </tr>
        `;
      }).join('');
      tbody.querySelectorAll('[data-del-rec]').forEach(btn => {
        btn.addEventListener('click', async () => {
          await BizDB.remove('records', btn.dataset.delRec);
          await loadAllData();
          renderDashboards();
          updateHeroStats();
          toast('Record deleted.');
        });
      });
    }

    renderEmbeddedDashboards();
  }

  function renderEmbeddedDashboards() {
    const wrap = $('embeddedDashboardsWrap');
    const grid = $('embeddedDashboardsGrid');
    if (STATE.dashboards.length === 0) {
      wrap.style.display = 'none';
      return;
    }
    wrap.style.display = 'block';
    grid.innerHTML = STATE.dashboards.map(d => `
      <div class="embed-card">
        <div class="embed-card-head">
          <div>
            <strong style="color:var(--emerald-950); font-size:0.95rem;">${escapeHtml(d.title)}</strong>
            <div style="font-size:0.78rem; color:var(--ink-500);">${escapeHtml(d.note || '')}</div>
          </div>
          <div style="display:flex; gap:0.3rem;">
            <a class="btn btn--outline btn--sm" href="${escapeHtml(d.url)}" target="_blank" rel="noopener">Open ↗</a>
            <button class="btn btn--ghost btn--icon" data-del-embed="${escapeHtml(d.id)}" type="button" style="color:var(--danger);">${ICONS.trash}</button>
          </div>
        </div>
        <iframe src="${escapeHtml(d.url)}" loading="lazy" title="${escapeHtml(d.title)}"></iframe>
      </div>
    `).join('');

    grid.querySelectorAll('[data-del-embed]').forEach(btn => {
      btn.addEventListener('click', async () => {
        await BizDB.remove('dashboards', btn.dataset.delEmbed);
        await loadAllData();
        renderEmbeddedDashboards();
        toast('Embedded dashboard removed.');
      });
    });
  }

  function parseCsvLine(line) {
    const out = [];
    let cur = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (inQuotes) {
        if (ch === '"' && line[i + 1] === '"') {
          cur += '"';
          i++;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          cur += ch;
        }
      } else {
        if (ch === '"') inQuotes = true;
        else if (ch === ',') { out.push(cur.trim()); cur = ''; }
        else cur += ch;
      }
    }
    out.push(cur.trim());
    return out;
  }

  function parseCsv(text) {
    const lines = text.trim().split(/\r?\n/).filter(Boolean);
    if (lines.length < 2) return [];
    const headers = parseCsvLine(lines[0]).map(h => h.toLowerCase());
    return lines.slice(1).map((line, i) => {
      const vals = parseCsvLine(line);
      const get = (...keys) => {
        for (const k of keys) {
          const idx = headers.findIndex(h => h.includes(k));
          if (idx >= 0 && vals[idx] !== undefined) return vals[idx];
        }
        return '';
      };
      const stageRaw = get('stage').toLowerCase();
      const stage = stageRaw.includes('idea') ? 'idea' : stageRaw.includes('improv') ? 'improvement' : 'starting';
      return {
        id: 'csv-' + Date.now() + '-' + i,
        businessName: get('business', 'name') || `Imported Enterprise ${i + 1}`,
        sector: get('sector', 'industry') || 'Agri-Business',
        stage,
        service: get('service') || 'Market Linkages',
        month: get('month') || 'Dec',
        revenueGrowth: parseFloat(get('growth', 'revenue')) || 0,
        linkageValue: parseFloat(get('linkage', 'value', 'sales')) || 0,
        trainees: parseInt(get('trainee', 'people', 'staff'), 10) || 0,
        status: get('status') || 'Active',
        createdAt: Date.now()
      };
    });
  }

  function downloadCsvFile(filename, rows) {
    const header = ['BusinessName', 'Sector', 'Stage', 'Service', 'Month', 'RevenueGrowthPct', 'LinkageValueUSD', 'Trainees', 'Status'];
    const csvLines = [header.join(',')];
    rows.forEach(r => {
      csvLines.push([
        `"${String(r.businessName || '').replace(/"/g, '""')}"`,
        `"${String(r.sector || '').replace(/"/g, '""')}"`,
        r.stage || 'starting',
        `"${String(r.service || '').replace(/"/g, '""')}"`,
        r.month || 'Dec',
        r.revenueGrowth || 0,
        r.linkageValue || 0,
        r.trainees || 0,
        r.status || 'Active'
      ].join(','));
    });
    const blob = new Blob([csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /* ============================================================================
     Business Model Canvas Auto-Save Builder
     ============================================================================ */
  const BMC_FIELDS = ['partners', 'activities', 'value', 'relationships', 'segments', 'resources', 'channels', 'costs', 'revenue'];

  function initBmc() {
    const saved = JSON.parse(localStorage.getItem('bizbridge_bmc_v1') || '{}');
    BMC_FIELDS.forEach(f => {
      const el = $('bmc-' + f);
      if (!el) return;
      if (saved[f]) el.value = saved[f];
      el.addEventListener('input', () => {
        const cur = {};
        BMC_FIELDS.forEach(k => { cur[k] = $('bmc-' + k).value; });
        localStorage.setItem('bizbridge_bmc_v1', JSON.stringify(cur));
        $('bmcSavedStatus').textContent = 'Saved locally at ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      });
    });

    $('btnLoadSampleBmc').addEventListener('click', () => {
      const sample = {
        partners: '• Local smallholder spice growers\n• Food safety lab & packaging printer\n• Regional supermarket buyers',
        activities: '• Sourcing & grading dried spices\n• Hygienic grinding & pouch packing\n• Buyer outreach & quality audits',
        value: '• Single-origin, chemical-free spices with batch traceability\n• Consistent retail-ready pouches with 18-month shelf life',
        relationships: '• WhatsApp restock reminders for retailers\n• Quarterly quality feedback visits',
        segments: '• Urban grocery shoppers & families\n• Regional supermarkets & hotel kitchens\n• Gift box buyers',
        resources: '• Processing equipment & moisture tester\n• Trusted grower network\n• Clean brand identity & label certification',
        channels: '• Wholesale B2B distribution\n• Community retail hubs\n• Direct online / WhatsApp ordering',
        costs: '• Raw spice procurement (52%)\n• Packaging & labeling (16%)\n• Transport, labor & utilities (18%)',
        revenue: '• Retail pouch sales (60%)\n• Wholesale bulk contracts (30%)\n• Curated seasonal gift boxes (10%)'
      };
      BMC_FIELDS.forEach(k => { $('bmc-' + k).value = sample[k]; });
      localStorage.setItem('bizbridge_bmc_v1', JSON.stringify(sample));
      toast('Example Business Model Canvas loaded!');
    });

    $('btnClearBmc').addEventListener('click', () => {
      if (confirm('Clear all 9 Business Model Canvas blocks?')) {
        BMC_FIELDS.forEach(k => { $('bmc-' + k).value = ''; });
        localStorage.removeItem('bizbridge_bmc_v1');
        toast('Canvas cleared.');
      }
    });

    $('btnPrintBmc').addEventListener('click', () => window.print());
  }

  /* ============================================================================
     Consultation Inquiries Drawer
     ============================================================================ */
  function renderInquiriesModal() {
    const body = $('inquiriesListBody');
    if (STATE.inquiries.length === 0) {
      body.innerHTML = '<div class="empty-state" style="padding:2.5rem;">No consultation requests saved yet. Use the "Consult Us" form at the bottom of the page to submit a request.</div>';
    } else {
      body.innerHTML = `
        <div style="display:grid; gap:0.85rem;">
          ${STATE.inquiries.map(inq => `
            <div style="background:var(--bg-ivory); border:1px solid var(--border); border-radius:14px; padding:1.1rem 1.25rem;">
              <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.75rem; flex-wrap:wrap;">
                <div>
                  <strong style="color:var(--emerald-950); font-size:1rem;">${escapeHtml(inq.name)}</strong>
                  ${inq.businessName ? `<span style="color:var(--ink-500); font-size:0.88rem;"> · ${escapeHtml(inq.businessName)}</span>` : ''}
                  <div style="font-size:0.82rem; color:var(--ink-500); margin-top:2px;">${escapeHtml(inq.contact)} · ${new Date(inq.createdAt).toLocaleString()}</div>
                </div>
                <div style="display:flex; gap:0.4rem; align-items:center;">
                  <span class="chip">${escapeHtml(inq.stage)}</span>
                  <span class="chip chip--amber">${escapeHtml(inq.service)}</span>
                  <button class="btn btn--ghost btn--icon" data-del-inq="${escapeHtml(inq.id)}" type="button" style="color:var(--danger);">${ICONS.trash}</button>
                </div>
              </div>
              <p style="margin:0.7rem 0 0; font-size:0.9rem; color:var(--ink-700);">${escapeHtml(inq.message)}</p>
            </div>
          `).join('')}
        </div>
      `;
      body.querySelectorAll('[data-del-inq]').forEach(btn => {
        btn.addEventListener('click', async () => {
          await BizDB.remove('inquiries', btn.dataset.delInq);
          await loadAllData();
          updateHeroStats();
          renderInquiriesModal();
          toast('Inquiry deleted.');
        });
      });
    }
    openModal('inquiriesModal');
  }

  /* ============================================================================
     Event Binding & Boot
     ============================================================================ */
  function bindEvents() {
    // Scroll shadow on navbar
    window.addEventListener('scroll', () => {
      $('navbar').classList.toggle('scrolled', window.scrollY > 18);
    }, { passive: true });

    // Mobile menu
    $('mobileToggle').addEventListener('click', () => {
      $('navLinks').classList.toggle('open');
    });
    $('navLinks').querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => $('navLinks').classList.remove('open'));
    });

    // Journey tabs & quick pillar cards
    document.querySelectorAll('.journey-tab').forEach(tab => {
      tab.addEventListener('click', () => renderJourneyPanel(tab.dataset.stage));
    });
    document.querySelectorAll('[data-jump-stage]').forEach(el => {
      el.addEventListener('click', () => {
        renderJourneyPanel(el.dataset.jumpStage);
        $('journey').scrollIntoView({ behavior: 'smooth' });
      });
    });

    // Media upload buttons
    $('btnNavUpload').addEventListener('click', () => openUploadModal());
    $('btnOpenUploadModal').addEventListener('click', () => openUploadModal());
    document.querySelectorAll('[data-quick-upload]').forEach(btn => {
      btn.addEventListener('click', () => openUploadModal(btn.dataset.quickUpload));
    });

    // Inline drag & drop zone
    const inlineDrop = $('inlineDropzone');
    ['dragenter', 'dragover'].forEach(ev => inlineDrop.addEventListener(ev, (e) => {
      e.preventDefault();
      inlineDrop.classList.add('dragover');
    }));
    ['dragleave', 'drop'].forEach(ev => inlineDrop.addEventListener(ev, (e) => {
      e.preventDefault();
      inlineDrop.classList.remove('dragover');
    }));
    inlineDrop.addEventListener('drop', (e) => {
      const f = e.dataTransfer?.files?.[0];
      if (f) openUploadModal(null, f);
    });

    // Modal upload controls
    $('upType').addEventListener('change', (e) => syncUploadTypeUi(e.target.value));
    const modalDrop = $('modalDropArea');
    modalDrop.addEventListener('click', () => $('upFileInput').click());
    ['dragenter', 'dragover'].forEach(ev => modalDrop.addEventListener(ev, (e) => {
      e.preventDefault();
      modalDrop.classList.add('dragover');
    }));
    ['dragleave', 'drop'].forEach(ev => modalDrop.addEventListener(ev, (e) => {
      e.preventDefault();
      modalDrop.classList.remove('dragover');
    }));
    modalDrop.addEventListener('drop', (e) => {
      const f = e.dataTransfer?.files?.[0];
      if (f) setModalChosenFile(f);
    });
    $('upFileInput').addEventListener('change', (e) => {
      const f = e.target.files?.[0];
      if (f) setModalChosenFile(f);
    });

    function setModalChosenFile(f) {
      STATE.selectedUploadFile = f;
      if (!$('upTitle').value.trim()) {
        $('upTitle').value = f.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ');
      }
      $('upFileChosen').innerHTML = `<span class="upload-preview-chip">✓ ${escapeHtml(f.name)} (${formatBytes(f.size)})</span>`;
    }

    $('uploadForm').addEventListener('submit', handleUploadSubmit);

    // Media filters & search
    document.querySelectorAll('.filter-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        STATE.mediaTypeFilter = tab.dataset.mediaType;
        document.querySelectorAll('.filter-tab').forEach(t => t.classList.toggle('active', t === tab));
        renderMediaGrid();
      });
    });
    $('mediaServiceFilter').addEventListener('change', (e) => {
      STATE.mediaServiceFilter = e.target.value;
      renderMediaGrid();
    });
    $('mediaSearchInput').addEventListener('input', (e) => {
      STATE.mediaSearch = e.target.value;
      renderMediaGrid();
    });

    // Restore Demo Samples
    $('btnResetDemo').addEventListener('click', async () => {
      if (confirm('Restore default demo photos, videos, PDFs, and sample dashboard records? This clears custom uploaded files.')) {
        await BizDB.resetDemoData();
        await loadAllData();
        renderMediaGrid();
        renderServices();
        renderDashboards();
        updateHeroStats();
        toast('Demo samples restored.');
      }
    });

    // Dashboard filters & tools
    $('dashStageFilter').addEventListener('change', (e) => { STATE.dashStageFilter = e.target.value; renderDashboards(); });
    $('dashSectorFilter').addEventListener('change', (e) => { STATE.dashSectorFilter = e.target.value; renderDashboards(); });
    $('dashStatusFilter').addEventListener('change', (e) => { STATE.dashStatusFilter = e.target.value; renderDashboards(); });
    $('dashTableSearch').addEventListener('input', (e) => { STATE.dashTableSearch = e.target.value; renderDashboards(); });

    $('btnAddRecord').addEventListener('click', () => openModal('recordModal'));
    $('recordForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      await BizDB.put('records', {
        id: 'rec-' + Date.now(),
        businessName: $('recBusiness').value.trim(),
        sector: $('recSector').value.trim(),
        stage: $('recStage').value,
        service: $('recService').value,
        month: $('recMonth').value,
        status: $('recStatus').value,
        revenueGrowth: Number($('recGrowth').value || 0),
        linkageValue: Number($('recLinkage').value || 0),
        trainees: Number($('recTrainees').value || 0),
        createdAt: Date.now()
      });
      $('recordForm').reset();
      closeModal('recordModal');
      await loadAllData();
      renderDashboards();
      updateHeroStats();
      toast('New business record added to dashboard!');
    });

    $('btnDownloadCsvTemplate').addEventListener('click', () => {
      downloadCsvFile('BIZ_WIN_IDEAS_Dashboard_Template.csv', [
        { businessName: 'Highland Honey Co.', sector: 'Agri-Business', stage: 'improvement', service: 'Market Linkages', month: 'Dec', revenueGrowth: 36, linkageValue: 5400, trainees: 7, status: 'Completed' },
        { businessName: 'EcoCraft Bags', sector: 'Crafts & Retail', stage: 'starting', service: 'Training & Development', month: 'Dec', revenueGrowth: 24, linkageValue: 2800, trainees: 5, status: 'Active' }
      ]);
      toast('Sample CSV template downloaded!');
    });

    $('btnExportCsv').addEventListener('click', () => {
      downloadCsvFile('BIZ_WIN_IDEAS_Portfolio_Export.csv', getFilteredRecords());
      toast('Filtered dashboard data exported as CSV.');
    });

    $('btnUploadCsv').addEventListener('click', () => $('csvUploadInput').click());
    $('csvUploadInput').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        let imported = [];
        if (file.name.toLowerCase().endsWith('.json')) {
          const parsed = JSON.parse(text);
          imported = (Array.isArray(parsed) ? parsed : [parsed]).map((r, i) => ({
            id: 'json-' + Date.now() + '-' + i,
            businessName: r.businessName || r.name || `Enterprise ${i + 1}`,
            sector: r.sector || 'Services',
            stage: r.stage || 'starting',
            service: r.service || 'Market Linkages',
            month: r.month || 'Dec',
            revenueGrowth: Number(r.revenueGrowth || 0),
            linkageValue: Number(r.linkageValue || 0),
            trainees: Number(r.trainees || 0),
            status: r.status || 'Active',
            createdAt: Date.now()
          }));
        } else {
          imported = parseCsv(text);
        }
        if (imported.length === 0) {
          toast('No valid rows found in that file.', true);
          return;
        }
        for (const rec of imported) {
          await BizDB.put('records', rec);
        }
        await loadAllData();
        renderDashboards();
        updateHeroStats();
        toast(`Imported ${imported.length} dashboard record${imported.length === 1 ? '' : 's'}!`);
      } catch (err) {
        console.error(err);
        toast('Could not parse file. Check CSV/JSON format.', true);
      } finally {
        e.target.value = '';
      }
    });

    $('btnAddEmbedDashboard').addEventListener('click', () => openModal('embedModal'));
    $('embedForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      await BizDB.put('dashboards', {
        id: 'emb-' + Date.now(),
        title: $('embedTitle').value.trim(),
        url: $('embedUrl').value.trim(),
        note: $('embedNote').value.trim(),
        createdAt: Date.now()
      });
      $('embedForm').reset();
      closeModal('embedModal');
      await loadAllData();
      renderEmbeddedDashboards();
      toast('External dashboard embedded!');
    });

    // Service modal -> request this service
    $('btnRequestThisService').addEventListener('click', () => {
      const svc = STATE.selectedServiceForModal;
      closeModal('serviceModal');
      if (svc) $('reqService').value = svc.name;
      $('contact').scrollIntoView({ behavior: 'smooth' });
      $('reqName').focus();
    });

    // Contact form
    $('contactForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      await BizDB.put('inquiries', {
        id: 'inq-' + Date.now(),
        name: $('reqName').value.trim(),
        contact: $('reqEmail').value.trim(),
        businessName: $('reqBusiness').value.trim(),
        stage: $('reqStage').value,
        service: $('reqService').value,
        message: $('reqMessage').value.trim(),
        createdAt: Date.now()
      });
      $('contactForm').reset();
      await loadAllData();
      updateHeroStats();
      toast('Consultation request saved! View it anytime in Inquiries.');
    });

    // Inquiries modal
    $('btnOpenInquiries').addEventListener('click', renderInquiriesModal);

    // Generic modal close buttons & backdrop click
    document.querySelectorAll('[data-close-modal]').forEach(btn => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll('.modal-backdrop').forEach(bd => {
      bd.addEventListener('click', (e) => {
        if (e.target === bd) closeModal(bd.id);
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop.open').forEach(m => closeModal(m.id));
      }
    });
  }

  async function boot() {
    populateServiceSelects();
    await BizDB.initAndSeed();
    await loadAllData();
    bindEvents();
    renderJourneyPanel('idea');
    renderServices();
    renderMediaGrid();
    renderDashboards();
    initBmc();
    initProfileSection();
    initOrgDirectory();
    updateHeroStats();

    // Launch Three.js creative 3D scenes & card perspective tilt
    if (window.BizThree) {
      BizThree.initHeroConstellation();
      BizThree.initEcosystem3D(
        (serviceId) => openServiceModal(serviceId),
        (stage) => {
          renderJourneyPanel(stage);
          $('journey').scrollIntoView({ behavior: 'smooth' });
        }
      );
      BizThree.initCard3DTilt();
    }

    // Launch Sri Lankan MSME Promotional Video Player & WebM Exporter
    if (window.BizPromoVideo) {
      BizPromoVideo.init();
    }

    // Launch Financial Literacy Trainings (7 Modules), Simple Toolkits & Sri Lanka District Map
    if (window.BizToolkitsAndMap) {
      BizToolkitsAndMap.init();
    }
    $('btnTopAddProject')?.addEventListener('click', () => openModal('projectModal'));

    // Click any branded poster to preview large in viewer modal
    document.querySelectorAll('[data-preview-branded]').forEach(img => {
      img.addEventListener('click', () => {
        const title = img.dataset.previewBranded;
        $('viewerTitle').textContent = 'BIZ WIN IDEAS — ' + title;
        $('viewerMeta').textContent = 'Branded Promotional Poster · 1280×720 HD JPG · +94 77 913 9766';
        $('viewerBody').innerHTML = `<img class="viewer-photo" src="${escapeHtml(img.getAttribute('src'))}" alt="${escapeHtml(title)}" />`;
        const actions = $('viewerFooterActions');
        actions.innerHTML = '';
        const dl = document.createElement('a');
        dl.className = 'btn btn--amber btn--sm';
        dl.href = img.getAttribute('src');
        dl.download = img.getAttribute('src').split('/').pop();
        dl.textContent = '⬇ Download Poster';
        actions.appendChild(dl);
        const cls = document.createElement('button');
        cls.className = 'btn btn--outline btn--sm';
        cls.textContent = 'Close';
        cls.onclick = () => closeModal('viewerModal');
        actions.appendChild(cls);
        openModal('viewerModal');
      });
    });
  }

  document.addEventListener('DOMContentLoaded', boot);
})();
