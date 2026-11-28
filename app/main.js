// Archipelago in Numbers — routing and controls.
//
// Hash routes, one per section:
//   #/            overview (year picker: 2025 / 2024)
//   #/population  population
//   #/economy     economy (year picker)
//   #/labour      labour (year picker)
//   #/wellbeing   wellbeing
//   #/trade       trade (year picker)
//   #/regions     provinces: search, sort, compare two provinces
//   #/sources     every source, with a find-a-figure search
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { overview, population, economy, labour, wellbeing, trade, regions, sources, missing } from './views.js';

const app = document.getElementById('app');

const state = {
  year: 2025,
  provQuery: '',
  provSort: 'pop-desc',
  compareA: 'West Java',
  compareB: 'South Papua',
  srcQuery: '',
};

const TITLES = {
  '': 'Archipelago in Numbers — Indonesia’s official statistics, 2025 edition',
  population: 'Population | Archipelago in Numbers',
  economy: 'Economy | Archipelago in Numbers',
  labour: 'Labour | Archipelago in Numbers',
  wellbeing: 'Wellbeing | Archipelago in Numbers',
  trade: 'Trade | Archipelago in Numbers',
  regions: 'Regions | Archipelago in Numbers',
  sources: 'Sources | Archipelago in Numbers',
};

function viewFor(route) {
  switch (route) {
    case 'population':
      return population();
    case 'economy':
      return economy(state.year);
    case 'labour':
      return labour(state.year);
    case 'wellbeing':
      return wellbeing();
    case 'trade':
      return trade(state.year);
    case 'regions':
      return regions({ query: state.provQuery, sort: state.provSort, compareA: state.compareA, compareB: state.compareB });
    case 'sources':
      return sources({ query: state.srcQuery });
    case '':
      return overview(state.year);
    default:
      return missing();
  }
}

function render() {
  window.__shotReady = false;
  const route = location.hash.replace(/^#\/?/, '').split('?')[0];
  const known = route in TITLES;
  document.title = known ? TITLES[route] : 'Not found | Archipelago in Numbers';
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === (route || 'overview'));
  });
  app.innerHTML = viewFor(route);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

// Re-render after a search keystroke, keeping the caret where the reader left it.
function renderKeepingFocus(id) {
  const el = document.getElementById(id);
  const pos = el ? el.selectionStart : 0;
  render();
  const next = document.getElementById(id);
  if (next) {
    next.focus();
    try {
      next.setSelectionRange(pos, pos);
    } catch {
      // Some inputs do not support a selection range; focus alone is enough.
    }
  }
}

document.addEventListener('click', (event) => {
  const yearButton = event.target.closest('[data-year]');
  if (yearButton) {
    state.year = Number(yearButton.dataset.year);
    render();
  }
});

document.addEventListener('input', (event) => {
  if (event.target.id === 'prov-search') {
    state.provQuery = event.target.value;
    renderKeepingFocus('prov-search');
  } else if (event.target.id === 'source-search') {
    state.srcQuery = event.target.value;
    renderKeepingFocus('source-search');
  }
});

document.addEventListener('change', (event) => {
  if (event.target.id === 'prov-sort') {
    state.provSort = event.target.value;
    render();
  } else if (event.target.id === 'compare-a') {
    state.compareA = event.target.value;
    render();
  } else if (event.target.id === 'compare-b') {
    state.compareB = event.target.value;
    render();
  }
});

window.addEventListener('hashchange', render);
render();
