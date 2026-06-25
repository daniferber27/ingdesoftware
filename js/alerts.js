/**
 * Alerts Module
 * Coordinates the manual alert wizard steps and processes alert validations.
 */

import { doAction } from './modals.js';

// Global alert counter for simulation
let pendingAlerts = 2;

export function emitStep(n) {
  // Step limits
  if (n < 1 || n > 3) return;

  for (let i = 1; i <= 3; i++) {
    const el = document.getElementById(`emit-step-${i}`);
    const st = document.getElementById(`estep-${i}`);
    
    if (el) {
      el.style.display = (i === n ? 'block' : 'none');
    }
    
    if (st) {
      st.className = 'emit-step';
      if (i < n) st.classList.add('done');
      if (i === n) st.classList.add('active');
    }
  }
  
  // Scroll to top of step
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function decreaseAlertBadge() {
  if (pendingAlerts > 0) {
    pendingAlerts--;
  }

  document.querySelectorAll('.nav-badge').forEach(badge => {
    badge.textContent = pendingAlerts;
    if (pendingAlerts <= 0) {
      badge.style.display = 'none';
    } else {
      badge.style.display = 'inline-block';
    }
  });

  // Update validation screen headers and subheadings if they exist
  const countHeader = document.querySelector('#s-validar .page-sub');
  if (countHeader) {
    if (pendingAlerts === 0) {
      countHeader.innerHTML = 'No quedan alertas automáticas pendientes de revisión';
    } else {
      countHeader.innerHTML = `Alerta N° 2024-0089 — Generada automáticamente · Queda ${pendingAlerts} pendiente`;
    }
  }
}

export function handleAlertAction(modalId, message) {
  // Call modal confirmation logic
  doAction(modalId, message);

  // Simulation: decrease remaining alert badges
  decreaseAlertBadge();

  // If no alerts left, hide alert boxes
  if (pendingAlerts <= 0) {
    const banner = document.querySelector('.alert-banner');
    if (banner) {
      banner.style.transition = 'opacity 0.4s, height 0.4s';
      banner.style.opacity = '0';
      setTimeout(() => {
        banner.style.display = 'none';
      }, 400);
    }
  }
}

// Bind to window to allow inline onclick handlers in HTML to function
window.emitStep = emitStep;
window.handleAlertAction = handleAlertAction;
