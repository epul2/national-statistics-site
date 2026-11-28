// HTML for each section, built from the figures in data.js. Every value is
// escaped before it goes into the page. Views are pure functions of the data
// and the reader's choices (year, search text, sort, compare picks), so the
// page the screenshots show is exactly the code in this file.

import {
  KPI,
  GROWTH_SERIES,
  GDP_PC_SERIES,
  HDI_SERIES,
  POP_SERIES,
  TRADE,
  TOP_EXPORT_GOODS_2025,
  TOP_EXPORT_DESTINATIONS_2025,
  TOP_IMPORT_ORIGINS_2025,
  LABOUR,
  WELLBEING_2025,
  GEOGRAPHY,
  PROVINCES_2025,
  SOURCES,
  EDITION_YEAR,
  COMPARE_YEAR,
} from './data.js';
import { barChart, groupedBars, sparkline } from './charts.js';

const escape = (s) => String(s).replace(/[&<>\"']/g, (c) => `&#${c.charCodeAt(0)};`);

const fmtInt = (n) => n.toLocaleString('en-US');
const fmtPct = (n) => `${n.toFixed(2)}%`;
const fmt1 = (n) => n.toFixed(1);

// Change between the two published years, computed from the data, never typed.
function delta(cur, prev, kind) {
  if (kind === 'pts') {
    const d = cur - prev;
    return `${d >= 0 ? '+' : '−'}${Math.abs(d).toFixed(2)} pts`;
  }
  const d = ((cur - prev) / prev) * 100;
  return `${d >= 0 ? '+' : '−'}${Math.abs(d).toFixed(1)}%`;
}

function yearToggle(year) {
  return `<div class="yeartoggle" role="group" aria-label="Reference year">
  <span>Reference year:</span>
  <button type="button" data-year="2025" aria-pressed="${year === 2025}">2025</button>
  <button type="button" data-year="2024" aria-pressed="${year === 2024}">2024</button>
  <span class="yeartoggle-note">Every figure below is from the year you pick.</span>
</div>`;
}

function kpiCard(title, value, change, source, sparkValues) {
  return `<article class="kpi">
  <h3>${escape(title)}</h3>
  <p class="kpi-value">${escape(value)}</p>
  <p class="kpi-delta">${escape(change)}</p>
  ${sparkline(sparkValues)}
  <p class="kpi-source">${escape(source)}</p>
</article>`;
}

function sectionHead(kicker, title, intro) {
  return `<p class="kicker">${escape(kicker)}</p>
<h1>${escape(title)}</h1>
<p class="lede">${escape(intro)}</p>`;
}

export function overview(year) {
  const k = KPI[year];
  const other = year === 2025 ? 2024 : 2025;
  const o = KPI[other];
  const surplusNote =
    year === 2025
      ? 'US$41.05 billion — 68 straight months of surplus since May 2020'
      : 'US$31.33 billion';
  return `${sectionHead('Indonesia · 2025 edition', `${k.populationNote} people across 17,380 islands.`, 'One archipelago, one economy, one set of official numbers. Every figure below is a published BPS statistic with its source and year — nothing estimated.')}
${yearToggle(year)}
<div class="kpis">
${kpiCard('Population', k.populationNote, `${delta(k.population, o.population, 'pct')} vs ${other}`, `BPS, SUPAS ${year}`, [270.2, 281.6, 284.67])}
${kpiCard('GDP', `Rp ${fmtInt(k.gdpRpTn)} trillion`, `${delta(k.gdpRpTn, o.gdpRpTn, 'pct')} vs ${other}`, `BPS, ${year}`, [19588.4, 22139.0, 23821.1])}
${kpiCard('GDP growth', fmtPct(k.growth), `${delta(k.growth, o.growth, 'pts')} vs ${other}`, `BPS, ${year}`, [-2.07, 3.69, 5.31, 5.05, 5.03, 5.11])}
${kpiCard('GDP per capita', `US$${fmtInt(k.gdpPerCapitaUsd)}`, `${delta(k.gdpPerCapitaUsd, o.gdpPerCapitaUsd, 'pct')} vs ${other}`, `BPS, ${year}`, [3886.6, 4960.3, 5083.4])}
${kpiCard('Inflation (Dec, yoy)', fmtPct(k.inflation), `${delta(k.inflation, o.inflation, 'pts')} vs ${other}`, `BPS, Dec ${year}`, [1.57, 2.92])}
${kpiCard('Unemployment (Aug)', fmtPct(k.unemployment), `${delta(k.unemployment, o.unemployment, 'pts')} vs ${other}`, `BPS Sakernas, Aug ${year}`, [5.32, 4.91, 4.85])}
${kpiCard('Poverty (Mar)', fmtPct(k.poverty), `${delta(k.poverty, o.poverty, 'pts')} vs ${other}`, `BPS, Mar ${year}`, [9.36, 9.03, 8.47])}
${kpiCard('Human Development Index', fmt1(k.hdi), `${delta(k.hdi, o.hdi, 'pts')} vs ${other}`, `BPS, ${year}`, [73.77, 74.39, 75.02, 75.9])}
</div>
<div class="panels">
  <section class="panel">
    <h2>Population, 2020–2025</h2>
    ${barChart(POP_SERIES.map((d) => ({ label: String(d.year), value: d.value })), (v) => `${v.toFixed(1)}m`, 'Million people. 2020: Census; 2024: BPS; 2025: BPS, SUPAS 2025.')}
    <p><a href="#/population">Population in full &rarr;</a></p>
  </section>
  <section class="panel">
    <h2>Real GDP growth, 2020–2025</h2>
    ${barChart(GROWTH_SERIES.map((d) => ({ label: String(d.year), value: d.value })), (v) => `${v.toFixed(2)}%`, 'Percent, year on year. Source: BPS.')}
    <p><a href="#/economy">The economy in full &rarr;</a></p>
  </section>
</div>
<section class="panel">
  <h2>At a glance</h2>
  <dl class="facts">
    <dt>Land area</dt><dd>1,890,179.78 km² <span class="src">BPS</span></dd>
    <dt>Islands</dt><dd>17,380 <span class="src">BPS</span></dd>
    <dt>Regional languages</dt><dd>718 <span class="src">BPS</span></dd>
    <dt>Provinces</dt><dd>38 <span class="src">BPS, 2025</span></dd>
    <dt>Share of people on Java</dt><dd>55.65% <span class="src">BPS, SUPAS 2025</span></dd>
    <dt>Trade surplus, ${year}</dt><dd>${surplusNote} <span class="src">BPS${year === 2025 ? ', 2 Feb 2026' : ''}</span></dd>
  </dl>
  <p><a href="#/regions">Explore the provinces &rarr;</a> <a href="#/sources">Check every source &rarr;</a></p>
</section>`;
}

export function population() {
  return `${sectionHead('Population', '284.67 million people — the world’s fourth largest.', 'Counted by BPS in the 2025 Intercensal Population Survey (SUPAS). The 2020 census counted 270.20 million; the population has grown about 1% a year since.')}
<div class="stats">
  <div class="stat"><strong>284,667,253</strong><span>people, 2025 · BPS, SUPAS 2025</span></div>
  <div class="stat"><strong>281.6 million</strong><span>people, 2024 · BPS</span></div>
  <div class="stat"><strong>270.20 million</strong><span>people, 2020 census · BPS</span></div>
  <div class="stat"><strong>55.65%</strong><span>live on Java · BPS, SUPAS 2025</span></div>
</div>
<section class="panel">
  <h2>Population by year</h2>
  ${barChart(POP_SERIES.map((d) => ({ label: String(d.year), value: d.value })), (v) => `${v.toFixed(1)}m`, 'Million people. 2020: Population Census; 2024: BPS; 2025: BPS, SUPAS 2025.')}
</section>
<section class="panel">
  <h2>The five largest provinces, 2025</h2>
  <p>West Java alone holds more people than Spain (47.8 million). East Java holds more than Poland (37.8 million). Source: BPS, SUPAS 2025.</p>
  ${provinceTable(PROVINCES_2025.slice(0, 5), 'pop-desc')}
  <p><a href="#/regions">All eight provinces with published figures, with search, sort and compare &rarr;</a></p>
</section>`;
}

export function economy(year) {
  const k = KPI[year];
  const release = year === 2025 ? '5 February 2026' : '5 February 2025';
  return `${sectionHead('Economy', `An economy of Rp ${fmtInt(k.gdpRpTn)} trillion, growing ${fmtPct(k.growth)}.`, `GDP at current prices, ${year}, published by BPS on ${release}. Growth has held above 5% every year since 2022.`)}
${yearToggle(year)}
<div class="stats">
  <div class="stat"><strong>Rp ${fmtInt(k.gdpRpTn)} trillion</strong><span>GDP at current prices, ${year} · BPS</span></div>
  <div class="stat"><strong>${fmtPct(k.growth)}</strong><span>real growth, ${year} · BPS</span></div>
  <div class="stat"><strong>US$${fmtInt(k.gdpPerCapitaUsd)}</strong><span>GDP per capita, ${year} · BPS</span></div>
  <div class="stat"><strong>${fmtPct(k.inflation)}</strong><span>inflation, Dec ${year} (yoy) · BPS</span></div>
</div>
<section class="panel">
  <h2>Real GDP growth, 2020–2025</h2>
  ${barChart(GROWTH_SERIES.map((d) => ({ label: String(d.year), value: d.value })), (v) => `${v.toFixed(2)}%`, 'Percent, year on year. 2020 contracted 2.07% in the pandemic; 2021 recovered 3.69%. Source: BPS.')}
</section>
<section class="panel">
  <h2>GDP per capita, nominal US$</h2>
  ${barChart(GDP_PC_SERIES.map((d) => ({ label: String(d.year), value: d.value })), (v) => `$${fmtInt(v)}`, '2020: World Bank WDI. 2024–2025: BPS.')}
  <p>On a purchasing-power basis, GDP per capita was US$16,515 in 2024 (World Bank). Nominal GDP was US$1.40 trillion in 2024; US$4.67 trillion in PPP terms.</p>
</section>`;
}

export function labour(year) {
  const l = LABOUR[year];
  const other = year === 2025 ? 2024 : 2025;
  const lo = LABOUR[other];
  return `${sectionHead('Labour', `${fmt1(l.labourForce)} million people in the labour force.`, `National Labour Force Survey (Sakernas), August ${year}. The open unemployment rate was ${fmtPct(l.tpt)} — ${fmt1(l.unemployed)} million people.`)}
${yearToggle(year)}
<div class="stats">
  <div class="stat"><strong>${fmt1(l.workingAge)} million</strong><span>working-age population, Aug ${year} · BPS</span></div>
  <div class="stat"><strong>${fmt1(l.labourForce)} million</strong><span>labour force, Aug ${year} · BPS</span></div>
  <div class="stat"><strong>${fmt1(l.employed)} million</strong><span>employed, Aug ${year} · BPS</span></div>
  <div class="stat"><strong>${fmt1(l.unemployed)} million</strong><span>unemployed, Aug ${year} · BPS</span></div>
  <div class="stat"><strong>${fmtPct(l.tpt)}</strong><span>open unemployment rate, Aug ${year} · BPS (${delta(l.tpt, lo.tpt, 'pts')} vs Aug ${other})</span></div>
  <div class="stat"><strong>${fmtPct(l.tpak)}</strong><span>labour-force participation rate, Aug ${year} · BPS</span></div>
</div>
<section class="panel">
  <h2>Where the rate is highest and lowest</h2>
  <p>In August 2025 the highest provincial unemployment was Papua at 6.96% and the lowest was Bali at 1.49% (BPS, Sakernas). Youth unemployment (ages 15–24) was 17.32% in August 2024 — the highest of any age group (BPS).</p>
</section>`;
}

export function wellbeing() {
  return `${sectionHead('Wellbeing', 'A Human Development Index of 75.90 — and still climbing.', 'BPS, 5 November 2025. The index has risen every year since 2022, on all three of its components: a longer life, more schooling, and higher real spending.')}
<div class="stats">
  <div class="stat"><strong>75.90</strong><span>HDI, 2025 · BPS (2024: 75.02)</span></div>
  <div class="stat"><strong>74.47 years</strong><span>life expectancy at birth, 2025 · BPS</span></div>
  <div class="stat"><strong>13.30 years</strong><span>expected years of schooling, 2025 · BPS</span></div>
  <div class="stat"><strong>9.07 years</strong><span>mean years of schooling, 2025 · BPS</span></div>
  <div class="stat"><strong>Rp 12,802,000</strong><span>real expenditure per capita per year, 2025 · BPS</span></div>
</div>
<section class="panel">
  <h2>Human Development Index, 2022–2025</h2>
  ${barChart(HDI_SERIES.map((d) => ({ label: String(d.year), value: d.value })), (v) => v.toFixed(2), 'BPS. Category: high.')}
</section>
<section class="panel">
  <h2>Poverty is falling</h2>
  <p>The poverty rate was 9.03% in March 2024, 8.47% in March 2025, and 8.25% in September 2025 (BPS). DKI Jakarta has the country’s highest HDI at 85.05 in 2025 (2024: 84.15).</p>
</section>`;
}

export function trade(year) {
  const t = TRADE[year];
  const headline =
    year === 2025
      ? 'A US$41.05 billion surplus — 68 months in a row.'
      : 'A US$31.33 billion surplus in 2024.';
  const lede =
    year === 2025
      ? 'January–December 2025, published by BPS on 2 February 2026. The surplus has run without a break since May 2020, carried by non-oil goods while oil and gas still run a deficit (US$19.70 billion in 2025).'
      : 'January–December 2024, published by BPS. The surplus has run without a break since May 2020, carried by non-oil goods while oil and gas ran a deficit of US$20.40 billion in 2024.';
  return `${sectionHead('Trade', headline, lede)}
${yearToggle(year)}
<div class="stats">
  <div class="stat"><strong>US$${fmt1(t.exports)} billion</strong><span>exports, ${year} · BPS</span></div>
  <div class="stat"><strong>US$${fmt1(t.imports)} billion</strong><span>imports, ${year} · BPS</span></div>
  <div class="stat"><strong>US$${fmt1(t.surplus)} billion</strong><span>trade surplus, ${year} · BPS</span></div>
  <div class="stat"><strong>US$${fmt1(t.nonOilExports)} billion</strong><span>non-oil exports, ${year} · BPS</span></div>
</div>
<section class="panel">
  <h2>Exports, imports and surplus, 2024 vs 2025</h2>
  ${groupedBars(
    [
      { label: 'Exports', values: [{ label: '2024', value: TRADE[2024].exports }, { label: '2025', value: TRADE[2025].exports }] },
      { label: 'Imports', values: [{ label: '2024', value: TRADE[2024].imports }, { label: '2025', value: TRADE[2025].imports }] },
      { label: 'Surplus', values: [{ label: '2024', value: TRADE[2024].surplus }, { label: '2025', value: TRADE[2025].surplus }] },
    ],
    (v) => `$${v.toFixed(0)}bn`,
    'US$ billion. Exports rose 6.15% in 2025; imports rose 2.83%. Source: BPS.',
  )}
  <p>Manufactured goods drove the export gain: US$227.10 billion in 2025, up 14.47% (BPS).</p>
</section>
<div class="panels">
  <section class="panel">
    <h2>Top export goods, 2025</h2>
    ${rankTable(TOP_EXPORT_GOODS_2025.map((g) => [g.good, `US$${g.value.toFixed(2)}bn`]))}
    <p class="src">Source: BPS, 2 Feb 2026.</p>
  </section>
  <section class="panel">
    <h2>Top export destinations, 2025</h2>
    ${rankTable(TOP_EXPORT_DESTINATIONS_2025.map((d) => [d.country, `US$${d.value.toFixed(2)}bn`]))}
    <h2>Top import origins, 2025</h2>
    ${rankTable(TOP_IMPORT_ORIGINS_2025.map((d) => [d.country, `US$${d.value.toFixed(2)}bn`]))}
    <p class="src">Non-oil trade. China took 41.6% of non-oil imports. Source: BPS, 2 Feb 2026.</p>
  </section>
</div>`;
}

function rankTable(rows) {
  return `<table class="table"><tbody>${rows
    .map(([a, b], i) => `<tr><td>${i + 1}</td><td>${escape(a)}</td><td class="num">${escape(b)}</td></tr>`)
    .join('')}</tbody></table>`;
}

export function provinceTable(provinces, sortKey) {
  const total = KPI[EDITION_YEAR].population;
  const rows = provinces
    .map((p, i) => {
      const share = (p.population / total) * 100;
      return `<tr><td>${i + 1}</td><td>${escape(p.name)}</td><td class="num">${fmtInt(p.population)}</td><td class="num">${share.toFixed(2)}%</td></tr>`;
    })
    .join('');
  return `<table class="table">
<thead><tr><th>#</th><th>Province</th><th class="num">Population, 2025</th><th class="num">Share of Indonesia</th></tr></thead>
<tbody>${rows}</tbody></table>
<p class="src">Source: BPS, SUPAS 2025. Shares computed from the published populations and the national total of 284,667,253.</p>`;
}

export function regions(state) {
  const q = state.query.trim().toLowerCase();
  let list = PROVINCES_2025.filter((p) => !q || p.name.toLowerCase().includes(q));
  if (state.sort === 'pop-asc') list = [...list].sort((a, b) => a.population - b.population);
  else if (state.sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  else list = [...list].sort((a, b) => b.population - a.population);
  const a = PROVINCES_2025.find((p) => p.name === state.compareA);
  const b = PROVINCES_2025.find((p) => p.name === state.compareB);
  const total = KPI[EDITION_YEAR].population;
  const optionsFor = (picked) =>
    PROVINCES_2025.map(
      (p) => `<option value="${escape(p.name)}"${p.name === picked ? ' selected' : ''}>${escape(p.name)}</option>`,
    ).join('');
  const bigger = a.population >= b.population ? a : b;
  const smaller = a.population >= b.population ? b : a;
  const compare =
    a && b
      ? `<table class="table"><thead><tr><th></th><th>${escape(a.name)}</th><th>${escape(b.name)}</th></tr></thead><tbody>
<tr><td>Population, 2025</td><td class="num">${fmtInt(a.population)}</td><td class="num">${fmtInt(b.population)}</td></tr>
<tr><td>Share of Indonesia</td><td class="num">${((a.population / total) * 100).toFixed(2)}%</td><td class="num">${((b.population / total) * 100).toFixed(2)}%</td></tr>
<tr><td>Difference</td><td class="num" colspan="2">${escape(bigger.name)} has ${fmtInt(bigger.population - smaller.population)} more people — ${(bigger.population / smaller.population).toFixed(1)}× as many as ${escape(smaller.name)}.</td></tr>
</tbody></table>`
      : '<p>Pick two provinces to compare them.</p>';
  return `${sectionHead('Regions', 'Thirty-eight provinces, from 50.94 million to 550,308 people.', 'Published populations for 2025 (BPS, SUPAS 2025). Shown here are the five largest and the three smallest provinces; the full 38-province table is published by BPS.')}
<div class="controls">
  <label>Search provinces <input type="search" id="prov-search" value="${escape(state.query)}" placeholder="Type a province name" autocomplete="off"></label>
  <label>Sort by
    <select id="prov-sort">
      <option value="pop-desc" ${state.sort === 'pop-desc' ? 'selected' : ''}>Largest first</option>
      <option value="pop-asc" ${state.sort === 'pop-asc' ? 'selected' : ''}>Smallest first</option>
      <option value="name" ${state.sort === 'name' ? 'selected' : ''}>Name A–Z</option>
    </select>
  </label>
</div>
${list.length ? provinceTable(list, state.sort) : '<p>No province matches that search. Try “Java” or “Papua”.</p>'}
<section class="panel">
  <h2>Compare two provinces</h2>
  <div class="controls">
    <label>First <select id="compare-a">${optionsFor(state.compareA)}</select></label>
    <label>Second <select id="compare-b">${optionsFor(state.compareB)}</select></label>
  </div>
  ${compare}
  <p class="src">Populations: BPS, SUPAS 2025. West Java (50,942,801) holds more people than Spain; South Papua (550,308) holds fewer than a mid-sized city.</p>
</section>`;
}

export function sources(state) {
  const q = state.query.trim().toLowerCase();
  const list = SOURCES.filter(
    (s) => !q || s.figure.toLowerCase().includes(q) || s.source.toLowerCase().includes(q),
  );
  return `${sectionHead('Sources', 'Every figure, and where it came from.', 'This site publishes only official statistics. Each figure below names the publication and the release date, so any reader can check it. Nothing on this site is estimated by us.')}
<div class="controls">
  <label>Find a figure <input type="search" id="source-search" value="${escape(state.query)}" placeholder="Try “poverty”, “exports” or “HDI”" autocomplete="off"></label>
</div>
<p>${list.length} of ${SOURCES.length} sources shown.</p>
<table class="table sources-table"><thead><tr><th>Figure</th><th>Source</th><th>Released</th></tr></thead><tbody>
${list.map((s) => `<tr><td>${escape(s.figure)}</td><td>${escape(s.source)}</td><td>${escape(s.released)}</td></tr>`).join('')}
</tbody></table>
${list.length === 0 ? '<p>No source matches that search.</p>' : ''}
<p>Publisher: BPS–Statistics Indonesia (Badan Pusat Statistik), <span class="src">bps.go.id</span>, except the 2020 GDP-per-capita figure, which is from the World Bank’s World Development Indicators. This almanac is independent and is not affiliated with BPS.</p>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no section at this address. <a href="#/">Back to the overview</a>.</p>`;
}
