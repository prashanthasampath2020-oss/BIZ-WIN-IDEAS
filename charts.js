/**
 * BIZ WIN IDEAS Lightweight Interactive SVG Chart Engine
 * Zero external dependencies — crisp vector rendering on all displays with interactive hover tooltips.
 */

const BizCharts = (() => {
  const PALETTE = {
    emerald: '#0F3D34',
    emeraldMid: '#197A63',
    emeraldLight: '#4EA892',
    amber: '#D98A2B',
    amberLight: '#F2C17A',
    sage: '#789A90',
    slate: '#596662',
    grid: 'rgba(15, 61, 52, 0.08)',
    ink: '#18201E'
  };

  function getTooltip() {
    let tip = document.getElementById('bizChartTooltip');
    if (!tip) {
      tip = document.createElement('div');
      tip.id = 'bizChartTooltip';
      tip.className = 'chart-tooltip';
      document.body.appendChild(tip);
    }
    return tip;
  }

  function showTooltip(e, html) {
    const tip = getTooltip();
    tip.innerHTML = html;
    tip.classList.add('visible');
    const pad = 14;
    const rect = tip.getBoundingClientRect();
    let left = e.clientX + pad;
    let top = e.clientY - rect.height - pad;
    if (left + rect.width > window.innerWidth - 10) left = e.clientX - rect.width - pad;
    if (top < 10) top = e.clientY + pad;
    tip.style.left = left + 'px';
    tip.style.top = top + 'px';
  }

  function hideTooltip() {
    const tip = document.getElementById('bizChartTooltip');
    if (tip) tip.classList.remove('visible');
  }

  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    return el;
  }

  /**
   * Combo Bar + Line Chart: Monthly Revenue Growth (%) & Linkage Value ($k)
   */
  function renderMonthlyCombo(container, data) {
    container.innerHTML = '';
    if (!data || data.length === 0) {
      container.innerHTML = '<div class="chart-empty">No matching records for this filter.</div>';
      return;
    }

    const W = 560, H = 260;
    const margin = { top: 24, right: 20, bottom: 38, left: 48 };
    const cw = W - margin.left - margin.right;
    const ch = H - margin.top - margin.bottom;

    const maxGrowth = Math.max(20, ...data.map(d => d.avgGrowth)) * 1.2;
    const maxValue = Math.max(1000, ...data.map(d => d.totalLinkage)) * 1.15;

    const svg = svgEl('svg', { viewBox: `0 0 ${W} ${H}`, class: 'chart-svg', role: 'img', 'aria-label': 'Monthly growth and market linkage chart' });
    const g = svgEl('g', { transform: `translate(${margin.left},${margin.top})` });
    svg.appendChild(g);

    // Horizontal grid lines
    const steps = 4;
    for (let i = 0; i <= steps; i++) {
      const y = ch - (i / steps) * ch;
      g.appendChild(svgEl('line', { x1: 0, y1: y, x2: cw, y2: y, stroke: PALETTE.grid, 'stroke-width': 1 }));
      const label = svgEl('text', {
        x: -8, y: y + 4, 'text-anchor': 'end', fill: PALETTE.slate, 'font-size': 11, 'font-family': 'inherit'
      });
      label.textContent = Math.round((maxGrowth * i) / steps) + '%';
      g.appendChild(label);
    }

    const slot = cw / data.length;
    const barW = Math.min(34, slot * 0.52);

    // Bars for Avg Revenue Growth (%)
    const linePts = [];
    data.forEach((d, idx) => {
      const cx = slot * idx + slot / 2;
      const barH = (d.avgGrowth / maxGrowth) * ch;
      const y = ch - barH;

      const rect = svgEl('rect', {
        x: cx - barW / 2, y, width: barW, height: Math.max(2, barH), rx: 6,
        fill: PALETTE.emeraldMid, opacity: 0.9, class: 'chart-hoverable'
      });
      rect.addEventListener('mousemove', (e) => {
        rect.setAttribute('opacity', '1');
        rect.setAttribute('fill', PALETTE.emerald);
        showTooltip(e, `
          <strong>${d.month}</strong><br>
          Avg. Revenue Growth: <b>+${d.avgGrowth.toFixed(1)}%</b><br>
          Market Linkages: <b>$${d.totalLinkage.toLocaleString()}</b><br>
          Businesses: <b>${d.count}</b>
        `);
      });
      rect.addEventListener('mouseleave', () => {
        rect.setAttribute('opacity', '0.9');
        rect.setAttribute('fill', PALETTE.emeraldMid);
        hideTooltip();
      });
      g.appendChild(rect);

      // X-axis label
      const xl = svgEl('text', {
        x: cx, y: ch + 22, 'text-anchor': 'middle', fill: PALETTE.slate, 'font-size': 12, 'font-weight': 600, 'font-family': 'inherit'
      });
      xl.textContent = d.month;
      g.appendChild(xl);

      // Line point for Market Linkage Value
      const ly = ch - (d.totalLinkage / maxValue) * ch;
      linePts.push({ x: cx, y: ly, d });
    });

    // Amber trend line overlay
    if (linePts.length > 1) {
      const dStr = linePts.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`)).join(' ');
      g.appendChild(svgEl('path', {
        d: dStr, fill: 'none', stroke: PALETTE.amber, 'stroke-width': 2.75,
        'stroke-linecap': 'round', 'stroke-linejoin': 'round'
      }));
    }

    linePts.forEach(({ x, y, d }) => {
      const dot = svgEl('circle', {
        cx: x, cy: y, r: 5, fill: '#FFFFFF', stroke: PALETTE.amber, 'stroke-width': 2.5, class: 'chart-hoverable'
      });
      dot.addEventListener('mousemove', (e) => {
        dot.setAttribute('r', 7);
        showTooltip(e, `
          <strong>${d.month} Linkage Value</strong><br>
          Total Value: <b>$${d.totalLinkage.toLocaleString()}</b><br>
          Avg. Growth: <b>+${d.avgGrowth.toFixed(1)}%</b>
        `);
      });
      dot.addEventListener('mouseleave', () => {
        dot.setAttribute('r', 5);
        hideTooltip();
      });
      g.appendChild(dot);
    });

    container.appendChild(svg);
  }

  /**
   * Donut Chart: Businesses by Journey Stage
   */
  function renderStageDonut(container, stages) {
    container.innerHTML = '';
    const total = stages.reduce((acc, s) => acc + s.value, 0);
    if (total === 0) {
      container.innerHTML = '<div class="chart-empty">No stage data available.</div>';
      return;
    }

    const wrap = document.createElement('div');
    wrap.className = 'donut-layout';

    const size = 210, cx = 105, cy = 105, r = 74, strokeW = 28;
    const circumference = 2 * Math.PI * r;
    const svg = svgEl('svg', { viewBox: `0 0 ${size} ${size}`, class: 'donut-svg', role: 'img', 'aria-label': 'Businesses by stage donut chart' });

    let offset = 0;
    stages.forEach((s) => {
      if (s.value === 0) return;
      const frac = s.value / total;
      const dash = frac * circumference;
      const circle = svgEl('circle', {
        cx, cy, r, fill: 'none', stroke: s.color, 'stroke-width': strokeW,
        'stroke-dasharray': `${dash} ${circumference}`,
        'stroke-dashoffset': -offset,
        transform: `rotate(-90 ${cx} ${cy})`,
        class: 'chart-hoverable'
      });
      circle.addEventListener('mousemove', (e) => {
        circle.setAttribute('stroke-width', strokeW + 5);
        showTooltip(e, `<strong>${s.label}</strong><br>${s.value} businesses (<b>${Math.round(frac * 100)}%</b>)`);
      });
      circle.addEventListener('mouseleave', () => {
        circle.setAttribute('stroke-width', strokeW);
        hideTooltip();
      });
      svg.appendChild(circle);
      offset += dash;
    });

    // Center total text
    const tNum = svgEl('text', { x: cx, y: cy + 2, 'text-anchor': 'middle', fill: PALETTE.ink, 'font-size': 28, 'font-weight': 800, 'font-family': 'inherit' });
    tNum.textContent = total;
    svg.appendChild(tNum);
    const tLbl = svgEl('text', { x: cx, y: cy + 20, 'text-anchor': 'middle', fill: PALETTE.slate, 'font-size': 11, 'font-weight': 600, 'font-family': 'inherit' });
    tLbl.textContent = 'BUSINESSES';
    svg.appendChild(tLbl);

    wrap.appendChild(svg);

    const legend = document.createElement('div');
    legend.className = 'donut-legend';
    stages.forEach((s) => {
      const pct = Math.round((s.value / total) * 100);
      const row = document.createElement('div');
      row.className = 'donut-legend-row';
      row.innerHTML = `
        <span class="legend-swatch" style="background:${s.color}"></span>
        <span class="legend-name">${s.label}</span>
        <span class="legend-val"><b>${s.value}</b> <small>(${pct}%)</small></span>
      `;
      legend.appendChild(row);
    });
    wrap.appendChild(legend);
    container.appendChild(wrap);
  }

  /**
   * Horizontal Bar Chart: Sector Linkage & Revenue Performance
   */
  function renderSectorBars(container, sectors) {
    container.innerHTML = '';
    if (!sectors || sectors.length === 0) {
      container.innerHTML = '<div class="chart-empty">No sector records yet.</div>';
      return;
    }

    const maxVal = Math.max(100, ...sectors.map(s => s.value));
    const list = document.createElement('div');
    list.className = 'hbar-list';

    sectors.slice(0, 6).forEach((s, idx) => {
      const pct = Math.round((s.value / maxVal) * 100);
      const row = document.createElement('div');
      row.className = 'hbar-row';
      row.innerHTML = `
        <div class="hbar-meta">
          <span class="hbar-title">${s.label}</span>
          <span class="hbar-stat">$${s.value.toLocaleString()} <small>· ${s.count} SME${s.count === 1 ? '' : 's'}</small></span>
        </div>
        <div class="hbar-track">
          <div class="hbar-fill" style="width:${pct}%; background:${idx === 0 ? PALETTE.amber : idx % 2 === 0 ? PALETTE.emerald : PALETTE.emeraldMid}"></div>
        </div>
      `;
      row.addEventListener('mousemove', (e) => {
        showTooltip(e, `<strong>${s.label}</strong><br>Total Linkage Value: <b>$${s.value.toLocaleString()}</b><br>Avg. Growth: <b>+${s.avgGrowth.toFixed(1)}%</b><br>Trainees: <b>${s.trainees}</b>`);
      });
      row.addEventListener('mouseleave', hideTooltip);
      list.appendChild(row);
    });

    container.appendChild(list);
  }

  /**
   * M&E Service Target vs Actual Progress Bars
   */
  function renderServiceTargets(container, items) {
    container.innerHTML = '';
    const list = document.createElement('div');
    list.className = 'me-target-list';

    items.forEach((item) => {
      const pct = Math.min(100, Math.round((item.actual / item.target) * 100));
      const row = document.createElement('div');
      row.className = 'me-target-row';
      const tone = pct >= 90 ? '#197A63' : pct >= 75 ? '#D98A2B' : '#0F3D34';
      row.innerHTML = `
        <div class="me-target-top">
          <span class="me-target-name">${item.name}</span>
          <span class="me-target-pct" style="color:${tone}">${pct}% <small>(${item.actual}/${item.target} ${item.metricLabel})</small></span>
        </div>
        <div class="hbar-track">
          <div class="hbar-fill" style="width:${pct}%; background:${tone}"></div>
        </div>
      `;
      list.appendChild(row);
    });

    container.appendChild(list);
  }

  return {
    PALETTE,
    renderMonthlyCombo,
    renderStageDonut,
    renderSectorBars,
    renderServiceTargets
  };
})();
