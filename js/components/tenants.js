// ============================================
// HOUSELINK — Tenants Component
// ============================================

function renderTenants() {
    const user = Store.getCurrentUser();
    const tenants = Store.getTenants(user.id);
    const properties = Store.getProperties(user.id);
    
    const app = document.getElementById('app');
    app.innerHTML = `
        <div class="app-layout">
            ${renderSidebar('tenants')}
            <div class="main-content">
                ${renderTopBar('Tenants', 'Manage your tenants')}
                <div class="page-container">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:24px;flex-wrap:wrap;gap:12px">
                        <div class="filters-bar" style="margin-bottom:0">
                            <button class="filter-chip active" onclick="filterTenants('all')">All (${tenants.length})</button>
                            <button class="filter-chip" onclick="filterTenants('active')">Active (${tenants.filter(t=>t.status==='active').length})</button>
                            <button class="filter-chip" onclick="filterTenants('inactive')">Inactive (${tenants.filter(t=>t.status==='inactive').length})</button>
                        </div>
                        <button class="btn btn-primary btn-sm" style="width:auto" onclick="showAddTenantModal()">+ Add Tenant</button>
                    </div>
                    
                    ${tenants.length > 0 ? `
                        <div class="card">
                            <div class="table-container">
                                <table class="data-table" id="tenantsTable">
                                    <thead>
                                        <tr>
                                            <th>Tenant</th>
                                            <th>Property</th>
                                            <th>Unit</th>
                                            <th>Rent</th>
                                            <th>Lease End</th>
                                            <th>Status</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        ${tenants.map(t => {
                                            const prop = properties.find(p => p.id === t.propertyId);
                                            return `
                                                <tr data-status="${t.status}">
                                                    <td>
                                                        <div style="display:flex;align-items:center;gap:10px">
                                                            <div class="conversation-avatar" style="background:${t.color};width:36px;height:36px;font-size:13px;flex-shrink:0">${Helpers.getInitials(t.name)}</div>
                                                            <div>
                                                                <strong>${Helpers.escapeHtml(t.name)}</strong><br>
                                                                <span style="font-size:12px;color:var(--gray-400)">${Helpers.escapeHtml(t.email)}</span>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td>${prop ? Helpers.escapeHtml(prop.name) : '—'}</td>
                                                    <td>${Helpers.escapeHtml(t.unitNumber)}</td>
                                                    <td><strong>${Helpers.formatCurrency(t.rentAmount)}</strong></td>
                                                    <td>${Helpers.formatDate(t.leaseEnd)}</td>
                                                    <td><span class="status ${t.status}"><span class="status-dot"></span>${t.status}</span></td>
                                                    <td>
                                                        <div style="display:flex;gap:6px">
                                                            <button class="btn btn-sm btn-outline" onclick="showEditTenantModal('${t.id}')">Edit</button>
                                                            <button class="btn btn-sm btn-danger" onclick="deleteTenant('${t.id}')">Remove</button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            `;
                                        }).join('')}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    ` : `
                        <div class="card">
                            <div class="empty-state">
                                <div class="icon">👥</div>
                                <h3>No tenants yet</h3>
                                <p>Add your first tenant to start managing</p>
                                <button class="btn btn-primary btn-sm" style="width:auto;margin:0 auto" onclick="showAddTenantModal()">+ Add Tenant</button>
                            </div>
                        </div>
                    `}
                </div>
            </div>
        </div>
        ${renderSidebarOverlay()}
    `;
    
    bindSidebarEvents();
}

function filterTenants(status) {
    const chips = document.querySelectorAll('.filter-chip');
    chips.forEach(c => c.classList.remove('active'));
    event.target.classList.add('active');
    
    const rows = document.querySelectorAll('#tenantsTable tbody tr');
    rows.forEach(row => {
        if (status === 'all' || row.dataset.status === status) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

function showAddTenantModal() {
    const user = Store.getCurrentUser();
    const properties = Store.getProperties(user.id);
    
    if (properties.length === 0) {
        showToast('Please add a property first', 'warning');
        return;
    }
    
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.id = 'tenantModal';
    modal.innerHTML = `
        <div class="modal">
            <div class="modal-header">
                <h2>Add New Tenant</h2>
                <button class="modal-close" onclick="closeModal('tenantModal')">✕</button>
            </div>
            <form id="addTenantForm">
                <div class="modal-body">
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Full Name</label>
                            <input type="text" class="form-input" id="tenantName" placeholder="Tenant name" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Email</label>
                            <input type="email" class="form-input" id="tenantEmail" placeholder="Email address" required>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Phone</label>
                            <input type="tel" class="form-input" id="tenantPhone" placeholder="Phone number">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Property</label>
                            <select class="form-select" id="tenantProperty" required>
                                ${properties.map(p => `<option value="${p.id}">${Helpers.escapeHtml(p.name)}</option>`).join('')}
                            </select>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Unit Number</label>
                            <input type="text" class="form-input" id="tenantUnit" placeholder="e.g. 4A" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Monthly Rent</label>
                            <input type="number" class="form-input" id="tenantRent" placeholder="Rent amount" required>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Lease Start</label>
                            <input type="date" class="form-input" id="tenantLeaseStart" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Lease End</label>
                            <input type="date" class="form-input" id="tenantLeaseEnd" required>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" onclick="closeModal('tenantModal')">Cancel</button>
                    <button type="submit" class="btn btn-primary" style="width:auto">Add Tenant</button>
                </div>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    document.getElementById('addTenantForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const user = Store.getCurrentUser();
        
        Store.addTenant({
            landlordId: user.id,
            propertyId: document.getElementById('tenantProperty').value,
            name: document.getElementById('tenantName').value,
            email: document.getElementById('tenantEmail').value,
            phone: document.getElementById('tenantPhone').value,
            unitNumber: document.getElementById('tenantUnit').value,
            rentAmount: parseInt(document.getElementById('tenantRent').value),
            leaseStart: document.getElementById('tenantLeaseStart').value,
            leaseEnd: document.getElementById('tenantLeaseEnd').value,
            status: 'active'
        });
        
        closeModal('tenantModal');
        showToast('Tenant added successfully!', 'success');
        renderTenants();
    });
}

function showEditTenantModal(tenantId) {
    const user = Store.getCurrentUser();
    const tenant = Store.getTenants(user.id).find(t => t.id === tenantId);
    const properties = Store.getProperties(user.id);
    if (!tenant) return;

    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.id = 'editTenantModal';
    modal.innerHTML = `
        <div class="modal">
            <div class="modal-header">
                <h2>Edit Tenant</h2>
                <button class="modal-close" onclick="closeModal('editTenantModal')">✕</button>
            </div>
            <form id="editTenantForm">
                <div class="modal-body">
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Full Name</label>
                            <input type="text" class="form-input" id="editTenantName" value="${Helpers.escapeHtml(tenant.name)}" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Email</label>
                            <input type="email" class="form-input" id="editTenantEmail" value="${Helpers.escapeHtml(tenant.email)}" required>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Phone</label>
                            <input type="tel" class="form-input" id="editTenantPhone" value="${Helpers.escapeHtml(tenant.phone || '')}">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Property</label>
                            <select class="form-select" id="editTenantProperty">
                                ${properties.map(p => `<option value="${p.id}" ${p.id === tenant.propertyId ? 'selected' : ''}>${Helpers.escapeHtml(p.name)}</option>`).join('')}
                            </select>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Unit Number</label>
                            <input type="text" class="form-input" id="editTenantUnit" value="${Helpers.escapeHtml(tenant.unitNumber)}" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Monthly Rent</label>
                            <input type="number" class="form-input" id="editTenantRent" value="${tenant.rentAmount}" required>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Status</label>
                            <select class="form-select" id="editTenantStatus">
                                <option value="active" ${tenant.status === 'active' ? 'selected' : ''}>Active</option>
                                <option value="inactive" ${tenant.status === 'inactive' ? 'selected' : ''}>Inactive</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Lease End</label>
                            <input type="date" class="form-input" id="editTenantLeaseEnd" value="${tenant.leaseEnd}" required>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" onclick="closeModal('editTenantModal')">Cancel</button>
                    <button type="submit" class="btn btn-primary" style="width:auto">Save Changes</button>
                </div>
            </form>
        </div>
    `;

    document.body.appendChild(modal);

    document.getElementById('editTenantForm').addEventListener('submit', function(e) {
        e.preventDefault();
        Store.updateTenant(tenantId, {
            name: document.getElementById('editTenantName').value,
            email: document.getElementById('editTenantEmail').value,
            phone: document.getElementById('editTenantPhone').value,
            propertyId: document.getElementById('editTenantProperty').value,
            unitNumber: document.getElementById('editTenantUnit').value,
            rentAmount: parseInt(document.getElementById('editTenantRent').value),
            status: document.getElementById('editTenantStatus').value,
            leaseEnd: document.getElementById('editTenantLeaseEnd').value
        });
        closeModal('editTenantModal');
        showToast('Tenant updated successfully!', 'success');
        renderTenants();
    });
}

function deleteTenant(tenantId) {
    if (confirm('Remove this tenant? This action cannot be undone.')) {
        Store.deleteTenant(tenantId);
        showToast('Tenant removed', 'info');
        renderTenants();
    }
}