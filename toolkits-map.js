/**
 * BIZ WIN IDEAS — Financial Literacy & Management Trainings (7 Modules),
 * Interactive Simple Business Toolkits, and Interactive Sri Lanka District Map
 * with Integrated Project Tracking.
 */

const BizToolkitsAndMap = (() => {
  'use strict';

  function $(id) { return document.getElementById(id); }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ============================================================================
     1. 7 FINANCIAL LITERACY & MANAGEMENT TRAINING MODULES
     ============================================================================ */
  const TRAINING_MODULES = [
    {
      num: '01',
      title: 'Separating Business & Personal Money',
      duration: 'Half-Day (3 hrs)',
      level: 'Foundation',
      color: 'amber',
      summary: 'Stop cash leaks by keeping household expenses separate from working capital, drawing a fixed owner salary, and tracking daily wallet balances.',
      topics: ['Owner salary rule vs. random cash draws', 'Setting up separate cashboxes or bank accounts', 'Recognizing hidden family drawings', 'Building emergency cash reserves'],
      pdfBullets: [
        'Keep one dedicated cashbox or bank/mobile account strictly for business income and costs.',
        'Pay yourself a fixed weekly or monthly owner salary rather than taking random cash from sales.',
        'Record every item taken from shop stock for household use at cost value.',
        'Target an emergency reserve covering at least 1 month of essential business expenses.'
      ]
    },
    {
      num: '02',
      title: 'Simple Bookkeeping & Daily Cashbook',
      duration: '1 Day (6 hrs)',
      level: 'Foundation',
      color: 'emerald',
      summary: 'Master easy single-entry daily sales logs, receipt filing, customer credit books, and end-of-week cash reconciliation—even with zero accounting background.',
      topics: ['Daily Cash In / Cash Out log format', 'Tracking credit sales (debtors) & supplier bills', 'Reconciling physical cash with book balance', 'Preparing a simple monthly profit summary'],
      pdfBullets: [
        'Write down every cash sale and expense before closing shop each evening.',
        'Maintain a separate Credit Book noting customer name, amount, phone, and promised pay date.',
        'Staple or photograph all supplier invoices and utility bills by month.',
        'Compare cashbook ending balance against actual cash-in-hand every Sunday evening.'
      ]
    },
    {
      num: '03',
      title: 'Product Costing, Pricing & Profit Margins',
      duration: '1 Day (6 hrs)',
      level: 'Core MSME',
      color: 'teal',
      summary: 'Calculate true unit costs—including raw materials, packaging, wastage, transport, and your own labor—so every sale generates real profit.',
      topics: ['Direct vs. indirect (overhead) costs', 'Factoring spoilage, transport & utilities', 'Wholesale vs. retail margin pricing tiers', 'Competitor price benchmarking without losing margin'],
      pdfBullets: [
        'Sum all direct materials, packaging, labels, and delivery per batch, then divide by sellable units.',
        'Always include realistic wastage (3%–10%) and your own working time in unit costing.',
        'Add a share of monthly rent, electricity, and phone bills (overhead) to protect net margin.',
        'Set separate Retail Price and Wholesale Price tiers (typically 20%–30% distributor margin).'
      ]
    },
    {
      num: '04',
      title: 'Break-Even & Bankable Business Planning',
      duration: '2 Days',
      level: 'Core MSME',
      color: 'indigo',
      summary: 'Turn rough ideas into bankable, lender-ready business plans with clear sales targets, break-even numbers, and 12-month cashflow forecasts.',
      topics: ['Fixed vs. variable costs explained simply', 'Calculating monthly break-even units & sales', '12-month cashflow projection templates', 'Presenting a concise plan to banks & grants'],
      pdfBullets: [
        'Contribution Margin per Unit = Selling Price minus Variable Cost per Unit.',
        'Break-Even Units = Monthly Fixed Costs divided by Contribution Margin per Unit.',
        'Forecast realistic slow and peak seasons across all 12 months before borrowing.',
        'Summarize problem, customers, monthly budget, and loan repayment plan on 2 crisp pages.'
      ]
    },
    {
      num: '05',
      title: 'Budgeting, Savings & VSLA Groups',
      duration: 'Half-Day (4 hrs)',
      level: 'Community',
      color: 'jade',
      summary: 'Build disciplined savings habits using the 50-30-20 enterprise rule and Village Savings & Loan Association (VSLA) group governance methodologies.',
      topics: ['Setting SMART savings goals for equipment & stock', 'VSLA share purchase, social fund & passbook control', 'Planning for festival & school-term cash spikes', 'Group accountability & transparent record keeping'],
      pdfBullets: [
        'Save a fixed percentage (10%–20%) of net monthly profit into a dedicated business growth fund.',
        'Use VSLA three-key lockbox and dual-record passbook standards to preserve trust.',
        'Plan bulk raw material purchases ahead of seasonal price spikes using saved capital.',
        'Track individual and group loan repayment dates openly during every meeting.'
      ]
    },
    {
      num: '06',
      title: 'Smart Microfinance & Debt Management',
      duration: 'Half-Day (4 hrs)',
      level: 'Growth',
      color: 'terracotta',
      summary: 'Evaluate when borrowing accelerates growth vs. harms cashflow—comparing effective interest rates, loan utilization checks, and avoiding over-indebtedness.',
      topics: ['Good productive debt vs. consumption debt', 'Calculating flat vs. reducing-balance installments', 'Matching loan tenure to asset payback period', 'Early warning signs & debt restructuring steps'],
      pdfBullets: [
        'Borrow only for income-generating investments that pay back faster than the loan tenure.',
        'Keep total monthly loan installments below 25%–30% of average net monthly cashflow.',
        'Always compare total repayment cost (fees + effective interest), not just monthly installment.',
        'Never borrow from one informal lender simply to repay another without an advisor review.'
      ]
    },
    {
      num: '07',
      title: 'Financial Controls, Digital Tools & Growth',
      duration: '1 Day (6 hrs)',
      level: 'Scaling',
      color: 'gold',
      summary: 'Upgrade to mobile bookkeeping, QR digital payments, inventory controls, tax readiness, and monthly M&E dashboards to scale confidently.',
      topics: ['Stock control cards & reorder point alerts', 'WhatsApp Business, QR payments & eKade.lk readiness', 'Reading monthly KPI snapshots & margin trends', 'Formal registration, basic tax compliance & audit prep'],
      pdfBullets: [
        'Perform a quick physical inventory count weekly on your top 20 fast-moving items.',
        'Adopt QR/bank transfer receipts to minimize cash handling errors and build credit history.',
        'Review 4 numbers monthly: Total Sales, Gross Margin %, Cash-on-Hand, and Repeat Customers.',
        'Upload your monthly CSV sheet to the BIZ WIN IDEAS Dashboard to visualize trends.'
      ]
    }
  ];

  function renderTrainingModules() {
    const grid = $('finTrainingGrid');
    if (!grid) return;
    grid.innerHTML = TRAINING_MODULES.map((m, idx) => `
      <article class="ft-card">
        <div class="ft-top">
          <span class="ft-num ft-num--${m.color}">${m.num}</span>
          <div style="display:flex; gap:0.35rem; flex-wrap:wrap; justify-content:flex-end;">
            <span class="chip">${escapeHtml(m.level)}</span>
            <span class="chip chip--neutral">${escapeHtml(m.duration)}</span>
          </div>
        </div>
        <h4>${escapeHtml(m.title)}</h4>
        <p>${escapeHtml(m.summary)}</p>
        <ul class="ft-topics">
          ${m.topics.map(t => `<li>${escapeHtml(t)}</li>`).join('')}
        </ul>
        <div class="ft-foot">
          <button class="btn btn--outline btn--sm" data-dl-module="${idx}" type="button">⬇ PDF Toolkit</button>
          <button class="btn btn--ghost btn--sm" data-jump-toolkit="${idx < 2 ? 'cashbook' : idx === 2 ? 'costing' : idx === 3 ? 'breakeven' : 'loan'}" type="button">Try Tool →</button>
        </div>
      </article>
    `).join('');

    grid.querySelectorAll('[data-dl-module]').forEach(btn => {
      btn.addEventListener('click', () => {
        const m = TRAINING_MODULES[Number(btn.dataset.dlModule)];
        if (!m || !window.BizDB || !BizDB.createSamplePdfBlob) return;
        const blob = BizDB.createSamplePdfBlob(
          `Module ${m.num}: ${m.title}`,
          `BIZ WIN IDEAS Financial Literacy & Management Toolkit  |  ${m.duration} (${m.level})`,
          m.pdfBullets,
          `BIZ WIN IDEAS  |  Financial Literacy Series  |  +94 77 913 9766  |  rapskandy@yahoo.com`
        );
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `BIZ_WIN_IDEAS_Module_${m.num}_${m.title.replace(/[^A-Za-z0-9]+/g, '_')}.pdf`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1500);
      });
    });

    grid.querySelectorAll('[data-jump-toolkit]').forEach(btn => {
      btn.addEventListener('click', () => {
        switchToolkitTab(btn.dataset.jumpToolkit);
        $('simpleToolkitsBox')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });
  }

  /* ============================================================================
     2. 4 SIMPLE INTERACTIVE BUSINESS TOOLKITS
     ============================================================================ */
  let activeToolkit = 'cashbook';

  function loadCashbook() {
    try {
      const raw = localStorage.getItem('bizwin_cashbook_v1');
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return [
      { id: 'cb1', date: new Date().toISOString().split('T')[0], type: 'in', desc: 'Daily product sales (retail)', amount: 18500 },
      { id: 'cb2', date: new Date().toISOString().split('T')[0], type: 'out', desc: 'Raw materials & kraft pouches', amount: 7200 },
      { id: 'cb3', date: new Date().toISOString().split('T')[0], type: 'out', desc: 'Transport & local delivery', amount: 1800 }
    ];
  }

  function saveCashbook(rows) {
    localStorage.setItem('bizwin_cashbook_v1', JSON.stringify(rows));
  }

  function switchToolkitTab(tab) {
    activeToolkit = tab;
    document.querySelectorAll('[data-tk-tab]').forEach(b => b.classList.toggle('active', b.dataset.tkTab === tab));
    renderToolkitPanel();
  }

  function renderToolkitPanel() {
    const body = $('toolkitPanelBody');
    if (!body) return;

    if (activeToolkit === 'cashbook') {
      const rows = loadCashbook();
      const totalIn = rows.filter(r => r.type === 'in').reduce((s, r) => s + Number(r.amount || 0), 0);
      const totalOut = rows.filter(r => r.type === 'out').reduce((s, r) => s + Number(r.amount || 0), 0);
      const net = totalIn - totalOut;

      body.innerHTML = `
        <div class="tk-kpi-strip">
          <div class="tk-kpi"><span>Total Cash In</span><strong style="color:#15803d;">Rs. ${totalIn.toLocaleString()}</strong></div>
          <div class="tk-kpi"><span>Total Cash Out</span><strong style="color:#c0392b;">Rs. ${totalOut.toLocaleString()}</strong></div>
          <div class="tk-kpi"><span>Net Cash Balance</span><strong style="color:${net >= 0 ? 'var(--emerald-900)' : '#c0392b'};">${net >= 0 ? '+' : ''}Rs. ${net.toLocaleString()}</strong></div>
        </div>
        <form id="tkCashForm" class="tk-form-inline">
          <select class="select" id="cbType" style="width:auto;">
            <option value="in">Cash In (+)</option>
            <option value="out">Cash Out (-)</option>
          </select>
          <input class="input" id="cbDesc" required placeholder="Description (e.g. Oyster mushroom sales)" />
          <input class="input" id="cbAmount" type="number" min="1" required placeholder="Amount (Rs.)" style="max-width:160px;" />
          <button class="btn btn--primary btn--sm" type="submit">+ Add Entry</button>
        </form>
        <div class="table-scroll" style="margin-top:0.9rem; border:1px solid var(--border); border-radius:12px;">
          <table class="data-table">
            <thead><tr><th>Date</th><th>Type</th><th>Description</th><th>Amount (Rs.)</th><th></th></tr></thead>
            <tbody>
              ${rows.length ? rows.map(r => `
                <tr>
                  <td>${escapeHtml(r.date)}</td>
                  <td><span class="chip ${r.type === 'in' ? '' : 'chip--amber'}">${r.type === 'in' ? 'Income' : 'Expense'}</span></td>
                  <td>${escapeHtml(r.desc)}</td>
                  <td style="font-weight:700; color:${r.type === 'in' ? '#15803d' : '#c0392b'};">${r.type === 'in' ? '+' : '-'}Rs. ${Number(r.amount).toLocaleString()}</td>
                  <td><button class="btn btn--ghost btn--sm" data-del-cb="${escapeHtml(r.id)}" type="button" style="color:var(--danger);">✕</button></td>
                </tr>
              `).join('') : '<tr><td colspan="5" style="text-align:center; padding:1.25rem; color:var(--ink-400);">No cashbook entries yet.</td></tr>'}
            </tbody>
          </table>
        </div>
        <div style="display:flex; justify-content:flex-end; gap:0.5rem; margin-top:0.85rem; flex-wrap:wrap;">
          <button class="btn btn--outline btn--sm" id="btnCbExport" type="button">⬇ Export Cashbook CSV</button>
          <button class="btn btn--ghost btn--sm" id="btnCbClear" type="button">Clear All</button>
        </div>
      `;

      $('tkCashForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const cur = loadCashbook();
        cur.unshift({
          id: 'cb-' + Date.now(),
          date: new Date().toISOString().split('T')[0],
          type: $('cbType').value,
          desc: $('cbDesc').value.trim(),
          amount: Number($('cbAmount').value || 0)
        });
        saveCashbook(cur);
        renderToolkitPanel();
      });
      body.querySelectorAll('[data-del-cb]').forEach(btn => {
        btn.addEventListener('click', () => {
          saveCashbook(loadCashbook().filter(r => r.id !== btn.dataset.delCb));
          renderToolkitPanel();
        });
      });
      $('btnCbClear').addEventListener('click', () => {
        if (confirm('Clear all cashbook entries?')) { saveCashbook([]); renderToolkitPanel(); }
      });
      $('btnCbExport').addEventListener('click', () => {
        const lines = ['Date,Type,Description,AmountLKR'];
        loadCashbook().forEach(r => lines.push(`${r.date},${r.type === 'in' ? 'Income' : 'Expense'},"${r.desc.replace(/"/g, '""')}",${r.amount}`));
        const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = 'BIZ_WIN_IDEAS_Daily_Cashbook.csv';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      });
    } else if (activeToolkit === 'costing') {
      body.innerHTML = `
        <div class="form-grid">
          <div class="form-group"><label for="cMat">Raw Materials per Batch (Rs.)</label><input class="input" id="cMat" type="number" min="0" value="12000" /></div>
          <div class="form-group"><label for="cPack">Packaging &amp; Labels (Rs.)</label><input class="input" id="cPack" type="number" min="0" value="2500" /></div>
          <div class="form-group"><label for="cLab">Labor &amp; Transport (Rs.)</label><input class="input" id="cLab" type="number" min="0" value="4000" /></div>
          <div class="form-group"><label for="cUnits">Sellable Units Produced</label><input class="input" id="cUnits" type="number" min="1" value="50" /></div>
          <div class="form-group"><label for="cOver">Overhead % (utilities/rent/wastage)</label><input class="input" id="cOver" type="number" min="0" max="60" value="10" /></div>
          <div class="form-group"><label for="cMarkup">Desired Profit Margin (%)</label><input class="input" id="cMarkup" type="number" min="5" max="150" value="35" /></div>
        </div>
        <div id="costingResult" class="idea-result-box" style="margin-top:1.1rem;"></div>
      `;
      const calc = () => {
        const direct = Number($('cMat').value || 0) + Number($('cPack').value || 0) + Number($('cLab').value || 0);
        const units = Math.max(1, Number($('cUnits').value || 1));
        const overPct = Number($('cOver').value || 0) / 100;
        const markup = Number($('cMarkup').value || 0) / 100;
        const totalCost = direct * (1 + overPct);
        const unitCost = totalCost / units;
        const wholesale = unitCost * (1 + markup);
        const retail = wholesale * 1.25;
        $('costingResult').innerHTML = `
          <h5>True Unit Cost: <strong>Rs. ${Math.round(unitCost).toLocaleString()}</strong> / unit</h5>
          <p>Suggested Wholesale Price (<b>+${Math.round(markup * 100)}%</b>): <strong>Rs. ${Math.round(wholesale).toLocaleString()}</strong> · Suggested Retail Price (+25% shop margin): <strong>Rs. ${Math.round(retail).toLocaleString()}</strong></p>
          <div class="idea-tags">
            <span class="chip">Batch Cost: Rs. ${Math.round(totalCost).toLocaleString()}</span>
            <span class="chip chip--amber">Profit / Unit: Rs. ${Math.round(wholesale - unitCost).toLocaleString()}</span>
            <span class="chip chip--neutral">Batch Profit: Rs. ${Math.round((wholesale - unitCost) * units).toLocaleString()}</span>
          </div>
        `;
      };
      ['cMat', 'cPack', 'cLab', 'cUnits', 'cOver', 'cMarkup'].forEach(id => $(id).addEventListener('input', calc));
      calc();
    } else if (activeToolkit === 'breakeven') {
      body.innerHTML = `
        <div class="form-grid">
          <div class="form-group"><label for="beFixed">Monthly Fixed Costs (Rent, Salary, Loans — Rs.)</label><input class="input" id="beFixed" type="number" min="0" value="45000" /></div>
          <div class="form-group"><label for="bePrice">Selling Price per Unit (Rs.)</label><input class="input" id="bePrice" type="number" min="1" value="650" /></div>
          <div class="form-group form-group--full"><label for="beVar">Variable Cost per Unit (Materials + Pack — Rs.)</label><input class="input" id="beVar" type="number" min="0" value="350" /></div>
        </div>
        <div id="beResult" class="idea-result-box" style="margin-top:1.1rem;"></div>
      `;
      const calc = () => {
        const fixed = Math.max(0, Number($('beFixed').value || 0));
        const price = Number($('bePrice').value || 0);
        const varC = Number($('beVar').value || 0);
        const contrib = price - varC;
        if (contrib <= 0) {
          $('beResult').innerHTML = '<h5 style="color:#c0392b;">Selling price must be higher than variable cost!</h5><p>Raise your selling price or reduce material/packaging cost per unit.</p>';
          return;
        }
        const units = Math.ceil(fixed / contrib);
        const rev = units * price;
        $('beResult').innerHTML = `
          <h5>Break-Even Point: <strong>${units.toLocaleString()} units / month</strong></h5>
          <p>You need <strong>Rs. ${rev.toLocaleString()}</strong> in monthly sales just to cover all costs. Every unit sold after unit #${units} generates <strong>Rs. ${contrib.toLocaleString()}</strong> pure profit!</p>
          <div class="idea-tags">
            <span class="chip">Contribution / Unit: Rs. ${contrib.toLocaleString()}</span>
            <span class="chip chip--amber">Daily Target (~26 days): ${Math.ceil(units / 26)} units/day</span>
          </div>
        `;
      };
      ['beFixed', 'bePrice', 'beVar'].forEach(id => $(id).addEventListener('input', calc));
      calc();
    } else {
      body.innerHTML = `
        <div class="form-grid">
          <div class="form-group"><label for="lnAmt">Loan / Savings Goal Amount (Rs.)</label><input class="input" id="lnAmt" type="number" min="1000" value="250000" /></div>
          <div class="form-group"><label for="lnRate">Annual Interest Rate (%)</label><input class="input" id="lnRate" type="number" min="0" max="60" step="0.5" value="14" /></div>
          <div class="form-group form-group--full"><label for="lnMonths">Repayment Tenure (Months): <strong id="lnMonthsLbl">18 months</strong></label><input id="lnMonths" type="range" min="3" max="60" value="18" style="width:100%; accent-color:var(--emerald-700);" /></div>
        </div>
        <div id="lnResult" class="idea-result-box" style="margin-top:1.1rem;"></div>
      `;
      const calc = () => {
        const P = Math.max(0, Number($('lnAmt').value || 0));
        const r = Number($('lnRate').value || 0) / 100 / 12;
        const n = Math.max(1, Number($('lnMonths').value || 1));
        $('lnMonthsLbl').textContent = `${n} months`;
        const emi = r === 0 ? P / n : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
        const total = emi * n;
        const interest = total - P;
        const safeProfit = emi / 0.30;
        $('lnResult').innerHTML = `
          <h5>Estimated Monthly Installment: <strong>Rs. ${Math.round(emi).toLocaleString()} / mo</strong></h5>
          <p>Total Repayment: <strong>Rs. ${Math.round(total).toLocaleString()}</strong> (Interest: Rs. ${Math.round(interest).toLocaleString()}). Keep average monthly net profit above <strong>Rs. ${Math.round(safeProfit).toLocaleString()}</strong> so installments stay safely under 30% of cashflow.</p>
          <div class="idea-tags">
            <span class="chip">Reducing Balance Estimate</span>
            <span class="chip chip--amber">Min Safe Profit: Rs. ${Math.round(safeProfit).toLocaleString()}/mo</span>
          </div>
        `;
      };
      ['lnAmt', 'lnRate', 'lnMonths'].forEach(id => $(id).addEventListener('input', calc));
      calc();
    }
  }

  /* ============================================================================
     3. INTERACTIVE SRI LANKA DISTRICT MAP & INTEGRATED PROJECTS
     ============================================================================ */
  // All 25 Districts of Sri Lanka calibrated to exact uploaded map (assets/sri-lanka-districts-map.jpg, 722x950)
  const SL_DISTRICTS = [
    { name: 'Jaffna', prov: 'Northern', x: 242, y: 44 },
    { name: 'Kilinochchi', prov: 'Northern', x: 268, y: 112 },
    { name: 'Mullaitivu', prov: 'Northern', x: 332, y: 156 },
    { name: 'Mannar', prov: 'Northern', x: 222, y: 228 },
    { name: 'Vavuniya', prov: 'Northern', x: 308, y: 238 },
    { name: 'Trincomalee', prov: 'Eastern', x: 472, y: 318 },
    { name: 'Anuradhapura', prov: 'North Central', x: 312, y: 316 },
    { name: 'Polonnaruwa', prov: 'North Central', x: 446, y: 432 },
    { name: 'Puttalam', prov: 'North Western', x: 178, y: 422 },
    { name: 'Batticaloa', prov: 'Eastern', x: 554, y: 454 },
    { name: 'Kurunegala', prov: 'North Western', x: 254, y: 492 },
    { name: 'Matale', prov: 'Central', x: 364, y: 526 },
    { name: 'Ampara', prov: 'Eastern', x: 602, y: 564 },
    { name: 'Kandy', prov: 'Central', x: 378, y: 618 },
    { name: 'Badulla', prov: 'Uva', x: 462, y: 626 },
    { name: 'Gampaha', prov: 'Western', x: 200, y: 634 },
    { name: 'Kegalle', prov: 'Sabaragamuwa', x: 278, y: 642 },
    { name: 'Colombo', prov: 'Western', x: 196, y: 708 },
    { name: 'Nuwara Eliya', prov: 'Central', x: 366, y: 682 },
    { name: 'Monaragala', prov: 'Uva', x: 538, y: 680 },
    { name: 'Kalutara', prov: 'Western', x: 232, y: 758 },
    { name: 'Ratnapura', prov: 'Sabaragamuwa', x: 336, y: 752 },
    { name: 'Hambantota', prov: 'Southern', x: 470, y: 842 },
    { name: 'Galle', prov: 'Southern', x: 250, y: 852 },
    { name: 'Matara', prov: 'Southern', x: 330, y: 868 }
  ];

  // Authentic integrated projects seeded from Prashantha Sampath's CV
  const SEED_PROJECTS = [
    {
      id: 'proj-monaragala-1',
      district: 'Monaragala',
      partner: 'Chrysalis & DevPro',
      title: 'Kithul Value Chain & Business Plan Formulation (IGNITE)',
      year: '2026',
      sector: 'Agri Value Chain',
      beneficiaries: 'Miyenakandura Producer Groups',
      status: 'Active',
      desc: 'Delivered participatory technical & business training, SLS 772/521 quality standards, Brix/120°C process controls, traceability records, trilingual branding, and producer group business plans.',
      isSeed: true
    },
    {
      id: 'proj-nuwara-1',
      district: 'Nuwara Eliya',
      partner: 'Save the Children',
      title: 'PALAM/A Community Meal Enterprises & Capacity Building',
      year: '2024–2026',
      sector: 'Food & Women-Led SMEs',
      beneficiaries: '500+ Schools (Multi-District)',
      status: 'Active',
      desc: 'Multi-district capacity building, food safety SOPs, financial accountability, 50/50 gender equity targets, and Child Safeguarding across 90% women-led School Meal Providers.',
      isSeed: true
    },
    {
      id: 'proj-nuwara-2',
      district: 'Nuwara Eliya',
      partner: 'ACTED (EU Project)',
      title: 'Business Counseling & Business Planning Consultancy',
      year: 'Uva & Central EU',
      sector: 'MSME Counselling',
      beneficiaries: 'Rural Micro-Entrepreneurs',
      status: 'Completed',
      desc: 'Individualized business diagnostics, CEFE/MSME business counseling, financial feasibility coaching, and structured business plan development.',
      isSeed: true
    },
    {
      id: 'proj-nuwara-3',
      district: 'Nuwara Eliya',
      partner: 'Berendina Micro Investment',
      title: 'Kotmale Kithul Producers & Enterprise Development',
      year: '2014–2020',
      sector: 'Kithul & Financial Literacy',
      beneficiaries: 'Hundreds of Rural MSMEs',
      status: 'Completed',
      desc: 'Led ILO-SIYB, Financial Literacy, Business Victory, formal registration, Kithul value addition, and B2B/eKade.lk market linkages.',
      isSeed: true
    },
    {
      id: 'proj-kegalle-1',
      district: 'Kegalle',
      partner: 'Berendina Micro Investment',
      title: 'MSME Development, SIYB & Formalization Hub',
      year: '2014–2020',
      sector: 'MSME & Microfinance',
      beneficiaries: 'District Entrepreneurs',
      status: 'Completed',
      desc: 'Six years delivering Business Victory programs, Financial Literacy, Success in Money Management, formal registration, and B2B market linkages. Home base of BIZ WIN IDEAS.',
      isSeed: true
    },
    {
      id: 'proj-ratnapura-1',
      district: 'Ratnapura',
      partner: 'Save the Children',
      title: 'USDA Supply Chain, JDPs & PALAM/A District Leadership',
      year: '2020–2026',
      sector: 'Livelihoods & Supply Chain',
      beneficiaries: 'District Schools & MOH Areas',
      status: 'Active',
      desc: 'Directed Joint Distribution Points (JDPs), last-mile logistics, Training-of-Trainers (ToT) with MOH/PHI authorities, and community meal enterprise compliance.',
      isSeed: true
    },
    {
      id: 'proj-puttalam-1',
      district: 'Puttalam',
      partner: 'World Vision Lanka',
      title: 'ILO-SIYB Training Package & Bankable Business Plans',
      year: 'Consultancy',
      sector: 'Entrepreneurship (SIYB)',
      beneficiaries: 'Rural Start-ups & SMEs',
      status: 'Completed',
      desc: 'Facilitated full ILO-SIYB modules (GYB/SYB/IYB/Farmer SIYB) and mentored entrepreneurs to formulate viable, bankable start-up and expansion plans.',
      isSeed: true
    },
    {
      id: 'proj-colombo-1',
      district: 'Colombo',
      partner: 'SIYB Association SL & SCI',
      title: 'National SIYB Quality Assurance & PALAM/A Coordination',
      year: '2024–2027',
      sector: 'National Leadership',
      beneficiaries: 'National Trainer Network',
      status: 'Active',
      desc: 'Hon. General Secretary (2026/27) & Master Trainer Candidate at SIYB Association of Sri Lanka, alongside multi-district coordination for Save the Children.',
      isSeed: true
    },
    {
      id: 'proj-kandy-1',
      district: 'Kandy',
      partner: 'LEADS & Youth Council',
      title: 'SIYB Packages & Agri-Entrepreneurship Vocational Training',
      year: '2017–Present',
      sector: 'Agri-Business & Training',
      beneficiaries: 'Youth & Community Enterprises',
      status: 'Completed',
      desc: 'Customized entrepreneurship training, farm management, post-harvest handling, record keeping, and actionable business plan creation.',
      isSeed: true
    },
    {
      id: 'proj-badulla-1',
      district: 'Badulla',
      partner: 'BIZ WIN IDEAS & Partners',
      title: 'Value Chain Development Program',
      year: '2026',
      sector: 'Agri & Rural Value Chain',
      beneficiaries: 'District Producer Groups & MSMEs',
      status: 'Active',
      desc: 'Strengthening local agricultural value chains through post-harvest handling, quality upgrading, packaging, business plan formulation, and sustainable B2B market linkages.',
      isSeed: true
    },
    {
      id: 'proj-kurunegala-1',
      district: 'Kurunegala',
      partner: 'BIZ WIN IDEAS (BCM / DMC / WFP)',
      title: 'Business Continuity with Disaster (BCM) Program',
      year: '2026',
      sector: 'Disaster Resilience & BCM',
      beneficiaries: 'SMEs & Local Business Owners',
      status: 'Active',
      desc: 'Practical Business Continuity Management (BCM) training helping enterprises prepare risk plans, safeguard cashflow & inventory, and recover rapidly after floods or climate shocks.',
      isSeed: true
    },
    {
      id: 'proj-anuradhapura-1',
      district: 'Anuradhapura',
      partner: 'BIZ WIN IDEAS & SIYB SL',
      title: 'Success in Money Management & SIYB Entrepreneurship Programs',
      year: '2026',
      sector: 'Financial Literacy & SIYB',
      beneficiaries: 'Micro-Entrepreneurs & Rural Families',
      status: 'Active',
      desc: 'Delivering Success in Money Management financial literacy workshops alongside full ILO-SIYB entrepreneurship training (GYB/SYB/IYB), savings planning, and business formalization.',
      isSeed: true
    }
  ];

  let mapPartnerFilter = 'all';
  let selectedDistrict = 'Nuwara Eliya';

  function loadProjects() {
    try {
      const custom = JSON.parse(localStorage.getItem('bizwin_projects_v1') || '[]');
      return [...SEED_PROJECTS, ...custom];
    } catch (_) {
      return [...SEED_PROJECTS];
    }
  }

  function saveCustomProject(proj) {
    try {
      const custom = JSON.parse(localStorage.getItem('bizwin_projects_v1') || '[]');
      custom.unshift(proj);
      localStorage.setItem('bizwin_projects_v1', JSON.stringify(custom));
    } catch (_) {}
  }

  function deleteCustomProject(id) {
    try {
      const custom = JSON.parse(localStorage.getItem('bizwin_projects_v1') || '[]').filter(p => p.id !== id);
      localStorage.setItem('bizwin_projects_v1', JSON.stringify(custom));
    } catch (_) {}
  }

  function getFilteredProjects() {
    const all = loadProjects();
    if (mapPartnerFilter === 'all') return all;
    if (mapPartnerFilter === 'Custom') return all.filter(p => !p.isSeed);
    return all.filter(p => p.partner.toLowerCase().includes(mapPartnerFilter.toLowerCase()));
  }

  function renderSriLankaMap() {
    const svgPins = $('slMapPins');
    const summaryStrip = $('slMapStats');
    if (!svgPins) return;

    const projects = getFilteredProjects();
    const activeDistricts = new Set(projects.map(p => p.district));

    if (summaryStrip) {
      summaryStrip.innerHTML = `
        <span class="chip">${projects.length} Integrated Project${projects.length === 1 ? '' : 's'}</span>
        <span class="chip chip--amber">${activeDistricts.size} Active District${activeDistricts.size === 1 ? '' : 's'}</span>
        <span class="chip chip--neutral">Click any district pin to inspect</span>
      `;
    }

    // Draw subtle connection arcs from Kegalle (BIZ WIN IDEAS hub) to active districts
    const kegalle = SL_DISTRICTS.find(d => d.name === 'Kegalle');
    let linesHtml = '';
    if (kegalle) {
      activeDistricts.forEach(dName => {
        if (dName === 'Kegalle') return;
        const d = SL_DISTRICTS.find(item => item.name === dName);
        if (!d) return;
        linesHtml += `<line x1="${kegalle.x}" y1="${kegalle.y}" x2="${d.x}" y2="${d.y}" stroke="#0F3D34" stroke-opacity="0.45" stroke-width="2" stroke-dasharray="6 5" />`;
      });
    }

    // Draw interactive 3D teardrop pins on active districts & subtle click dots on inactive districts
    const nodesHtml = SL_DISTRICTS.map(d => {
      const count = projects.filter(p => p.district === d.name).length;
      const isSelected = selectedDistrict === d.name;
      if (count > 0) {
        const pinFill = isSelected ? '#D98A2B' : '#0F3D34';
        const rim = isSelected ? '#FFF3D1' : '#FFD166';
        return `
          <g class="sl-pin-group ${isSelected ? 'selected' : ''}" data-district="${escapeHtml(d.name)}" filter="url(#pinShadow)">
            <circle cx="${d.x}" cy="${d.y}" r="${isSelected ? 24 : 18}" fill="${isSelected ? 'rgba(217,138,43,0.34)' : 'rgba(15,61,52,0.22)'}" class="sl-pulse" />
            <path d="M ${d.x} ${d.y} C ${d.x - 20} ${d.y - 20}, ${d.x - 19} ${d.y - 44}, ${d.x} ${d.y - 44} C ${d.x + 19} ${d.y - 44}, ${d.x + 20} ${d.y - 20}, ${d.x} ${d.y} Z"
              fill="${pinFill}" stroke="${rim}" stroke-width="2.6" />
            <circle cx="${d.x}" cy="${d.y - 27}" r="11" fill="#FFFFFF" />
            <text x="${d.x}" y="${d.y - 22}" text-anchor="middle" fill="${pinFill}" font-size="13" font-weight="800" font-family="Plus Jakarta Sans, Segoe UI, sans-serif">${count}</text>
            <circle cx="${d.x}" cy="${d.y}" r="4.5" fill="${rim}" stroke="#0F3D34" stroke-width="1.5" />
            <title>${escapeHtml(d.name)} — ${count} integrated project${count === 1 ? '' : 's'} (click to view)</title>
          </g>
        `;
      }
      return `
        <g class="sl-pin-group ${isSelected ? 'selected' : ''}" data-district="${escapeHtml(d.name)}">
          <circle cx="${d.x}" cy="${d.y}" r="${isSelected ? 10 : 6}" fill="${isSelected ? '#D98A2B' : 'rgba(15,61,52,0.30)'}" stroke="#FFFFFF" stroke-width="1.8" />
          <title>${escapeHtml(d.name)} — Click to add a project</title>
        </g>
      `;
    }).join('');

    svgPins.innerHTML = linesHtml + nodesHtml;
    svgPins.querySelectorAll('[data-district]').forEach(g => {
      g.addEventListener('click', () => {
        selectedDistrict = g.dataset.district;
        renderSriLankaMap();
        renderDistrictDetails();
      });
    });
  }

  function renderDistrictDetails() {
    const panel = $('slDistrictDetail');
    if (!panel) return;
    const dMeta = SL_DISTRICTS.find(d => d.name === selectedDistrict);
    const list = getFilteredProjects().filter(p => p.district === selectedDistrict);

    panel.innerHTML = `
      <div class="sl-detail-head">
        <div>
          <span class="chip">${escapeHtml(dMeta?.prov || 'Sri Lanka')} Province</span>
          <h3>${escapeHtml(selectedDistrict)} District</h3>
        </div>
        <button class="btn btn--amber btn--sm" id="btnAddProjectInDistrict" type="button">+ Add Project</button>
      </div>
      ${list.length === 0 ? `
        <div class="empty-state" style="padding:2rem 1.2rem; margin-top:1rem;">
          <strong style="color:var(--emerald-950);">No integrated projects logged in ${escapeHtml(selectedDistrict)} yet</strong>
          <p style="margin:0.4rem 0 0; font-size:0.86rem;">Click <strong>+ Add Project</strong> above to map a new consultancy, SIYB training, or market linkage initiative here.</p>
        </div>
      ` : `
        <div class="sl-project-list">
          ${list.map(p => `
            <article class="sl-project-card">
              <div class="sl-project-top">
                <span class="chip">${escapeHtml(p.partner)}</span>
                <div style="display:flex; gap:0.35rem; align-items:center;">
                  <span class="chip ${p.status === 'Active' ? 'chip--amber' : 'chip--neutral'}">${escapeHtml(p.status)}</span>
                  ${!p.isSeed ? `<button class="btn btn--ghost btn--sm" data-del-proj="${escapeHtml(p.id)}" type="button" style="color:var(--danger); padding:0.2rem 0.45rem;">✕</button>` : ''}
                </div>
              </div>
              <h4>${escapeHtml(p.title)}</h4>
              <div class="sl-project-meta">📅 ${escapeHtml(p.year)} · 🏷️ ${escapeHtml(p.sector)} · 👥 ${escapeHtml(p.beneficiaries)}</div>
              <p>${escapeHtml(p.desc)}</p>
            </article>
          `).join('')}
        </div>
      `}
      <div style="margin-top:1.25rem; padding-top:1rem; border-top:1px solid var(--border); display:flex; flex-wrap:wrap; gap:0.4rem; align-items:center;">
        <span style="font-size:0.78rem; color:var(--ink-500); font-weight:700; margin-right:0.25rem;">Jump to Active District:</span>
        ${[...new Set(getFilteredProjects().map(p => p.district))].map(name => `
          <button class="promo-dot-btn ${name === selectedDistrict ? 'active' : ''}" data-jump-dist="${escapeHtml(name)}" type="button">${escapeHtml(name)}</button>
        `).join('')}
      </div>
    `;

    $('btnAddProjectInDistrict')?.addEventListener('click', () => {
      const sel = $('projDistrict');
      if (sel) sel.value = selectedDistrict;
      $('projectModal')?.classList.add('open');
    });

    panel.querySelectorAll('[data-jump-dist]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedDistrict = btn.dataset.jumpDist;
        renderSriLankaMap();
        renderDistrictDetails();
      });
    });

    panel.querySelectorAll('[data-del-proj]').forEach(btn => {
      btn.addEventListener('click', () => {
        deleteCustomProject(btn.dataset.delProj);
        renderSriLankaMap();
        renderDistrictDetails();
      });
    });
  }

  function init() {
    renderTrainingModules();
    document.querySelectorAll('[data-tk-tab]').forEach(b => {
      b.addEventListener('click', () => switchToolkitTab(b.dataset.tkTab));
    });
    renderToolkitPanel();

    // Populate District dropdown inside Add Project modal
    const distSel = $('projDistrict');
    if (distSel) {
      distSel.innerHTML = SL_DISTRICTS.map(d => d.name).sort()
        .map(name => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join('');
    }

    // Filter chips
    document.querySelectorAll('[data-map-partner]').forEach(btn => {
      btn.addEventListener('click', () => {
        mapPartnerFilter = btn.dataset.mapPartner;
        document.querySelectorAll('[data-map-partner]').forEach(b => b.classList.toggle('active', b === btn));
        const filtered = getFilteredProjects();
        if (filtered.length && !filtered.some(p => p.district === selectedDistrict)) {
          selectedDistrict = filtered[0].district;
        }
        renderSriLankaMap();
        renderDistrictDetails();
      });
    });

    // Add Project form
    $('projectForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const newProj = {
        id: 'proj-custom-' + Date.now(),
        district: $('projDistrict').value,
        partner: $('projPartner').value.trim(),
        title: $('projTitle').value.trim(),
        year: $('projYear').value.trim() || '2026',
        sector: $('projSector').value.trim() || 'MSME Development',
        beneficiaries: $('projBeneficiaries').value.trim() || 'Local Entrepreneurs',
        status: $('projStatus').value,
        desc: $('projDesc').value.trim(),
        isSeed: false
      };
      saveCustomProject(newProj);
      selectedDistrict = newProj.district;
      mapPartnerFilter = 'all';
      document.querySelectorAll('[data-map-partner]').forEach(b => b.classList.toggle('active', b.dataset.mapPartner === 'all'));
      $('projectForm').reset();
      $('projectModal')?.classList.remove('open');
      renderSriLankaMap();
      renderDistrictDetails();
    });

    renderSriLankaMap();
    renderDistrictDetails();
  }

  return { init };
})();
window.BizToolkitsAndMap = BizToolkitsAndMap;
