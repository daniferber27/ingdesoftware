/**
 * Contacts Module
 * Manages the interactive contact list, searching, filtering, and additions.
 */

import { showToast, openModal, closeModal } from './modals.js';

let contacts = [
  { id: 1, nombre: "María González", tipo: "Vecino ribereño", zona: "Ribera Norte", telefono: "+54 9 376 412-8801", canal: "📱 WhatsApp", estado: "Activo" },
  { id: 2, nombre: "Cuerpo de Bomberos", tipo: "Institución", zona: "Todo Panambí", telefono: "+54 376 422-0011", canal: "📞 Llamada", estado: "Activo" },
  { id: 3, nombre: "Intendente R. Cabrera", tipo: "Autoridad", zona: "Municipal", telefono: "+54 9 376 422-0055", canal: "📱 WhatsApp", estado: "Activo" },
  { id: 4, nombre: "Juan Pérez", tipo: "Vecino ribereño", zona: "Bajo Uruguay", telefono: "+54 9 376 489-3322", canal: "💬 SMS", estado: "Activo" },
  { id: 5, nombre: "Hospital Municipal", tipo: "Institución", zona: "Centro", telefono: "+54 376 422-1100", canal: "📞 Llamada", estado: "Activo" },
  { id: 6, nombre: "Rosa Martínez", tipo: "Vecino ribereño", zona: "Costa Sur", telefono: "—", canal: "Sin número", estado: "Incompleto" },
  { id: 7, nombre: "Policía Comisaría 2°", tipo: "Autoridad", zona: "Todo Panambí", telefono: "+54 376 422-0100", canal: "📞 Llamada", estado: "Activo" }
];

export function renderContacts() {
  const tbody = document.querySelector('#s-contactos tbody');
  const countLabel = document.querySelector('#s-contactos .content span'); // "Mostrando 7 de 48 contactos"
  const totalStats = document.querySelector('#s-contactos .kpi-grid'); // total, active, inst, incomplete

  if (!tbody) return;

  const searchQuery = (document.getElementById('contact-search')?.value || '').toLowerCase();
  const filterTipo = document.getElementById('contact-filter-tipo')?.value || 'Todos los tipos';
  const filterZona = document.getElementById('contact-filter-zona')?.value || 'Todas las zonas';

  // Filter contacts
  const filtered = contacts.filter(c => {
    const matchesSearch = c.nombre.toLowerCase().includes(searchQuery) || c.telefono.includes(searchQuery);
    const matchesTipo = filterTipo === 'Todos los tipos' || c.tipo === filterTipo;
    const matchesZona = filterZona === 'Todas las zonas' || c.zona === filterZona;
    return matchesSearch && matchesTipo && matchesZona;
  });

  // Clear table
  tbody.innerHTML = '';

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:24px;color:var(--texto-sub)">No se encontraron contactos que coincidan con los filtros.</td></tr>`;
  } else {
    filtered.forEach(c => {
      const typeBadgeClass = c.tipo === "Vecino ribereño" ? "badge-celeste" : (c.tipo === "Institución" ? "badge-naranja" : "badge-rojo");
      const typeLabel = c.tipo === "Vecino ribereño" ? "Vecino" : c.tipo;
      const statusBadgeClass = c.estado === "Activo" ? "badge-verde" : "badge-gris";
      const canalClass = c.canal === "Sin número" ? "color:var(--gris-lt)" : "";

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><strong>${c.nombre}</strong></td>
        <td><span class="badge ${typeBadgeClass}">${typeLabel}</span></td>
        <td>${c.zona}</td>
        <td>${c.telefono}</td>
        <td><span class="canal-icon" style="${canalClass}">${c.canal}</span></td>
        <td><span class="badge ${statusBadgeClass}">${c.estado}</span></td>
        <td>
          <div class="table-actions">
            <button class="btn btn-ghost btn-sm" onclick="editContact(${c.id})">✏️</button>
            <button class="btn btn-ghost btn-sm" style="color:var(--rojo);" onclick="deleteContact(${c.id})">🗑️</button>
          </div>
        </td>
      `;
      tbody.appendChild(tr);
    });
  }

  // Update counters
  if (countLabel) {
    countLabel.textContent = `Mostrando ${filtered.length} de ${contacts.length} contactos`;
  }

  // Update Stats Cards
  if (totalStats) {
    const cardTotal = totalStats.querySelector('div:nth-child(1) .kpi-value');
    const cardActive = totalStats.querySelector('div:nth-child(2) .kpi-value');
    const cardInst = totalStats.querySelector('div:nth-child(3) .kpi-value');
    const cardIncomplete = totalStats.querySelector('div:nth-child(4) .kpi-value');

    if (cardTotal) cardTotal.textContent = contacts.length;
    if (cardActive) cardActive.textContent = contacts.filter(c => c.estado === 'Activo').length;
    if (cardInst) cardInst.textContent = contacts.filter(c => c.tipo === 'Institución').length;
    if (cardIncomplete) cardIncomplete.textContent = contacts.filter(c => c.estado === 'Incompleto').length;
  }
}

export function deleteContact(id) {
  if (confirm('¿Está seguro de que desea eliminar este contacto de la lista?')) {
    contacts = contacts.filter(c => c.id !== id);
    renderContacts();
    showToast('Contacto eliminado correctamente.');
  }
}

export function saveNewContact() {
  const nombre = document.getElementById('new-c-nombre')?.value.trim();
  const tipo = document.getElementById('new-c-tipo')?.value;
  const zona = document.getElementById('new-c-zona')?.value;
  const telefono = document.getElementById('new-c-telefono')?.value.trim() || '—';
  const canal = document.getElementById('new-c-canal')?.value;

  if (!nombre) {
    alert('Por favor ingrese el nombre del contacto.');
    return;
  }

  const estado = telefono === '—' ? 'Incompleto' : 'Activo';
  const finalCanal = telefono === '—' ? 'Sin número' : canal;

  const newContact = {
    id: Date.now(),
    nombre,
    tipo,
    zona,
    telefono,
    canal: finalCanal,
    estado
  };

  contacts.push(newContact);
  closeModal('m-add-contacto');
  renderContacts();
  showToast('Contacto agregado correctamente.');

  // Clear inputs
  if (document.getElementById('new-c-nombre')) document.getElementById('new-c-nombre').value = '';
  if (document.getElementById('new-c-telefono')) document.getElementById('new-c-telefono').value = '';
}

// Bind to window to allow inline onclick handlers in HTML to function
window.editContact = (id) => {
  // Simple prompt editor for simulation
  const c = contacts.find(contact => contact.id === id);
  if (!c) return;

  const newName = prompt("Editar nombre:", c.nombre);
  if (newName === null) return;
  const newPhone = prompt("Editar teléfono (deje vacío para '—'):", c.telefono === '—' ? '' : c.telefono);
  if (newPhone === null) return;

  c.nombre = newName.trim() || c.nombre;
  c.telefono = newPhone.trim() || '—';
  c.estado = c.telefono === '—' ? 'Incompleto' : 'Activo';
  c.canal = c.telefono === '—' ? 'Sin número' : c.canal;

  renderContacts();
  showToast('Contacto actualizado correctamente.');
};

window.deleteContact = deleteContact;
window.saveNewContact = saveNewContact;
window.addContact = () => openModal('m-add-contacto');

// Initialize search and filter listeners
export function initContactsListeners() {
  const searchInput = document.getElementById('contact-search');
  const tipoSelect = document.getElementById('contact-filter-tipo');
  const zonaSelect = document.getElementById('contact-filter-zona');

  searchInput?.addEventListener('input', renderContacts);
  tipoSelect?.addEventListener('change', renderContacts);
  zonaSelect?.addEventListener('change', renderContacts);
}
