// ============================================
// HOUSELINK — Dashboard Component
// ============================================

function renderDashboard() {
    const user = Store.getCurrentUser();
    const stats = Store.getDashboardStats(user.id);
    const payments = Store.getPayments(user.id).slice(0, 5);
    const maintenance = Store.getMaintenanceRequests(user.id).filter(m => m.status !== 'resolved').slice(0, 5);
    
    const app = document.getElementById('app');
    app.innerHTML = `
        <div class="app-layout">
            ${renderSidebar('dashboard')}
            <div class="main-content">
                ${renderTopBar('Dashboard', 'Welcome back, ' + user.name)}
                <div class="page-container">
                    <!-- Stats -->
                    <div class="stats-grid">
                        <div class="stat-card">
                            <div class="stat-card-header">
                                <div class="stat-card-icon blue">${Helpers.icons.home()}</div>
                                <span class="stat-card-trend up">Active</span>
                            </div>
                            <div class="value">${stats.totalProperties}</div>
                            <div class="label">Properties</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-card-header">
                                <div class="stat-card-icon green">${Helpers.icons.users()}</div>
                                <span class="stat-card-trend up">${stats.occupancyRate}% occupied</span>
                            </div>
                            <div class="value">${stats.totalTenants}</div>
                            <div class="label">Active Tenants</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-card-header">
                                <div class="stat-card-icon yellow">${Helpers.icons.payments()}</div>
                                <span class="stat-card-trend up">This month</span>
                            </div>
                            <div class="value">${Helpers.formatCurrency(stats.totalRevenue)}</div>
                            <div class="label">Total Revenue</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-card-header">
                                <div class="stat-card-icon red">${Helpers.icons.maintenance()}</div>
                                <span class="stat-card-trend ${stats.openRequests > 0 ? 'down' : 'up'}">${stats.openRequests > 0 ? 'Needs attention' : 'All clear'}</span>
                            </div>
                            <div class="value">${stats.openRequests}</div>
                            <div class="label">Open Requests</div>
                        </div>
                    </div>
                    
                    <!-- Content Grid -->
                    <div class="content-grid">
                        <!-- Recent Payments -->
                        <div class="card">
                            <div class="card-header">
                                <h3 class="card-title">Recent Payments</h3>
                                <button class="btn btn-sm btn-outline" onclick="Router.navigate('payments')">View All</button>
                            </div>
                            <div class="table-container">
                                <table class="data-table">
                                    <thead>
                                        <tr>
                                            <th>Tenant</th>
                                            <th>Amount</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        ${payments.map(p => `
                                            <tr>
                                                <td>
                                                    <strong>${Helpers.escapeHtml(p.tenantName)}</strong><br>
                                                    <span style="font-size:12px;color:var(--gray-400)">${Helpers.escapeHtml(p.propertyName)} - ${p.unitNumber}</span>
                                                </td>
                                                <td><strong>${Helpers.formatCurrency(p.amount)}</strong></td>
                                                <td><span class="status ${p.status}"><span class="status-dot"></span>${p.status}</span></td>
                                            </tr>
                                        `).join('')}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        
                        <!-- Active Maintenance -->
                        <div class="card">
                            <div class="card-header">
                                <h3 class="card-title">Active Maintenance</h3>
                                <button class="btn btn-sm btn-outline" onclick="Router.navigate('maintenance')">View All</button>
                            </div>
                            <div class="card-body">
                                ${maintenance.length > 0 ? `
                                    <div class="activity-list">
                                        ${maintenance.map(m => `
                                            <div class="activity-item">
                                                <div class="activity-icon maintenance">${Helpers.icons.maintenance()}</div>
                                                <div class="activity-content">
                                                    <div class="text"><strong>${Helpers.escapeHtml(m.title)}</strong></div>
                                                    <div class="text">${Helpers.escapeHtml(m.tenantName)} — ${Helpers.escapeHtml(m.propertyName)} ${m.unitNumber}</div>
                                                    <div class="time">
                                                        <span class="status ${m.status}"><span class="status-dot"></span>${m.status}</span>
                                                        &nbsp;·&nbsp; ${Helpers.timeAgo(m.createdAt)}
                                                    </div>
                                                </div>
                                            </div>
                                        `).join('')}
                                    </div>
                                ` : `
                                    <div class="empty-state">
                                        <div class="icon">✅</div>
                                        <h3>All Clear</h3>
                                        <p>No active maintenance requests</p>
                                    </div>
                                `}
                            </div>
                        </div>
                    </div>
                    
                    <!-- Quick Actions -->
                    <div class="card">
                        <div class="card-header">
                            <h3 class="card-title">Quick Actions</h3>
                        </div>
                        <div class="card-body" style="display:flex;gap:12px;flex-wrap:wrap;">
                            <button class="btn btn-primary btn-sm" onclick="Router.navigate('properties')" style="width:auto">+ Add Property</button>
                            <button class="btn btn-accent btn-sm" onclick="Router.navigate('tenants')" style="width:auto">+ Add Tenant</button>
                            <button class="btn btn-secondary btn-sm" onclick="Router.navigate('payments')">Record Payment</button>
                            <button class="btn btn-secondary btn-sm" onclick="Router.navigate('messages')">Send Message</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        ${renderSidebarOverlay()}
    `;

    bindSidebarEvents();
}
