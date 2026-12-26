/**
 * BIZ WIN IDEAS IndexedDB Persistence & Seed Data Layer
 * Stores uploaded Photos, Videos, PDFs (real Blobs), Dashboard Records,
 * Custom Embedded Dashboards, and Consultation Inquiries locally in the browser.
 */

const BizDB = (() => {
  const DB_NAME = 'BizBridgeDB';
  const DB_VERSION = 1;
  let dbInstance = null;

  const SERVICES = [
    {
      id: 'market-linkages',
      name: 'Market Linkages',
      short: 'Connect with buyers, wholesalers, supply chains & digital channels.',
      stage: 'starting',
      stageLabel: 'Starting & Growth',
      icon: 'link',
      description: 'We bridge the gap between small businesses, producers, and profitable markets through curated buyer-seller forums, trade fairs, wholesale onboarding, and digital marketplace integration.',
      deliverables: [
        'Verified buyer & distributor directories',
        'B2B matchmaking & pitch readiness support',
        'Packaging, grading & contract negotiation advice',
        'E-commerce & digital sales channel onboarding'
      ],
      metricLabel: 'Active Linkages',
      target: 65,
      actual: 58
    },
    {
      id: 'business-info',
      name: 'Business Information',
      short: 'Market trends, pricing intel, regulatory guides & funding alerts.',
      stage: 'idea',
      stageLabel: 'Idea & Planning',
      icon: 'compass',
      description: 'Timely, accurate intelligence powers smarter decisions. Access localized sector reports, commodity pricing snapshots, registration checklists, tax basics, and grant or loan opportunities.',
      deliverables: [
        'District & regional market demand briefs',
        'Licensing, permit & compliance checklists',
        'Microfinance, grant & credit directory',
        'Competitor & price-benchmark snapshots'
      ],
      metricLabel: 'Briefs Published',
      target: 48,
      actual: 44
    },
    {
      id: 'training',
      name: 'Training & Development',
      short: 'Hands-on workshops, bookkeeping, marketing & leadership skills.',
      stage: 'starting',
      stageLabel: 'All Stages',
      icon: 'graduation',
      description: 'Practical, workshop-driven learning tailored for emerging entrepreneurs and established SMEs—covering financial literacy, digital marketing, quality standards, and operational excellence.',
      deliverables: [
        'Entrepreneurship & ideation bootcamps',
        'Simple bookkeeping & cashflow labs',
        'Digital marketing & brand storytelling clinics',
        'Food safety, quality & value-addition training'
      ],
      metricLabel: 'Sessions Delivered',
      target: 40,
      actual: 36
    },
    {
      id: 'followup',
      name: 'Business Follow-up & Counselling',
      short: 'Ongoing field check-ins, troubleshooting & cashflow coaching.',
      stage: 'improvement',
      stageLabel: 'Business Improvements',
      icon: 'heart-handshake',
      description: 'Launching is only the beginning. Our advisors conduct structured post-launch follow-ups, diagnostic visits, and confidential one-on-one counselling to resolve bottlenecks before they stall growth.',
      deliverables: [
        'Scheduled 30/60/90-day progress visits',
        'Debt, cashflow & pricing troubleshooting',
        'Action-plan accountability check-ins',
        'Crisis resilience & pivot advisory'
      ],
      metricLabel: 'Follow-up Visits',
      target: 180,
      actual: 162
    },
    {
      id: 'me',
      name: 'Monitoring & Evaluation',
      short: 'KPI tracking, baseline audits, dashboards & impact reporting.',
      stage: 'improvement',
      stageLabel: 'Business Improvements',
      icon: 'chart',
      description: 'Measure what matters. We design practical Monitoring & Evaluation (M&E) frameworks, conduct baseline and endline assessments, and convert raw business records into clear executive dashboards.',
      deliverables: [
        'Custom KPI scorecards & data collection forms',
        'Baseline, midline & endline impact assessments',
        'Interactive visual dashboards & trend reports',
        'Evidence-based improvement recommendations'
      ],
      metricLabel: 'Audits Completed',
      target: 30,
      actual: 27
    },
    {
      id: 'business-model',
      name: 'New Business Model Development',
      short: 'Design resilient, profitable & scalable enterprise models.',
      stage: 'idea',
      stageLabel: 'Idea & Growth',
      icon: 'layers',
      description: 'Whether launching a brand-new venture or refreshing a traditional business, we co-design innovative value propositions, revenue models, cost structures, and sustainable distribution systems.',
      deliverables: [
        '9-block Business Model Canvas facilitation',
        'Unit economics & break-even modeling',
        'Value-chain upgrading & circular models',
        'Pilot testing & rapid iteration plans'
      ],
      metricLabel: 'Models Built',
      target: 50,
      actual: 43
    },
    {
      id: 'mentoring',
      name: 'Business Mentoring',
      short: 'Experienced founder pairing for strategy, mindset & growth.',
      stage: 'improvement',
      stageLabel: 'Starting & Growth',
      icon: 'users',
      description: 'Connect with seasoned entrepreneurs, sector specialists, and private-sector leaders who provide honest feedback, network introductions, leadership coaching, and long-term growth perspective.',
      deliverables: [
        '1-on-1 mentor matching by industry sector',
        'Monthly strategic review sessions',
        'Pitch deck & investor-readiness coaching',
        'Peer founder circles & network access'
      ],
      metricLabel: 'Active Matches',
      target: 75,
      actual: 69
    }
  ];

  // Pure-JS valid minimal PDF generator so sample PDFs preview & download cleanly offline!
  function createSamplePdfBlob(title, subtitle, bullets, footer) {
    const esc = (s) => String(s)
      .replace(/[^\x20-\x7E]/g, ' ')
      .replace(/\\/g, '\\\\')
      .replace(/\(/g, '\\(')
      .replace(/\)/g, '\\)');

    const lines = [];
    lines.push('BT');
    // Top banner accent line
    lines.push('ET');
    // Draw emerald header banner
    const draw = [
      '0.059 0.239 0.204 rg',
      '0 712 612 80 re f',
      '0.851 0.541 0.169 rg',
      '0 706 612 6 re f',
      '1 1 1 rg',
      'BT /F2 20 Tf 48 752 Td (' + esc('BIZ WIN IDEAS') + ') Tj ET',
      'BT /F1 11 Tf 48 730 Td (' + esc('Training & Development  |  BIZ Counselling & Market Linkages  |  +94 77 913 9766') + ') Tj ET',
      '0.094 0.125 0.118 rg',
      'BT /F2 18 Tf 48 660 Td (' + esc(title) + ') Tj ET',
      '0.349 0.400 0.384 rg',
      'BT /F1 11 Tf 48 638 Td (' + esc(subtitle) + ') Tj ET',
      '0.82 0.85 0.84 RG 1 w 48 622 m 564 622 l S',
      '0.094 0.125 0.118 rg',
      'BT /F2 12 Tf 48 594 Td (Key Action Points & Practical Checklist) Tj ET'
    ];

    let y = 562;
    bullets.forEach((b, idx) => {
      const words = b.split(' ');
      let current = (idx + 1) + '. ';
      const wrapped = [];
      words.forEach((w) => {
        if ((current + w).length > 78) {
          wrapped.push(current.trim());
          current = '   ' + w + ' ';
        } else {
          current += w + ' ';
        }
      });
      if (current.trim()) wrapped.push(current.trim());

      draw.push('0.098 0.478 0.388 rg');
      draw.push(`48 ${y + 1} 6 6 re f`);
      draw.push('0.14 0.18 0.17 rg');
      wrapped.forEach((lineText) => {
        draw.push(`BT /F1 10.5 Tf 62 ${y} Td (${esc(lineText)}) Tj ET`);
        y -= 17;
      });
      y -= 10;
    });

    // Summary box
    const boxY = Math.max(120, y - 92);
    draw.push('0.969 0.961 0.941 rg');
    draw.push(`48 ${boxY} 516 74 re f`);
    draw.push('0.059 0.239 0.204 rg');
    draw.push(`48 ${boxY} 5 74 re f`);
    draw.push('BT /F2 11 Tf 66 ' + (boxY + 50) + ' Td (Next Step with BIZ WIN IDEAS Advisory) Tj ET');
    draw.push('0.28 0.33 0.31 rg');
    draw.push('BT /F1 9.5 Tf 66 ' + (boxY + 32) + ' Td (Call / WhatsApp: +94 77 913 9766  |  Email: rapskandy@yahoo.com) Tj ET');
    draw.push('BT /F1 9.5 Tf 66 ' + (boxY + 17) + ' Td (Use the online Business Model Canvas & Dashboard tracker to log progress.) Tj ET');

    // Footer
    draw.push('0.82 0.85 0.84 RG 0.7 w 48 64 m 564 64 l S');
    draw.push('0.42 0.47 0.45 rg');
    draw.push(`BT /F1 8.5 Tf 48 48 Td (${esc(footer)}) Tj ET`);
    draw.push('BT /F1 8.5 Tf 510 48 Td (Page 1 of 1) Tj ET');

    const stream = draw.join('\n');

    const objs = [
      '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
      '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
      '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
      `4 0 obj\n<< /Length ${stream.length} >>\nstream\n${stream}\nendstream\nendobj\n`,
      '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
      '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n'
    ];

    let pdf = '%PDF-1.4\n';
    const offsets = [0];
    objs.forEach((o) => {
      offsets.push(pdf.length);
      pdf += o;
    });
    const xrefStart = pdf.length;
    pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
    for (let i = 1; i <= objs.length; i++) {
      pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
    }
    pdf += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

    return new Blob([pdf], { type: 'application/pdf' });
  }

  function buildSeedMedia() {
    const pdf1 = createSamplePdfBlob(
      'Business Idea Validation Toolkit',
      'Stage 1 Guide  |  Idea Generation & Feasibility Screening',
      [
        'Define the real customer problem you are solving and list 5 local pain points observed this week.',
        'Interview at least 10 potential customers to verify willingness to pay before investing capital.',
        'Estimate startup capital, fixed monthly costs, unit cost per item, and target selling price.',
        'Check required registrations, food/health permits, and local environmental clearances.',
        'Identify 2 quick pilot channels (local retail, community WhatsApp groups, or wholesale buyer).',
        'Map your concept into the 9-block Business Model Canvas and schedule a feasibility review.'
      ],
      'BIZ WIN IDEAS Resource Library  |  Idea Validation Toolkit  |  +94 77 913 9766'
    );

    const pdf2 = createSamplePdfBlob(
      'Market Linkage & Buyer Readiness Guide',
      'Stage 2 Guide  |  Connecting Producers & SMEs to Profitable Markets',
      [
        'Standardize product quality, net weight, labeling, expiry dates, and batch traceability.',
        'Prepare a crisp one-page product catalog with wholesale pricing tiers and lead times.',
        'Verify supply consistency and backup sourcing so bulk orders are delivered on schedule.',
        'Document basic invoicing, delivery notes, and digital payment options for B2B buyers.',
        'Track buyer feedback systematically after every shipment to reduce returns and boost retention.',
        'Expand into at least two complementary sales channels to lower dependency on a single buyer.'
      ],
      'BIZ WIN IDEAS Resource Library  |  Market Linkages Guide  |  +94 77 913 9766'
    );

    const pdf3 = createSamplePdfBlob(
      'M&E Performance Scorecard Template',
      'Stage 3 Guide  |  Monitoring, Evaluation & Continuous Business Improvement',
      [
        'Track monthly revenue, gross margin percentage, cash-on-hand, and customer repeat rate.',
        'Measure operational outputs: units produced, defects reduced, and on-time order fulfillment.',
        'Record employment impact: total staff, women-led jobs, youth trainees, and hours worked.',
        'Log market linkage outcomes: new buyers signed, trade fair leads, and contract values.',
        'Compare baseline, midline, and current quarter indicators against agreed SMART targets.',
        'Upload your monthly CSV sheet to the BIZ WIN IDEAS Dashboard tab to refresh charts automatically.'
      ],
      'BIZ WIN IDEAS Resource Library  |  M&E Scorecard Template  |  +94 77 913 9766'
    );

    return [
      {
        id: 'seed-photo-1',
        type: 'photo',
        title: 'Entrepreneurship Strategy Consultation',
        description: 'Collaborative advisory workshop mapping market opportunities, customer segments, and 90-day growth priorities with emerging business owners.',
        service: 'New Business Model Development',
        stage: 'idea',
        date: '2026-12-10',
        fileName: 'hero-consulting.jpg',
        mimeType: 'image/jpeg',
        fileSize: 0,
        staticSrc: 'assets/hero-consulting.jpg',
        isSeed: true,
        createdAt: Date.now() - 86400000 * 10
      },
      {
        id: 'seed-photo-2',
        type: 'photo',
        title: 'Training & Development Bootcamp',
        description: 'Hands-on training cohort learning financial literacy, pricing strategy, digital marketing, and simple bookkeeping for sustainable micro-enterprises.',
        service: 'Training & Development',
        stage: 'starting',
        date: '2026-12-14',
        fileName: 'gallery-training.jpg',
        mimeType: 'image/jpeg',
        fileSize: 0,
        staticSrc: 'assets/gallery-training.jpg',
        isSeed: true,
        createdAt: Date.now() - 86400000 * 8
      },
      {
        id: 'seed-photo-3',
        type: 'photo',
        title: 'Producer-to-Buyer Market Linkage Hub',
        description: 'Quality inspection and wholesale onboarding session connecting packaged local value-added products directly with regional retail buyers.',
        service: 'Market Linkages',
        stage: 'starting',
        date: '2026-12-18',
        fileName: 'gallery-market-linkage.jpg',
        mimeType: 'image/jpeg',
        fileSize: 0,
        staticSrc: 'assets/gallery-market-linkage.jpg',
        isSeed: true,
        createdAt: Date.now() - 86400000 * 6
      },
      {
        id: 'seed-photo-4',
        type: 'photo',
        title: '1-on-1 Mentoring & Dashboard Review',
        description: 'Individual mentoring and follow-up counselling session reviewing cashflow trends, margin targets, and quarterly business improvement milestones.',
        service: 'Business Mentoring',
        stage: 'improvement',
        date: '2026-12-21',
        fileName: 'gallery-mentoring.jpg',
        mimeType: 'image/jpeg',
        fileSize: 0,
        staticSrc: 'assets/gallery-mentoring.jpg',
        isSeed: true,
        createdAt: Date.now() - 86400000 * 4
      },
      {
        id: 'seed-pdf-1',
        type: 'pdf',
        title: 'Business Idea Validation Toolkit',
        description: 'Step-by-step printable checklist covering customer discovery, quick unit economics, permitting, and pilot testing for new venture ideas.',
        service: 'Business Information',
        stage: 'idea',
        date: '2026-12-12',
        fileName: 'Business_Idea_Validation_Toolkit.pdf',
        mimeType: 'application/pdf',
        fileSize: pdf1.size,
        blob: pdf1,
        isSeed: true,
        createdAt: Date.now() - 86400000 * 9
      },
      {
        id: 'seed-pdf-2',
        type: 'pdf',
        title: 'Market Linkage & Buyer Readiness Guide',
        description: 'Practical preparation guide for meeting wholesale buyers, improving product packaging, setting tiered prices, and managing repeat contracts.',
        service: 'Market Linkages',
        stage: 'starting',
        date: '2026-12-16',
        fileName: 'Market_Linkage_Buyer_Readiness_Guide.pdf',
        mimeType: 'application/pdf',
        fileSize: pdf2.size,
        blob: pdf2,
        isSeed: true,
        createdAt: Date.now() - 86400000 * 7
      },
      {
        id: 'seed-pdf-3',
        type: 'pdf',
        title: 'M&E Performance Scorecard Template',
        description: 'Standard Monitoring & Evaluation scorecard template to track revenue growth, employment outcomes, linkage values, and SMART indicator targets.',
        service: 'Monitoring & Evaluation',
        stage: 'improvement',
        date: '2026-12-20',
        fileName: 'ME_Performance_Scorecard_Template.pdf',
        mimeType: 'application/pdf',
        fileSize: pdf3.size,
        blob: pdf3,
        isSeed: true,
        createdAt: Date.now() - 86400000 * 5
      },
      {
        id: 'seed-video-1',
        type: 'video',
        title: 'How to Validate Your Business Idea in 7 Days',
        description: 'Interactive walkthrough deck introducing customer interviews, low-cost prototyping, and break-even validation before investing startup savings.',
        service: 'New Business Model Development',
        stage: 'idea',
        date: '2026-12-19',
        fileName: 'Idea_Validation_Walkthrough',
        mimeType: 'video/walkthrough',
        fileSize: 0,
        duration: '04:30',
        posterSrc: 'assets/hero-consulting.jpg',
        slides: [
          { heading: 'Step 1: Spot a Real Pain Point', body: 'Observe daily frustrations in your local market. Strong ideas solve recurring problems customers already spend money or time trying to fix.' },
          { heading: 'Step 2: Talk to 10 Real Buyers', body: 'Ask what they currently buy, what frustrates them, and what price feels fair—before producing large inventory or renting a storefront.' },
          { heading: 'Step 3: Check Unit Economics', body: 'Calculate direct cost per unit, delivery, and packaging. Confirm a healthy gross margin so growth strengthens your cashflow.' },
          { heading: 'Step 4: Run a Small Paid Pilot', body: 'Launch a minimum viable offer to 5–10 early customers, collect honest feedback, refine quality, and document lessons learned.' }
        ],
        isSeed: true,
        createdAt: Date.now() - 86400000 * 3
      },
      {
        id: 'seed-video-2',
        type: 'video',
        title: 'Preparing Products for Wholesale Buyers',
        description: 'Step-by-step briefing covering labeling, batch quality checks, buyer pricing sheets, and sustaining reliable monthly supply agreements.',
        service: 'Market Linkages',
        stage: 'improvement',
        date: '2026-12-22',
        fileName: 'Wholesale_Readiness_Briefing',
        mimeType: 'video/walkthrough',
        fileSize: 0,
        duration: '06:15',
        posterSrc: 'assets/gallery-market-linkage.jpg',
        slides: [
          { heading: '1. Consistent Packaging & Labeling', body: 'Retail buyers expect clean, uniform packaging showing product name, net weight, ingredients, batch code, and expiry date.' },
          { heading: '2. Tiered Wholesale Pricing', body: 'Protect your retail margin while giving distributors a clear 20–30% margin plus transparent minimum order quantities (MOQ).' },
          { heading: '3. Reliable Delivery Schedules', body: 'Meeting agreed quantities and dates builds buyer trust faster than discounts. Track raw material lead times early.' },
          { heading: '4. Post-Delivery Follow-up', body: 'Call buyers 7 days after delivery to check sell-through, inspect display quality, and lock in the next replenishment order.' }
        ],
        isSeed: true,
        createdAt: Date.now() - 86400000 * 2
      }
    ];
  }

  function buildSeedRecords() {
    return [
      { id: 'rec-1', businessName: 'GreenLeaf Spice Co.', sector: 'Agri-Business', stage: 'improvement', service: 'Market Linkages', month: 'Jul', revenueGrowth: 34, trainees: 8, linkageValue: 4800, status: 'Completed' },
      { id: 'rec-2', businessName: 'SunRay Solar Repair', sector: 'Services', stage: 'starting', service: 'Training & Development', month: 'Jul', revenueGrowth: 22, trainees: 5, linkageValue: 2100, status: 'Active' },
      { id: 'rec-3', businessName: 'LoomCraft Artisans', sector: 'Crafts & Retail', stage: 'improvement', service: 'Business Mentoring', month: 'Aug', revenueGrowth: 41, trainees: 12, linkageValue: 6200, status: 'Completed' },
      { id: 'rec-4', businessName: 'FreshBake Community', sector: 'Food Processing', stage: 'starting', service: 'New Business Model Development', month: 'Aug', revenueGrowth: 28, trainees: 7, linkageValue: 3500, status: 'Active' },
      { id: 'rec-5', businessName: 'EcoPack Bio Solutions', sector: 'Manufacturing', stage: 'idea', service: 'Business Information', month: 'Aug', revenueGrowth: 14, trainees: 3, linkageValue: 1200, status: 'In Progress' },
      { id: 'rec-6', businessName: 'Hillside Pure Honey', sector: 'Agri-Business', stage: 'improvement', service: 'Market Linkages', month: 'Sep', revenueGrowth: 46, trainees: 9, linkageValue: 7400, status: 'Completed' },
      { id: 'rec-7', businessName: 'BrightByte Digital', sector: 'Digital Services', stage: 'starting', service: 'Business Mentoring', month: 'Sep', revenueGrowth: 38, trainees: 6, linkageValue: 4100, status: 'Active' },
      { id: 'rec-8', businessName: 'Riverbend Eco Tours', sector: 'Tourism', stage: 'idea', service: 'New Business Model Development', month: 'Sep', revenueGrowth: 18, trainees: 4, linkageValue: 1900, status: 'In Progress' },
      { id: 'rec-9', businessName: 'Ceylon Herbals Hub', sector: 'Food Processing', stage: 'improvement', service: 'Monitoring & Evaluation', month: 'Oct', revenueGrowth: 49, trainees: 14, linkageValue: 8600, status: 'Completed' },
      { id: 'rec-10', businessName: 'AquaSmart Irrigation', sector: 'Agri-Business', stage: 'starting', service: 'Business Follow-up & Counselling', month: 'Oct', revenueGrowth: 31, trainees: 6, linkageValue: 3900, status: 'Active' },
      { id: 'rec-11', businessName: 'Metro Tailoring Guild', sector: 'Crafts & Retail', stage: 'improvement', service: 'Training & Development', month: 'Oct', revenueGrowth: 27, trainees: 15, linkageValue: 4500, status: 'Completed' },
      { id: 'rec-12', businessName: 'QuickFix Mobile Lab', sector: 'Services', stage: 'idea', service: 'Business Information', month: 'Nov', revenueGrowth: 16, trainees: 3, linkageValue: 1500, status: 'In Progress' },
      { id: 'rec-13', businessName: 'Golden Grain Mills', sector: 'Food Processing', stage: 'improvement', service: 'Market Linkages', month: 'Nov', revenueGrowth: 52, trainees: 11, linkageValue: 9400, status: 'Completed' },
      { id: 'rec-14', businessName: 'ClayWorks Studio', sector: 'Crafts & Retail', stage: 'starting', service: 'Business Follow-up & Counselling', month: 'Nov', revenueGrowth: 29, trainees: 5, linkageValue: 3100, status: 'Active' },
      { id: 'rec-15', businessName: 'PulseCare Home Tech', sector: 'Digital Services', stage: 'idea', service: 'New Business Model Development', month: 'Dec', revenueGrowth: 21, trainees: 4, linkageValue: 2400, status: 'In Progress' },
      { id: 'rec-16', businessName: 'Valley Roasters Coffee', sector: 'Food Processing', stage: 'improvement', service: 'Monitoring & Evaluation', month: 'Dec', revenueGrowth: 56, trainees: 10, linkageValue: 10200, status: 'Completed' },
      { id: 'rec-17', businessName: 'TimberLine Furniture', sector: 'Manufacturing', stage: 'starting', service: 'Business Mentoring', month: 'Dec', revenueGrowth: 35, trainees: 8, linkageValue: 5300, status: 'Active' },
      { id: 'rec-18', businessName: 'SeedLink Nursery', sector: 'Agri-Business', stage: 'improvement', service: 'Market Linkages', month: 'Dec', revenueGrowth: 44, trainees: 9, linkageValue: 6900, status: 'Completed' }
    ].map((r, i) => ({ ...r, createdAt: Date.now() - 86400000 * (20 - i) }));
  }

  function openDB() {
    if (dbInstance) return Promise.resolve(dbInstance);
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        reject(new Error('IndexedDB is not supported in this browser.'));
        return;
      }
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains('media')) {
          db.createObjectStore('media', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('records')) {
          db.createObjectStore('records', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('dashboards')) {
          db.createObjectStore('dashboards', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('inquiries')) {
          db.createObjectStore('inquiries', { keyPath: 'id' });
        }
      };
      req.onsuccess = (e) => {
        dbInstance = e.target.result;
        resolve(dbInstance);
      };
      req.onerror = () => reject(req.error);
    });
  }

  async function getAll(storeName) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  async function put(storeName, item) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      const req = tx.objectStore(storeName).put(item);
      req.onsuccess = () => resolve(item);
      req.onerror = () => reject(req.error);
    });
  }

  async function remove(storeName, id) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      const req = tx.objectStore(storeName).delete(id);
      req.onsuccess = () => resolve(true);
      req.onerror = () => reject(req.error);
    });
  }

  async function clearStore(storeName) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      const req = tx.objectStore(storeName).clear();
      req.onsuccess = () => resolve(true);
      req.onerror = () => reject(req.error);
    });
  }

  async function initAndSeed() {
    await openDB();
    const existingSeeded = localStorage.getItem('bizbridge_seeded_v1');
    const [media, records] = await Promise.all([getAll('media'), getAll('records')]);

    if (!existingSeeded) {
      if (media.length === 0) {
        const seeds = buildSeedMedia();
        for (const item of seeds) {
          await put('media', item);
        }
      }
      if (records.length === 0) {
        const recSeeds = buildSeedRecords();
        for (const rec of recSeeds) {
          await put('records', rec);
        }
      }
      localStorage.setItem('bizbridge_seeded_v1', 'true');
    }
  }

  async function resetDemoData() {
    await Promise.all([
      clearStore('media'),
      clearStore('records'),
      clearStore('dashboards')
    ]);
    for (const item of buildSeedMedia()) {
      await put('media', item);
    }
    for (const rec of buildSeedRecords()) {
      await put('records', rec);
    }
    localStorage.setItem('bizbridge_seeded_v1', 'true');
  }

  return {
    SERVICES,
    openDB,
    initAndSeed,
    resetDemoData,
    getAll,
    put,
    remove,
    clearStore,
    createSamplePdfBlob
  };
})();
window.BizDB = BizDB;
