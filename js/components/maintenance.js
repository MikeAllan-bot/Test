// ============================================
// HOUSELINK — Maintenance Component
// ============================================

function renderMaintenance() {
    const user = Store.getCurrentUser();
    const requests = Store.getMaintenanceRequests(user.id);
    
    const app = document.getElementById('app');
    app.innerHTML = `
        <div class="app-layout">
            ${renderSidebar('maintenance')}
            <div class="main-content">
                ${renderTopBar('Maintenance', 'Track and manage maintenance requests')}
                <div class="page-container">
                    <!-- Stats -->
                    <div class="stats-grid" style="grid-template-columns:repeat(4,1fr)">
                        <div class="stat-card">
                            <div class="stat-card-icon blue" style="margin-bottom:12px">📋</div>
                            <div class="value">${requests.length}</div>
                            <div class="label">Total Requests</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-card-icon yellow" style="margin-bottom:12px">🔓</div>
                            <div class="value">${requests.filter(r=>r.status==='open').length}</div>
                            <div class="label">Open</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-card-icon red" style="margin-bottom:12px">🔧</div>
                            <div class="value">${requests.filter(r=>r.status==='in-progress').length}</div>
                            <div class="label">In Progress</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-card-icon green" style="margin-bottom:12px">✅</div>
                            <div class="value">${requests.filter(r=>r.status==='resolved').length}</div>
                            <div class="label">Resolved</div>
                        </div>
                    </div>
                    
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:24px;flex-wrap:wrap;gap:12px">
                        <div class="filters-bar" style="margin-bottom:0">
                            <button class="filter-chip active" onclick="filterMaintenance('all')">All</button>
                            <button class="filter-chip" onclick="filterMaintenance('open')">Open</button>
                            <button class="filter-chip" onclick="filterMaintenance('in-progress')">In Progress</button>
                            <button class="filter-chip" onclick="filterMaintenance('resolved')">Resolved</button>
                        </div>
                        <button class="btn btn-primary btn-sm" style="width:auto" onclick="showAddMaintenanceModal()">+ New Request</button>
                    </div>
                    
                    ${requests.length > 0 ? `
                        <div class="card">
                            <div class="table-container">
                                <table class="data-table" id="maintenanceTable">
                                    <thead>
                                        <tr>
                                            <th>Issue</th>
                                            <th>Tenant</th>
                                            <th>Property</th>
                                            <th>Priority</th>
                                            <th>Status</th>
                                            <th>Date</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        ${requests.sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt)).map(r => `
                                            <tr data-status="${r.status}">
                                                <td>
                                                    <strong>${Helpers.escapeHtml(r.title)}</strong><br>
                                                    <span style="font-size:12px;color:var(--gray-400)">${Helpers.escapeHtml(r.description).substring(0, 60)}...</span>
                                                </td>
                                                <td>${Helpers.escapeHtml(r.tenantName)}</td>
                                                <td>${Helpers.escapeHtml(r.propertyName)}<br><span style="font-size:12px;color:var(--gray-400)">Unit ${r.unitNumber}</span></td>
                                                <td><span class="status ${r.priority}"><span class="status-dot"></span>${r.priority}</span></td>
                                                <td><span class="status ${r.status}"><span class="status-dot"></span>${r.status}</span></td>
                                                <td>${Helpers.timeAgo(r.createdAt)}</td>
                                                <td>
                                                    <select class="form-select" style="padding:6px 10px;font-size:12px;min-width:120px" onchange="updateMaintenanceStatus('${r.id}', this.value)">
                                                        <option value="open" ${r.status==='open'?'selected':''}>Open</option>
                                                        <option value="in-progress" ${r.status==='in-progress'?'selected':''}>In Progress</option>
                                                        <option value="resolved" ${r.status==='resolved'?'selected':''}>Resolved</option>
                                                    </select>
                                                </td>
                                            </tr>
                                        `).join('')}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    ` : `
                        <div class="card">
                            <div class="empty-state">
                                <div class="icon">🔧</div>
                                <h3>No maintenance requests</h3>
                                <p>All clear! No maintenance issues reported.</p>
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

function filterMaintenance(status) {
    const chips = document.querySelectorAll('.filter-chip');
    chips.forEach(c => c.classList.remove('active'));
    event.target.classList.add('active');
    
    const rows = document.querySelectorAll('#maintenanceTable tbody tr');
    rows.forEach(row => {
        if (status === 'all' || row.dataset.status === status) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

function updateMaintenanceStatus(requestId, newStatus) {
    Store.updateMaintenanceRequest(requestId, { status: newStatus });
    showToast('Status updated to ' + newStatus, 'success');
}

function showAddMaintenanceModal() {
    const user = Store.getCurrentUser();
    const tenants = Store.getTenants(user.id);
    
    if (tenants.length === 0) {
        showToast('Please add a tenant first', 'warning');
        return;
    }
    
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.id = 'maintenanceModal';
    modal.innerHTML = `
        <div class="modal">
            <div class="modal-header">
                <h2>New Maintenance Request</h2>
                <button class="modal-close" onclick="closeModal('maintenanceModal')">✕</button>
            </div>
            <form id="addMaintenanceForm">
                <div class="modal-body">
                    <div class="form-group">
                        <label class="form-label">Tenant</label>
                        <select class="form-select" id="maintTenant" required>
                            <option value="">Select tenant</option>
                            ${tenants.map(t => `<option value="${t.id}">${Helpers.escapeHtml(t.name)} — Unit ${t.unitNumber}</option>`).join('')}
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Issue Title</label>
                        <input type="text" class="form-input" id="maintTitle" placeholder="Brief description of the issue" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Description</label>
                        <textarea class="form-input" id="maintDesc" rows="4" placeholder="Detailed description of the maintenance issue" required style="resize:vertical"></textarea>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Priority</label>
                        <select class="form-select" id="maintPriority">
                            <option value="open">Normal</option>
                            <option value="urgent">Urgent</option>
                        </select>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" onclick="closeModal('maintenanceModal')">Cancel</button>
                    <button type="submit" class="btn btn-primary" style="width:auto">Submit Request</button>
                </div>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    document.getElementById('addMaintenanceForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const user = Store.getCurrentUser();
        const tenantId = document.getElementById('maintTenant').value;
        const tenant = Store.getTenants(user.id).find(t => t.id === tenantId);
        const prop = Store.getProperties(user.id).find(p => p.id === tenant.propertyId);
        
        Store.addMaintenanceRequest({
            tenantId: tenant.id,
            propertyId: tenant.propertyId,
            landlordId: user.id,
            tenantName: tenant.name,
            propertyName: prop ? prop.name : '',
            unitNumber: tenant.unitNumber,
            title: document.getElementById('maintTitle').value,
            description: document.getElementById('maintDesc').value,
            priority: document.getElementById('maintPriority').value,
            status: 'open'
        });
        
        closeModal('maintenanceModal');
        showToast('Maintenance request submitted!', 'success');
        renderMaintenance();
    });
}