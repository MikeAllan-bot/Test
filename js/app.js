// ============================================
// HOUSELINK — Main Application
// Developed by Korva Labs
// ============================================

// --- Shared UI Components ---

function renderSidebar(activePage) {
    const user = Store.getCurrentUser();
    const maintenance = Store.getMaintenanceRequests(user.id);
    const openRequests = maintenance.filter(m => m.status !== 'resolved').length;
    const conversations = Store.getConversations();
    const unreadMessages = conversations.reduce((sum, c) => sum + c.unread, 0);
    
    return `
        <aside class="sidebar" id="sidebar">
            <div class="sidebar-header">
                <h1>House<span>Link</span></h1>
                <p>by Korva</p>
            </div>
            <nav class="sidebar-nav">
                <div class="sidebar-section">
                    <div class="sidebar-section-title">Main</div>
                    <div class="sidebar-link ${activePage === 'dashboard' ? 'active' : ''}" onclick="Router.navigate('dashboard')">
                        <span class="icon">${Helpers.icons.dashboard()}</span> Dashboard
                    </div>
                    <div class="sidebar-link ${activePage === 'properties' ? 'active' : ''}" onclick="Router.navigate('properties')">
                        <span class="icon">${Helpers.icons.home()}</span> Properties
                    </div>
                    <div class="sidebar-link ${activePage === 'tenants' ? 'active' : ''}" onclick="Router.navigate('tenants')">
                        <span class="icon">${Helpers.icons.users()}</span> Tenants
                    </div>
                </div>
                <div class="sidebar-section">
                    <div class="sidebar-section-title">Operations</div>
                    <div class="sidebar-link ${activePage === 'payments' ? 'active' : ''}" onclick="Router.navigate('payments')">
                        <span class="icon">${Helpers.icons.payments()}</span> Payments
                    </div>
                    <div class="sidebar-link ${activePage === 'maintenance' ? 'active' : ''}" onclick="Router.navigate('maintenance')">
                        <span class="icon">${Helpers.icons.maintenance()}</span> Maintenance
                        ${openRequests > 0 ? `<span class="badge">${openRequests}</span>` : ''}
                    </div>
                    <div class="sidebar-link ${activePage === 'messages' ? 'active' : ''}" onclick="Router.navigate('messages')">
                        <span class="icon">${Helpers.icons.messages()}</span> Messages
                        ${unreadMessages > 0 ? `<span class="badge">${unreadMessages}</span>` : ''}
                    </div>
                </div>
                <div class="sidebar-section">
                    <div class="sidebar-section-title">Account</div>
                    <div class="sidebar-link ${activePage === 'settings' ? 'active' : ''}" onclick="Router.navigate('settings')">
                        <span class="icon">${Helpers.icons.settings()}</span> Settings
                    </div>
                </div>
            </nav>
            <div class="sidebar-user">
                <div class="sidebar-user-avatar">${Helpers.getInitials(user.name)}</div>
                <div class="sidebar-user-info">
                    <div class="name">${Helpers.escapeHtml(user.name)}</div>
                    <div class="role">${user.role}</div>
                </div>
                <button class="sidebar-logout" onclick="handleLogout()" title="Sign out">${Helpers.icons.logout()}</button>
            </div>
        </aside>
    `;
}

function renderSidebarOverlay() {
    return `<div class="sidebar-overlay" id="sidebarOverlay" onclick="toggleSidebar()"></div>`;
}

function renderTopBar(title, subtitle) {
    return `
        <div class="top-bar">
            <div class="top-bar-left">
                <button class="menu-toggle" onclick="toggleSidebar()">${Helpers.icons.menu()}</button>
                <div>
                    <div class="page-title">${title}</div>
                    ${subtitle ? `<div class="page-subtitle">${subtitle}</div>` : ''}
                </div>
            </div>
            <div class="top-bar-right">
                <div class="search-box">
                    <span class="search-icon">${Helpers.icons.search()}</span>
                    <input type="text" placeholder="Search...">
                </div>
                <button class="notification-btn">
                    ${Helpers.icons.bell()}
                    <span class="dot"></span>
                </button>
            </div>
        </div>
    `;
}

// --- Sidebar Toggle ---
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    sidebar.classList.toggle('open');
    overlay.classList.toggle('visible');
}

function bindSidebarEvents() {
    // Close sidebar on navigation on mobile
    const links = document.querySelectorAll('.sidebar-link');
    links.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                const sidebar = document.getElementById('sidebar');
                const overlay = document.getElementById('sidebarOverlay');
                if (sidebar) sidebar.classList.remove('open');
                if (overlay) overlay.classList.remove('visible');
            }
        });
    });
}

// --- Modal Helpers ---
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.remove();
}

// --- Toast System ---
function showToast(message, type = 'info') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <span class="toast-icon">${icons[type] || icons.info}</span>
        <span class="toast-message">${Helpers.escapeHtml(message)}</span>
        <button class="toast-close" onclick="this.parentElement.remove()">✕</button>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        if (toast.parentElement) toast.remove();
    }, 4000);
}

// --- Auth ---
function handleLogout() {
    Store.logout();
    activeConversation = null;
    showToast('Signed out successfully', 'info');
    Router.navigate('login');
}

// --- Initialize ---
(function init() {
    Store.init();
    
    const user = Store.getCurrentUser();
    if (user) {
        Router.navigate('dashboard');
    } else {
        Router.navigate('login');
    }
})();
