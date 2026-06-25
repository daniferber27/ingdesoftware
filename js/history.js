/**
 * History Module
 * Manages event logs filtering and dynamic rendering.
 */

// Initial history data representing logs
const historyEntries = [
  {
    id: 1,
    tipo: "Alerta automática",
    iconoBg: "#FDECEA",
    iconSvg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="#C0392B" stroke-width="2"/><path d="M12 9v4M12 17h.01" stroke="#C0392B" stroke-width="2" stroke-linecap="round"/></svg>`,
    desc: "Nivel crítico detectado — S-01 Ribera Norte",
    detail: "Hoy 14:32 · Pendiente de validación",
    nivel: "7.84 m",
    badge: "ROJO",
    badgeClass: "badge-rojo",
    zona: "Ribera Norte",
    riesgo: "Rojo",
    fecha: new Date().toISOString().split('T')[0] // today
  },
  {
    id: 2,
    tipo: "Alerta manual",
    iconoBg: "#EBF5FB",
    iconSvg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z" stroke="#2E86C1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    desc: "Aviso preventivo emitido a Ribera Norte",
    detail: "Hoy 11:48 · Operador: J. López · 28 notificados",
    nivel: "—",
    badge: "EMITIDA",
    badgeClass: "badge-celeste",
    zona: "Ribera Norte",
    riesgo: "Rojo",
    fecha: new Date().toISOString().split('T')[0]
  },
  {
    id: 3,
    tipo: "Alerta automática",
    iconoBg: "#FEF3E2",
    iconSvg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="#E67E22" stroke-width="2"/><path d="M12 9v4M12 17h.01" stroke="#E67E22" stroke-width="2" stroke-linecap="round"/></svg>`,
    desc: "Umbral naranja superado — S-02 Bajo Uruguay",
    detail: "Hoy 13:15 · Validada por J. López a las 13:22",
    nivel: "7.21 m",
    badge: "NARANJA",
    badgeClass: "badge-naranja",
    zona: "Bajo Uruguay",
    riesgo: "Naranja",
    fecha: new Date().toISOString().split('T')[0]
  },
  {
    id: 4,
    tipo: "Incidencia",
    iconoBg: "#E9F7EF",
    iconSvg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M9 12h6M9 16h4" stroke="#27AE60" stroke-width="2" stroke-linecap="round"/><rect x="4" y="4" width="16" height="16" rx="2" stroke="#27AE60" stroke-width="2"/></svg>`,
    desc: "Reporte vecinal: agua en calles — Ribera Norte",
    detail: "Hoy 10:44 · Vecino: M. González · Estado: En revisión",
    nivel: "—",
    badge: "REVISIÓN",
    badgeClass: "badge-celeste",
    zona: "Ribera Norte",
    riesgo: "Naranja",
    fecha: new Date().toISOString().split('T')[0]
  },
  {
    id: 5,
    tipo: "Medición",
    iconoBg: "#EBF5FB",
    iconSvg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" stroke="#2E86C1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    desc: "Registro periódico — S-01 Ribera Norte",
    detail: "Hoy 10:00 · Automático · Frecuencia 5 min",
    nivel: "6.80 m",
    badge: "NORMAL",
    badgeClass: "badge-verde",
    zona: "Ribera Norte",
    riesgo: "Verde",
    fecha: new Date().toISOString().split('T')[0]
  },
  {
    id: 6,
    tipo: "Alerta automática",
    iconoBg: "#FDECEA",
    iconSvg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="#C0392B" stroke-width="2"/><line x1="15" y1="9" x2="9" y2="15" stroke="#C0392B" stroke-width="2" stroke-linecap="round"/><line x1="9" y1="9" x2="15" y2="15" stroke="#C0392B" stroke-width="2" stroke-linecap="round"/></svg>`,
    desc: "Falsa alerta — S-03 Costa Sur (sensor intermitente)",
    detail: "Ayer 22:10 · Rechazada por operador M. Ramírez",
    nivel: "—",
    badge: "RECHAZADA",
    badgeClass: "badge-gris",
    zona: "Costa Sur",
    riesgo: "Verde",
    fecha: new Date(Date.now() - 86400000).toISOString().split('T')[0] // yesterday
  }
];

export function renderHistory() {
  const container = document.querySelector('#s-historial .content');
  if (!container) return;

  // We want to insert filtered entries before the "Cargar más eventos..." button
  // Let's select the list parent or clear previous entry divs.
  // In HTML, history entries are direct children of the content container under KPI summary cards.
  // To avoid breaking layout, let's select all elements with class `.hist-entry` and remove them,
  // then recreate them and insert them in order.

  const filterBar = container.querySelector('.filter-bar');
  if (!filterBar) return;

  const selectZona = filterBar.querySelector('select:nth-of-type(1)')?.value || 'Todas';
  const selectRiesgo = filterBar.querySelector('select:nth-of-type(2)')?.value || 'Todos';
  const selectTipo = filterBar.querySelector('select:nth-of-type(3)')?.value || 'Todos';
  const dateFrom = filterBar.querySelectorAll('input[type="date"]')[0]?.value;
  const dateTo = filterBar.querySelectorAll('input[type="date"]')[1]?.value;

  const filtered = historyEntries.filter(entry => {
    const matchesZona = selectZona === 'Todas' || entry.zona === selectZona;
    const matchesRiesgo = selectRiesgo === 'Todos' || entry.riesgo === selectRiesgo;
    const matchesTipo = selectTipo === 'Todos' || entry.tipo === selectTipo;
    
    let matchesDate = true;
    if (dateFrom && dateTo) {
      matchesDate = entry.fecha >= dateFrom && entry.fecha <= dateTo;
    }

    return matchesZona && matchesRiesgo && matchesTipo && matchesDate;
  });

  // Remove existing entry elements
  container.querySelectorAll('.hist-entry').forEach(el => el.remove());

  // Target the load-more button as marker
  const loadMoreBtnWrap = container.querySelector('div[style*="text-align:center"]');

  if (filtered.length === 0) {
    const emptyDiv = document.createElement('div');
    emptyDiv.className = 'hist-entry';
    emptyDiv.style.justifyContent = 'center';
    emptyDiv.style.color = 'var(--texto-sub)';
    emptyDiv.innerHTML = 'No se encontraron eventos en el historial que coincidan con los filtros aplicados.';
    container.insertBefore(emptyDiv, loadMoreBtnWrap);
  } else {
    filtered.forEach(entry => {
      const entryDiv = document.createElement('div');
      entryDiv.className = 'hist-entry';
      entryDiv.innerHTML = `
        <div style="width:42px;height:42px;background:${entry.iconoBg};border-radius:10px;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
          ${entry.iconSvg}
        </div>
        <div class="hist-type-badge" style="background:${entry.iconoBg};color:var(--texto-base);">${entry.tipo}</div>
        <div class="hist-meta">
          <div class="hist-desc">${entry.desc}</div>
          <div class="hist-detail">${entry.detail}</div>
        </div>
        <div class="hist-nivel" style="color:var(--azul-mid);">${entry.nivel}</div>
        <span class="badge ${entry.badgeClass}">${entry.badge}</span>
      `;
      container.insertBefore(entryDiv, loadMoreBtnWrap);
    });
  }

  // Update Summary numbers dynamically
  const summaryGrid = container.querySelector('div[style*="grid-template-columns"]');
  if (summaryGrid) {
    const kpiMediciones = summaryGrid.querySelector('div:nth-child(1) div[style*="font-size:22px"]');
    const kpiAutos = summaryGrid.querySelector('div:nth-child(2) div[style*="font-size:22px"]');
    const kpiManuales = summaryGrid.querySelector('div:nth-child(3) div[style*="font-size:22px"]');
    const kpiIncidencias = summaryGrid.querySelector('div:nth-child(4) div[style*="font-size:22px"]');

    if (kpiMediciones) kpiMediciones.textContent = historyEntries.filter(e => e.tipo === "Medición").length;
    if (kpiAutos) kpiAutos.textContent = historyEntries.filter(e => e.tipo === "Alerta automática").length;
    if (kpiManuales) kpiManuales.textContent = historyEntries.filter(e => e.tipo === "Alerta manual").length;
    if (kpiIncidencias) kpiIncidencias.textContent = historyEntries.filter(e => e.tipo === "Incidencia").length;
  }
}

// Bind function to window for the "Aplicar filtros" button
window.applyHistoryFilters = renderHistory;

// Initialize dynamic filters
export function initHistoryFilters() {
  // Set default dates to today
  const todayStr = new Date().toISOString().split('T')[0];
  const dateInputs = document.querySelectorAll('#s-historial input[type="date"]');
  
  if (dateInputs.length >= 2) {
    // Set from yesterday to today by default
    const yesterdayStr = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    dateInputs[0].value = yesterdayStr;
    dateInputs[1].value = todayStr;
  }

  // Add click handler to filter button
  const filterBtn = document.querySelector('#s-historial .filter-bar button');
  filterBtn?.setAttribute('onclick', 'applyHistoryFilters()');
}
