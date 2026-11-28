// Archipelago in Numbers — the figures.
//
// Every figure below is a published official statistic from BPS-Statistics
// Indonesia (Badan Pusat Statistik), with its reference year. Nothing here is
// estimated, projected by us, or invented. Where a figure comes from another
// publisher it is labelled (World Bank). The headline year is 2025: the latest
// year with a complete set of published figures. 2024 is shown beside it so
// the reader can see the change.

export const COUNTRY = 'Indonesia';
export const EDITION_YEAR = 2025;
export const COMPARE_YEAR = 2024;

// Headline indicators, by reference year. Sources per indicator are in SOURCES.
export const KPI = {
  2025: {
    population: 284667253,
    populationNote: '284.67 million',
    gdpRpTn: 23821.1,
    growth: 5.11,
    gdpPerCapitaRp: 83.7,
    gdpPerCapitaUsd: 5083.4,
    inflation: 2.92,
    unemployment: 4.85,
    poverty: 8.47,
    hdi: 75.9,
    exports: 282.91,
    imports: 241.86,
    surplus: 41.05,
  },
  2024: {
    population: 281600000,
    populationNote: '281.6 million',
    gdpRpTn: 22139.0,
    growth: 5.03,
    gdpPerCapitaRp: 78.6,
    gdpPerCapitaUsd: 4960.3,
    inflation: 1.57,
    unemployment: 4.91,
    poverty: 9.03,
    hdi: 75.02,
    exports: 266.53,
    imports: 235.2,
    surplus: 31.33,
  },
};

// Real GDP growth, % year on year (BPS).
export const GROWTH_SERIES = [
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.69 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
  { year: 2025, value: 5.11 },
];

// GDP per capita, nominal US$ (BPS for 2024-2025; World Bank WDI for 2020).
export const GDP_PC_SERIES = [
  { year: 2020, value: 3886.6, source: 'World Bank WDI' },
  { year: 2024, value: 4941.9, source: 'BPS' },
  { year: 2025, value: 5083.4, source: 'BPS' },
];

// Human Development Index (BPS).
export const HDI_SERIES = [
  { year: 2022, value: 73.77 },
  { year: 2023, value: 74.39 },
  { year: 2024, value: 75.02 },
  { year: 2025, value: 75.9 },
];

// Population, million (2020 census; BPS 2024; BPS SUPAS 2025).
export const POP_SERIES = [
  { year: 2020, value: 270.2, source: 'Census 2020' },
  { year: 2024, value: 281.6, source: 'BPS' },
  { year: 2025, value: 284.67, source: 'BPS, SUPAS 2025' },
];

// Trade, US$ billion (BPS).
export const TRADE = {
  2025: { exports: 282.91, imports: 241.86, surplus: 41.05, nonOilExports: 269.84, mfgExports: 227.1 },
  // 2024 manufacturing exports are not shown: BPS published the 2025 value
  // (US$227.10bn, +14.47%) but not the 2024 level in the release we read.
  2024: { exports: 266.53, imports: 235.2, surplus: 31.33, nonOilExports: 250.65, mfgExports: null },
};

export const TOP_EXPORT_GOODS_2025 = [
  { good: 'Animal & vegetable fats and oils', value: 34.06 },
  { good: 'Mineral fuels', value: 28.01 },
  { good: 'Iron and steel', value: 18.44 },
  { good: 'Nickel and articles thereof', value: 9.63 },
  { good: 'Footwear', value: 6.66 },
];

export const TOP_EXPORT_DESTINATIONS_2025 = [
  { country: 'China', value: 64.82 },
  { country: 'United States', value: 30.96 },
  { country: 'India', value: 18.32 },
];

export const TOP_IMPORT_ORIGINS_2025 = [
  { country: 'China', value: 86.99 },
  { country: 'Japan', value: 14.42 },
  { country: 'United States', value: 9.84 },
];

// Labour force, August (BPS, Sakernas). Millions of people, except rates.
export const LABOUR = {
  2025: { workingAge: 218.17, labourForce: 154.0, employed: 146.54, unemployed: 7.46, tpt: 4.85, tpak: 70.59 },
  2024: { workingAge: 215.37, labourForce: 152.11, employed: 144.64, unemployed: 7.47, tpt: 4.91, tpak: 70.6 },
};

// Wellbeing components, 2025 (BPS, HDI release 5 Nov 2025).
export const WELLBEING_2025 = {
  hdi: 75.9,
  lifeExpectancy: 74.47,
  expectedSchooling: 13.3,
  meanSchooling: 9.07,
  realExpenditureRp: 12802000,
};

// Geography (BPS).
export const GEOGRAPHY = {
  landAreaKm2: 1890179.78,
  islands: 17380,
  languages: 718,
  provinces: 38,
  javaSharePct: 55.65,
};

// Provinces with published 2025 populations (BPS, SUPAS 2025): the five largest
// and the three smallest. Share of the national total is computed, not typed.
export const PROVINCES_2025 = [
  { name: 'West Java', population: 50942801 },
  { name: 'East Java', population: 42111119 },
  { name: 'Central Java', population: 38261423 },
  { name: 'North Sumatra', population: 15801821 },
  { name: 'Banten', population: 12582516 },
  { name: 'Southwest Papua', population: 637189 },
  { name: 'West Papua', population: 588374 },
  { name: 'South Papua', population: 550308 },
];

// Every figure's provenance: what it is, where it was published, when.
export const SOURCES = [
  { figure: 'Population 2025 — 284,667,253', source: 'BPS, Intercensal Population Survey (SUPAS) 2025', released: '2025' },
  { figure: 'Population 2024 — 281.6 million', source: 'BPS', released: '2024' },
  { figure: 'Population 2020 — 270.20 million', source: 'BPS, Population Census 2020', released: '2020' },
  { figure: 'GDP 2025 — Rp 23,821.1 trillion; growth 5.11%', source: 'BPS, Berita Resmi Statistik (economic growth)', released: '5 Feb 2026' },
  { figure: 'GDP 2024 — Rp 22,139.0 trillion; growth 5.03%', source: 'BPS, Berita Resmi Statistik (economic growth)', released: '5 Feb 2025' },
  { figure: 'GDP growth 2020–2023', source: 'BPS, Berita Resmi Statistik (economic growth)', released: '2021–2024' },
  { figure: 'GDP per capita 2025 — Rp 83.7 million (US$5,083.4)', source: 'BPS, Berita Resmi Statistik', released: '5 Feb 2026' },
  { figure: 'GDP per capita 2024 — Rp 78.6 million (US$4,960.3)', source: 'BPS, Berita Resmi Statistik', released: '5 Feb 2025' },
  { figure: 'GDP per capita 2020 — US$3,886.6', source: 'World Bank, World Development Indicators', released: '2024' },
  { figure: 'Inflation, Dec 2025 (yoy) — 2.92%; Dec 2024 — 1.57%', source: 'BPS, Consumer Price Index, via Bank Indonesia', released: '5 Jan 2026' },
  { figure: 'Unemployment (TPT), Aug 2025 — 4.85%; Aug 2024 — 4.91%', source: 'BPS, Sakernas (National Labour Force Survey)', released: 'Nov 2025' },
  { figure: 'Labour force, Aug 2025 — 154.00 million; employed 146.54 million', source: 'BPS, Keadaan Angkatan Kerja Agustus 2025', released: '2025' },
  { figure: 'Poverty, Mar 2025 — 8.47%; Mar 2024 — 9.03%', source: 'BPS, Berita Resmi Statistik (poverty)', released: '2025' },
  { figure: 'Poverty, Sep 2025 — 8.25%', source: 'BPS, via Ministry of Finance release', released: '2026' },
  { figure: 'HDI 2025 — 75.90; life expectancy 74.47 years', source: 'BPS, Berita Resmi Statistik (HDI)', released: '5 Nov 2025' },
  { figure: 'HDI 2022–2024 — 73.77 / 74.39 / 75.02', source: 'BPS, Berita Resmi Statistik (HDI)', released: '2023–2025' },
  { figure: 'Highest provincial HDI 2025 — DKI Jakarta 85.05', source: 'BPS, HDI by province', released: '2025' },
  { figure: 'Trade 2025 — exports US$282.91bn, imports US$241.86bn, surplus US$41.05bn', source: 'BPS, Berita Resmi Statistik (trade)', released: '2 Feb 2026' },
  { figure: 'Trade 2024 — exports US$266.53bn, imports US$235.20bn, surplus US$31.33bn', source: 'BPS, Berita Resmi Statistik (trade)', released: '2025' },
  { figure: 'Provinces by population 2025', source: 'BPS, SUPAS 2025', released: '2025' },
  { figure: 'Land area 1,890,179.78 km²; 17,380 islands; 718 languages; 38 provinces', source: 'BPS', released: '2024–2025' },
  { figure: 'Java share of population — 55.65%', source: 'BPS, SUPAS 2025', released: '2025' },
];
