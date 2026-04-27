// ============================================
// HOUSELINK — Data Store
// ============================================

const Store = {
    _data: {},

    init() {
        const stored = localStorage.getItem('houselink_data');
        if (stored) {
            this._data = JSON.parse(stored);
        } else {
            this.seed();
        }
    },

    seed() {
        this._data = {
            users: [...SeedData.users],
            properties: [...SeedData.properties],
            tenants: [...SeedData.tenants],
            payments: [...SeedData.payments],
            maintenanceRequests: [...SeedData.maintenanceRequests],
            messages: [...SeedData.messages],
            conversations: [...SeedData.conversations],
            currentUser: null,
            settings: {
                emailNotifications: true,
                smsNotifications: false,
                paymentReminders: true,
                maintenanceAlerts: true,
                theme: 'light'
            }
        };
        this.save();
    },

    save() {
        localStorage.setItem('houselink_data', JSON.stringify(this._data));
    },

    reset() {
        localStorage.removeItem('houselink_data');
        this.seed();
    },

    // Auth
    login(email, password) {
        const user = this._data.users.find(u => u.email === email && u.password === password);
        if (user) {
            this._data.currentUser = user;
            this.save();
            return user;
        }
        return null;
    },

    register(userData) {
        const exists = this._data.users.find(u => u.email === userData.email);
        if (exists) return null;

        const user = {
            id: Helpers.generateId(),
            ...userData,
            createdAt: new Date().toISOString()
        };
        this._data.users.push(user);
        this._data.currentUser = user;
        this.save();
        return user;
    },

    logout() {
        this._data.currentUser = null;
        this.save();
    },

    getCurrentUser() {
        return this._data.currentUser;
    },

    // Properties
    getProperties(landlordId) {
        return this._data.properties.filter(p => p.landlordId === landlordId);
    },

    addProperty(property) {
        const newProp = {
            id: Helpers.generateId(),
            ...property,
            createdAt: new Date().toISOString()
        };
        this._data.properties.push(newProp);
        this.save();
        return newProp;
    },

    updateProperty(id, updates) {
        const idx = this._data.properties.findIndex(p => p.id === id);
        if (idx !== -1) {
            this._data.properties[idx] = { ...this._data.properties[idx], ...updates };
            this.save();
            return this._data.properties[idx];
        }
        return null;
    },

    deleteProperty(id) {
        this._data.properties = this._data.properties.filter(p => p.id !== id);
        this.save();
    },

    // Tenants
    getTenants(landlordId) {
        return this._data.tenants.filter(t => t.landlordId === landlordId);
    },

    getTenantsByProperty(propertyId) {
        return this._data.tenants.filter(t => t.propertyId === propertyId);
    },

    addTenant(tenant) {
        const newTenant = {
            id: Helpers.generateId(),
            ...tenant,
            color: Helpers.getRandomColor(),
            balance: 0
        };
        this._data.tenants.push(newTenant);

        // Update property occupied units
        const prop = this._data.properties.find(p => p.id === tenant.propertyId);
        if (prop) {
            prop.occupiedUnits = (prop.occupiedUnits || 0) + 1;
        }

        this.save();
        return newTenant;
    },

    updateTenant(id, updates) {
        const idx = this._data.tenants.findIndex(t => t.id === id);
        if (idx !== -1) {
            this._data.tenants[idx] = { ...this._data.tenants[idx], ...updates };
            this.save();
            return this._data.tenants[idx];
        }
        return null;
    },

    deleteTenant(id) {
        const tenant = this._data.tenants.find(t => t.id === id);
        if (tenant) {
            const prop = this._data.properties.find(p => p.id === tenant.propertyId);
            if (prop && prop.occupiedUnits > 0) {
                prop.occupiedUnits -= 1;
            }
        }
        this._data.tenants = this._data.tenants.filter(t => t.id !== id);
        this.save();
    },

    // Payments
    getPayments(landlordId) {
        return this._data.payments.filter(p => p.landlordId === landlordId);
    },

    addPayment(payment) {
        const newPayment = {
            id: Helpers.generateId(),
            ...payment
        };
        this._data.payments.push(newPayment);
        this.save();
        return newPayment;
    },

    updatePayment(id, updates) {
        const idx = this._data.payments.findIndex(p => p.id === id);
        if (idx !== -1) {
            this._data.payments[idx] = { ...this._data.payments[idx], ...updates };
            this.save();
            return this._data.payments[idx];
        }
        return null;
    },

    recordPayment(paymentId) {
        return this.updatePayment(paymentId, {
            status: 'paid',
            date: new Date().toISOString().split('T')[0],
            method: 'Manual Record'
        });
    },

    // Maintenance
    getMaintenanceRequests(landlordId) {
        return this._data.maintenanceRequests.filter(m => m.landlordId === landlordId);
    },

    addMaintenanceRequest(request) {
        const newReq = {
            id: Helpers.generateId(),
            ...request,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        this._data.maintenanceRequests.push(newReq);
        this.save();
        return newReq;
    },

    updateMaintenanceRequest(id, updates) {
        const idx = this._data.maintenanceRequests.findIndex(m => m.id === id);
        if (idx !== -1) {
            this._data.maintenanceRequests[idx] = {
                ...this._data.maintenanceRequests[idx],
                ...updates,
                updatedAt: new Date().toISOString()
            };
            this.save();
            return this._data.maintenanceRequests[idx];
        }
        return null;
    },

    // Messages
    getConversations() {
        return this._data.conversations;
    },

    getMessages(conversationId) {
        return this._data.messages.filter(m => m.conversationId === conversationId);
    },

    sendMessage(conversationId, text, receiverName) {
        const user = this.getCurrentUser();
        const msg = {
            id: Helpers.generateId(),
            conversationId,
            senderId: user.id,
            receiverName,
            text,
            timestamp: new Date().toISOString(),
            read: false
        };
        this._data.messages.push(msg);

        // Update conversation
        const conv = this._data.conversations.find(c => c.id === conversationId);
        if (conv) {
            conv.lastMessage = text;
            conv.lastTimestamp = msg.timestamp;
        }

        this.save();
        return msg;
    },

    // Settings
    getSettings() {
        return this._data.settings;
    },

    updateSettings(updates) {
        this._data.settings = { ...this._data.settings, ...updates };
        this.save();
    },

    // Stats
    getDashboardStats(landlordId) {
        const properties = this.getProperties(landlordId);
        const tenants = this.getTenants(landlordId);
        const payments = this.getPayments(landlordId);
        const maintenance = this.getMaintenanceRequests(landlordId);

        const totalUnits = properties.reduce((sum, p) => sum + p.totalUnits, 0);
        const occupiedUnits = properties.reduce((sum, p) => sum + p.occupiedUnits, 0);
        const totalRevenue = payments.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.amount, 0);
        const pendingPayments = payments.filter(p => p.status === 'overdue' || p.status === 'pending').length;
        const openRequests = maintenance.filter(m => m.status !== 'resolved').length;

        return {
            totalProperties: properties.length,
            totalUnits,
            occupiedUnits,
            occupancyRate: totalUnits > 0 ? Math.round((occupiedUnits / totalUnits) * 100) : 0,
            totalTenants: tenants.filter(t => t.status === 'active').length,
            totalRevenue,
            pendingPayments,
            openRequests
        };
    }
};