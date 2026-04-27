// ============================================
// HOUSELINK — Properties Component
// ============================================

function renderProperties() {
    const user = Store.getCurrentUser();
    const properties = Store.getProperties(user.id);
    
    const app = document.getElementById('app');
    app.innerHTML = `
        <div class="app-layout">
            ${renderSidebar('properties')}
            <div class="main-content">
                ${renderTopBar('Properties', 'Manage your rental properties')}
                <div class="page-container">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:24px;flex-wrap:wrap;gap:12px">
                        <div>
                            <span style="font-size:14px;color:var(--gray-500)">${properties.length} ${properties.length === 1 ? 'property' : 'properties'} total</span>
                        </div>
                        <button class="btn btn-primary btn-sm" style="width:auto" onclick="showAddPropertyModal()">+ Add Property</button>
                    </div>
                    
                    ${properties.length > 0 ? `
                        <div class="property-grid">
                            ${properties.map(p => {
                                const tenants = Store.getTenantsByProperty(p.id);
                                const icons = {'apartment': '🏢', 'house': '🏠', 'condo': '🏬', 'townhouse': '🏘️'};
                                return `
                                    <div class="property-card">
                                        <div class="property-card-image">
                                            ${icons[p.type] || '🏠'}
                                            <div class="property-card-badge">
                                                <span class="status ${p.status}"><span class="status-dot"></span>${p.status}</span>
                                            </div>
                                        </div>
                                        <div class="property-card-body">
                                            <h3>${Helpers.escapeHtml(p.name)}</h3>
                                            <div class="address">${Helpers.escapeHtml(p.address)}, ${Helpers.escapeHtml(p.city)}</div>
                                            <div class="property-card-stats">
                                                <div class="property-card-stat">
                                                    <div class="num">${p.totalUnits}</div>
                                                    <div class="lbl">Total Units</div>
                                                </div>
                                                <div class="property-card-stat">
                                                    <div class="num">${p.occupiedUnits}</div>
                                                    <div class="lbl">Occupied</div>
                                                </div>
                                                <div class="property-card-stat">
                                                    <div class="num">${p.totalUnits - p.occupiedUnits}</div>
                                                    <div class="lbl">Vacant</div>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="property-card-footer">
                                            <div class="property-card-rent">${Helpers.formatCurrency(p.monthlyRent)} <span>/month</span></div>
                                            <div style="display:flex;gap:8px">
                                                <button class="btn btn-sm btn-outline" onclick="showEditPropertyModal('${p.id}')">Edit</button>
                                                <button class="btn btn-sm btn-danger" onclick="deleteProperty('${p.id}')">Delete</button>
                                            </div>
                                        </div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    ` : `
                        <div class="card">
                            <div class="empty-state">
                                <div class="icon">🏠</div>
                                <h3>No properties yet</h3>
                                <p>Add your first property to get started</p>
                                <button class="btn btn-primary btn-sm" style="width:auto;margin:0 auto" onclick="showAddPropertyModal()">+ Add Property</button>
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

function showAddPropertyModal() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.id = 'propertyModal';
    modal.innerHTML = `
        <div class="modal">
            <div class="modal-header">
                <h2>Add New Property</h2>
                <button class="modal-close" onclick="closeModal('propertyModal')">✕</button>
            </div>
            <form id="addPropertyForm">
                <div class="modal-body">
                    <div class="form-group">
                        <label class="form-label">Property Name</label>
                        <input type="text" class="form-input" id="propName" placeholder="e.g. Sunset Apartments" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Address</label>
                        <input type="text" class="form-input" id="propAddress" placeholder="Street address" required>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">City</label>
                            <input type="text" class="form-input" id="propCity" placeholder="City" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Property Type</label>
                            <select class="form-select" id="propType">
                                <option value="apartment">Apartment</option>
                                <option value="house">House</option>
                                <option value="condo">Condo</option>
                                <option value="townhouse">Townhouse</option>
                            </select>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Total Units</label>
                            <input type="number" class="form-input" id="propUnits" placeholder="Number of units" min="1" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Monthly Rent (per unit)</label>
                            <input type="number" class="form-input" id="propRent" placeholder="Rent amount" min="0" required>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" onclick="closeModal('propertyModal')">Cancel</button>
                    <button type="submit" class="btn btn-primary" style="width:auto">Add Property</button>
                </div>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    document.getElementById('addPropertyForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const user = Store.getCurrentUser();
        
        Store.addProperty({
            landlordId: user.id,
            name: document.getElementById('propName').value,
            address: document.getElementById('propAddress').value,
            city: document.getElementById('propCity').value,
            type: document.getElementById('propType').value,
            totalUnits: parseInt(document.getElementById('propUnits').value),
            occupiedUnits: 0,
            monthlyRent: parseInt(document.getElementById('propRent').value),
            status: 'active'
        });
        
        closeModal('propertyModal');
        showToast('Property added successfully!', 'success');
        renderProperties();
    });
}

function showEditPropertyModal(propId) {
    const user = Store.getCurrentUser();
    const prop = Store.getProperties(user.id).find(p => p.id === propId);
    if (!prop) return;

    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.id = 'editPropertyModal';
    modal.innerHTML = `
        <div class="modal">
            <div class="modal-header">
                <h2>Edit Property</h2>
                <button class="modal-close" onclick="closeModal('editPropertyModal')">✕</button>
            </div>
            <form id="editPropertyForm">
                <div class="modal-body">
                    <div class="form-group">
                        <label class="form-label">Property Name</label>
                        <input type="text" class="form-input" id="editPropName" value="${Helpers.escapeHtml(prop.name)}" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Address</label>
                        <input type="text" class="form-input" id="editPropAddress" value="${Helpers.escapeHtml(prop.address)}" required>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">City</label>
                            <input type="text" class="form-input" id="editPropCity" value="${Helpers.escapeHtml(prop.city)}" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Property Type</label>
                            <select class="form-select" id="editPropType">
                                <option value="apartment" ${prop.type === 'apartment' ? 'selected' : ''}>Apartment</option>
                                <option value="house" ${prop.type === 'house' ? 'selected' : ''}>House</option>
                                <option value="condo" ${prop.type === 'condo' ? 'selected' : ''}>Condo</option>
                                <option value="townhouse" ${prop.type === 'townhouse' ? 'selected' : ''}>Townhouse</option>
                            </select>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Total Units</label>
                            <input type="number" class="form-input" id="editPropUnits" value="${prop.totalUnits}" min="1" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Monthly Rent</label>
                            <input type="number" class="form-input" id="editPropRent" value="${prop.monthlyRent}" min="0" required>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" onclick="closeModal('editPropertyModal')">Cancel</button>
                    <button type="submit" class="btn btn-primary" style="width:auto">Save Changes</button>
                </div>
            </form>
        </div>
    `;

    document.body.appendChild(modal);

    document.getElementById('editPropertyForm').addEventListener('submit', function(e) {
        e.preventDefault();
        Store.updateProperty(propId, {
            name: document.getElementById('editPropName').value,
            address: document.getElementById('editPropAddress').value,
            city: document.getElementById('editPropCity').value,
            type: document.getElementById('editPropType').value,
            totalUnits: parseInt(document.getElementById('editPropUnits').value),
            monthlyRent: parseInt(document.getElementById('editPropRent').value)
        });
        closeModal('editPropertyModal');
        showToast('Property updated successfully!', 'success');
        renderProperties();
    });
}

function deleteProperty(propId) {
    if (confirm('Are you sure you want to delete this property? This action cannot be undone.')) {
        Store.deleteProperty(propId);
        showToast('Property deleted', 'info');
        renderProperties();
    }
}