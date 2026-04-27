// ============================================
// HOUSELINK — Router
// ============================================

const Router = {
    currentRoute: 'login',
    
    routes: {
        'login': 'renderLogin',
        'register': 'renderRegister',
        'dashboard': 'renderDashboard',
        'properties': 'renderProperties',
        'tenants': 'renderTenants',
        'payments': 'renderPayments',
        'maintenance': 'renderMaintenance',
        'messages': 'renderMessages',
        'settings': 'renderSettings'
    },

    navigate(route) {
        const user = Store.getCurrentUser();
        
        // Auth guard
        if (!user && !['login', 'register'].includes(route)) {
            route = 'login';
        }
        
        if (user && ['login', 'register'].includes(route)) {
            route = 'dashboard';
        }

        this.currentRoute = route;
        this.render();
    },

    render() {
        const handler = this.routes[this.currentRoute];
        if (handler && typeof window[handler] === 'function') {
            window[handler]();
        }
    }
};