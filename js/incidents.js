/**
 * Incidents Module
 * Handles mobile incident reports validation and submissions.
 */

export function sendReporte() {
  const tipoEl = document.getElementById('rep-tipo');
  const descEl = document.getElementById('rep-desc');
  const locEl = document.getElementById('rep-loc');
  const errEl = document.getElementById('rep-error');
  const successEl = document.getElementById('rep-success');
  const formBodyEl = document.getElementById('mobile-form-body');
  const formFooterEl = document.getElementById('mobile-form-footer');

  if (!tipoEl || !descEl || !locEl || !errEl || !successEl || !formBodyEl || !formFooterEl) {
    return;
  }

  const tipo = tipoEl.value;
  const desc = descEl.value.trim();
  const loc = locEl.value.trim();

  // Validate fields
  if (!tipo || !desc || !loc) {
    errEl.classList.add('show');
    return;
  }

  errEl.classList.remove('show');
  formBodyEl.style.display = 'none';
  formFooterEl.style.display = 'none';
  
  // Premium enhancement: Generate a unique incident code dynamically
  const currentYear = new Date().getFullYear();
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  const codeSpan = successEl.querySelector('strong');
  if (codeSpan) {
    codeSpan.textContent = `INC-${currentYear}-${randomNum}`;
  }

  successEl.classList.add('show');
}

export function resetReporte() {
  const tipoEl = document.getElementById('rep-tipo');
  const descEl = document.getElementById('rep-desc');
  const locEl = document.getElementById('rep-loc');
  const errEl = document.getElementById('rep-error');
  const successEl = document.getElementById('rep-success');
  const formBodyEl = document.getElementById('mobile-form-body');
  const formFooterEl = document.getElementById('mobile-form-footer');

  if (tipoEl) tipoEl.value = '';
  if (descEl) descEl.value = '';
  if (locEl) locEl.value = '';
  if (errEl) errEl.classList.remove('show');
  if (formBodyEl) formBodyEl.style.display = '';
  if (formFooterEl) formFooterEl.style.display = '';
  if (successEl) successEl.classList.remove('show');
}

// Bind to window to allow inline onclick handlers in HTML to function
window.sendReporte = sendReporte;
window.resetReporte = resetReporte;
