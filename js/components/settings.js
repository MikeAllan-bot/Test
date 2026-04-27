// ============================================
// HOUSELINK — Settings Component
// ============================================

function renderSettings() {
    const user = Store.getCurrentUser();
    const settings = Store.getSettings();
    
    const app = document.getElementById('app');
    app.innerHTML = `
        <div class="app-layout">
            ${renderSidebar('settings')}
            <div class="main-content">
                ${renderTopBar('Settings', 'Manage your account and preferences')}
                <div class="page-container">
                    <div class="content-grid">
                        <!-- Profile -->
                        <div class="card">
                            <div class="card-header">
                                <h3 class="card-title">Profile Information</h3>
                            </div>
                            <div class="card-body">
                                <div style="display:flex;align-items:center;gap:16px;margin-bottom:24px">
                                    <div class="conversation-avatar" style="background:var(--primary);width:56px;height:56px;font-size:20px">${Helpers.getInitials(user.name)}</div>
                                    <div>
                                        <h3 style="font-size:18px;font-weight:700">${Helpers.escapeHtml(user.name)}</h3>
                                        <p style="font-size:13px;color:var(--gray-500);text-transform:capitalize">${user.role}</p>
                                    </div>
                                </div>
                                <form id="profileForm">
                                    <div class="form-group">
                                        <label class="form-label">Full Name</label>
                                        <input type="text" class="form-input" id="settingsName" value="${Helpers.escapeHtml(user.name)}">
                                    </div>
                                    <div class="form-group">
                                        <label class="form-label">Email</label>
                                        <input type="email" class="form-input" id="settingsEmail" value="${Helpers.escapeHtml(user.email)}">
                                    </div>
                                    <div class="form-group">
                                        <label class="form-label">Phone</label>
                                        <input type="tel" class="form-input" id="settingsPhone" value="${Helpers.escapeHtml(user.phone || '')}">
                                    </div>
                                    <button type="submit" class="btn btn-primary" style="width:auto">Save Changes</button>
                                </form>
                            </div>
                        </div>
                        
                        <!-- Notifications -->
                        <div class="card">
                            <div class="card-header">
                                <h3 class="card-title">Notifications</h3>
                            </div>
                            <div class="card-body">
                                <div class="settings-row">
                                    <div>
                                        <div class="settings-row-label">Email Notifications</div>
                                        <div class="settings-row-desc">Receive updates via email</div>
                                    </div>
                                    <div class="toggle ${settings.emailNotifications ? 'active' : ''}" onclick="toggleSetting('emailNotifications', this)"></div>
                                </div>
                                <div class="settings-row">
                                    <div>
                                        <div class="settings-row-label">SMS Notifications</div>
                                        <div class="settings-row-desc">Receive text message alerts</div>
                                    </div>
                                    <div class="toggle ${settings.smsNotifications ? 'active' : ''}" onclick="toggleSetting('smsNotifications', this)"></div>
                                </div>
                                <div class="settings-row">
                                    <div>
                                        <div class="settings-row-label">Payment Reminders</div>
                                        <div class="settings-row-desc">Auto-send reminders before due dates</div>
                                    </div>
                                    <div class="toggle ${settings.paymentReminders ? 'active' : ''}" onclick="toggleSetting('paymentReminders', this)"></div>
                                </div>
                                <div class="settings-row">
                                    <div>
                                        <div class="settings-row-label">Maintenance Alerts</div>
                                        <div class="settings-row-desc">Get notified of new maintenance requests</div>
                                    </div>
                                    <div class="toggle ${settings.maintenanceAlerts ? 'active' : ''}" onclick="toggleSetting('maintenanceAlerts', this)"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Danger Zone -->
                    <div class="card" style="margin-top:24px;border-color:var(--danger-light)">
                        <div class="card-header" style="border-bottom-color:var(--danger-light)">
                            <h3 class="card-title" style="color:var(--danger)">Danger Zone</h3>
                        </div>
                        <div class="card-body" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
                            <div>
                                <div style="font-weight:600;color:var(--gray-800)">Reset All Data</div>
                                <div style="font-size:13px;color:var(--gray-500)">This will reset the app to demo data. All changes will be lost.</div>
                            </div>
                            <button class="btn btn-danger btn-sm" onclick="resetAppData()">Reset Data</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        ${renderSidebarOverlay()}
    `;
    
    document.getElementById('profileForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const updatedUser = {
            ...user,
            name: document.getElementById('settingsName').value,
            email: document.getElementById('settingsEmail').value,
            phone: document.getElementById('settingsPhone').value
        };
        
        // Update in store
        const idx = Store._data.users.findIndex(u => u.id === user.id);
        if (idx !== -1) {
            Store._data.users[idx] = updatedUser;
            Store._data.currentUser = updatedUser;
            Store.save();
        }
        
        showToast('Profile updated successfully!', 'success');
        renderSettings();
    });
    
    bindSidebarEvents();
}

function toggleSetting(key, element) {
    element.classList.toggle('active');
    const settings = Store.getSettings();
    settings[key] = !settings[key];
    Store.updateSettings(settings);
    showToast('Setting updated', 'info');
}

function resetAppData() {
    if (confirm('Are you sure? This will reset all data to the demo state.')) {
        Store.reset();
        showToast('Data reset to demo state', 'info');
        Router.navigate('login');
    }
}