// Bar charts drawn with plain HTML and CSS — no images, no network, no library.
// Each chart is a list of bars whose heights are computed from the data, so the
// picture the reader sees is exactly the numbers in data.js.

const escape = (s) => String(s).replace(/[&<>\"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Vertical bar chart. `series` is [{label, value, note?}]; `format` turns a
// value into its printed label; `unit` is the axis note shown under the chart.
export function barChart(series, format, unit) {
  const values = series.map((d) => d.value);
  const max = Math.max(...values.map((v) => Math.abs(v)));
  const min = Math.min(0, ...values);
  const range = max - min || 1;
  const bars = series
    .map((d) => {
      const height = ((d.value - min) / range) * 100;
      const neg = d.value < 0 ? ' neg' : '';
      return `<div class="bar-cell">
  <div class="bar-value">${escape(format(d.value))}</div>
  <div class="bar-track"><div class="bar${neg}" style="height:${height.toFixed(1)}%"></div></div>
  <div class="bar-label">${escape(d.label)}${d.note ? `<span class="bar-note">${escape(d.note)}</span>` : ''}</div>
</div>`;
    })
    .join('');
  return `<div class="chart" role="img" aria-label="Bar chart: ${escape(series.map((d) => `${d.label} ${format(d.value)}`).join(', '))}">${bars}</div>
<p class="chart-unit">${escape(unit)}</p>`;
}

// Grouped bars: two series side by side per label (e.g. 2024 vs 2025).
export function groupedBars(groups, format, unit) {
  const values = groups.flatMap((g) => g.values.map((v) => v.value));
  const max = Math.max(...values.map((v) => Math.abs(v)));
  const min = Math.min(0, ...values);
  const range = max - min || 1;
  const cells = groups
    .map((g) => {
      const pair = g.values
        .map((v) => {
          const height = ((v.value - min) / range) * 100;
          return `<div class="bar-cell small">
  <div class="bar-value">${escape(format(v.value))}</div>
  <div class="bar-track"><div class="bar" style="height:${height.toFixed(1)}%"></div></div>
  <div class="bar-label">${escape(v.label)}</div>
</div>`;
        })
        .join('');
      return `<div class="bar-group"><div class="bar-pair">${pair}</div><div class="bar-group-label">${escape(g.label)}</div></div>`;
    })
    .join('');
  return `<div class="chart grouped" role="img" aria-label="Grouped bar chart">${cells}</div>
<p class="chart-unit">${escape(unit)}</p>`;
}

// A thin sparkline: a row of tiny bars, for KPI cards.
export function sparkline(values) {
  const max = Math.max(...values.map((v) => Math.abs(v)));
  const min = Math.min(0, ...values);
  const range = max - min || 1;
  return `<div class="spark" aria-hidden="true">${values
    .map((v) => `<span style="height:${(((v - min) / range) * 100).toFixed(0)}%"></span>`)
    .join('')}</div>`;
}
