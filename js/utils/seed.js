// ============================================
// HOUSELINK — Seed Data
// ============================================

const SeedData = {
    users: [
        {
            id: 'user_landlord_1',
            email: 'landlord@houselink.com',
            password: 'password',
            name: 'Marcus Johnson',
            role: 'landlord',
            phone: '+1 555-0100',
            createdAt: '2024-01-15'
        },
        {
            id: 'user_tenant_1',
            email: 'tenant@houselink.com',
            password: 'password',
            name: 'Sarah Chen',
            role: 'tenant',
            phone: '+1 555-0201',
            propertyId: 'prop_1',
            unitNumber: '4A',
            rentAmount: 1200,
            leaseStart: '2024-02-01',
            leaseEnd: '2025-01-31',
            createdAt: '2024-02-01'
        }
    ],

    properties: [
        {
            id: 'prop_1',
            landlordId: 'user_landlord_1',
            name: 'Sunset Apartments',
            address: '1420 Sunset Boulevard, Unit Complex',
            city: 'Los Angeles',
            type: 'apartment',
            totalUnits: 12,
            occupiedUnits: 9,
            monthlyRent: 1200,
            status: 'active',
            createdAt: '2024-01-15'
        },
        {
            id: 'prop_2',
            landlordId: 'user_landlord_1',
            name: 'Oak Street Residences',
            address: '88 Oak Street, Downtown',
            city: 'San Francisco',
            type: 'apartment',
            totalUnits: 8,
            occupiedUnits: 7,
            monthlyRent: 1800,
            status: 'active',
            createdAt: '2024-01-20'
        },
        {
            id: 'prop_3',
            landlordId: 'user_landlord_1',
            name: 'Maple House',
            address: '205 Maple Drive',
            city: 'Austin',
            type: 'house',
            totalUnits: 1,
            occupiedUnits: 1,
            monthlyRent: 2200,
            status: 'active',
            createdAt: '2024-02-01'
        }
    ],

    tenants: [
        {
            id: 'tenant_1',
            userId: 'user_tenant_1',
            landlordId: 'user_landlord_1',
            propertyId: 'prop_1',
            name: 'Sarah Chen',
            email: 'sarah.chen@email.com',
            phone: '+1 555-0201',
            unitNumber: '4A',
            rentAmount: 1200,
            leaseStart: '2024-02-01',
            leaseEnd: '2025-01-31',
            status: 'active',
            balance: 0,
            color: '#2563EB'
        },
        {
            id: 'tenant_2',
            landlordId: 'user_landlord_1',
            propertyId: 'prop_1',
            name: 'James Wilson',
            email: 'james.w@email.com',
            phone: '+1 555-0202',
            unitNumber: '2B',
            rentAmount: 1200,
            leaseStart: '2024-03-01',
            leaseEnd: '2025-02-28',
            status: 'active',
            balance: 1200,
            color: '#7C3AED'
        },
        {
            id: 'tenant_3',
            landlordId: 'user_landlord_1',
            propertyId: 'prop_1',
            name: 'Maria Garcia',
            email: 'maria.g@email.com',
            phone: '+1 555-0203',
            unitNumber: '6C',
            rentAmount: 1200,
            leaseStart: '2024-01-15',
            leaseEnd: '2025-01-14',
            status: 'active',
            balance: 0,
            color: '#DB2777'
        },
        {
            id: 'tenant_4',
            landlordId: 'user_landlord_1',
            propertyId: 'prop_2',
            name: 'David Kim',
            email: 'david.k@email.com',
            phone: '+1 555-0204',
            unitNumber: '3A',
            rentAmount: 1800,
            leaseStart: '2024-02-15',
            leaseEnd: '2025-02-14',
            status: 'active',
            balance: 1800,
            color: '#EA580C'
        },
        {
            id: 'tenant_5',
            landlordId: 'user_landlord_1',
            propertyId: 'prop_2',
            name: 'Emily Brown',
            email: 'emily.b@email.com',
            phone: '+1 555-0205',
            unitNumber: '1B',
            rentAmount: 1800,
            leaseStart: '2024-03-01',
            leaseEnd: '2025-02-28',
            status: 'active',
            balance: 0,
            color: '#16A34A'
        },
        {
            id: 'tenant_6',
            landlordId: 'user_landlord_1',
            propertyId: 'prop_3',
            name: 'Alex Turner',
            email: 'alex.t@email.com',
            phone: '+1 555-0206',
            unitNumber: 'Main',
            rentAmount: 2200,
            leaseStart: '2024-02-01',
            leaseEnd: '2025-01-31',
            status: 'active',
            balance: 0,
            color: '#0891B2'
        }
    ],

    payments: [
        {
            id: 'pay_1',
            tenantId: 'tenant_1',
            propertyId: 'prop_1',
            landlordId: 'user_landlord_1',
            tenantName: 'Sarah Chen',
            propertyName: 'Sunset Apartments',
            unitNumber: '4A',
            amount: 1200,
            date: '2024-11-01',
            dueDate: '2024-11-01',
            status: 'paid',
            method: 'Bank Transfer'
        },
        {
            id: 'pay_2',
            tenantId: 'tenant_2',
            propertyId: 'prop_1',
            landlordId: 'user_landlord_1',
            tenantName: 'James Wilson',
            propertyName: 'Sunset Apartments',
            unitNumber: '2B',
            amount: 1200,
            date: null,
            dueDate: '2024-11-01',
            status: 'overdue',
            method: null
        },
        {
            id: 'pay_3',
            tenantId: 'tenant_3',
            propertyId: 'prop_1',
            landlordId: 'user_landlord_1',
            tenantName: 'Maria Garcia',
            propertyName: 'Sunset Apartments',
            unitNumber: '6C',
            amount: 1200,
            date: '2024-11-02',
            dueDate: '2024-11-01',
            status: 'paid',
            method: 'Mobile Payment'
        },
        {
            id: 'pay_4',
            tenantId: 'tenant_4',
            propertyId: 'prop_2',
            landlordId: 'user_landlord_1',
            tenantName: 'David Kim',
            propertyName: 'Oak Street Residences',
            unitNumber: '3A',
            amount: 1800,
            date: null,
            dueDate: '2024-11-01',
            status: 'overdue',
            method: null
        },
        {
            id: 'pay_5',
            tenantId: 'tenant_5',
            propertyId: 'prop_2',
            landlordId: 'user_landlord_1',
            tenantName: 'Emily Brown',
            propertyName: 'Oak Street Residences',
            unitNumber: '1B',
            amount: 1800,
            date: '2024-10-30',
            dueDate: '2024-11-01',
            status: 'paid',
            method: 'Card'
        },
        {
            id: 'pay_6',
            tenantId: 'tenant_6',
            propertyId: 'prop_3',
            landlordId: 'user_landlord_1',
            tenantName: 'Alex Turner',
            propertyName: 'Maple House',
            unitNumber: 'Main',
            amount: 2200,
            date: '2024-11-01',
            dueDate: '2024-11-01',
            status: 'paid',
            method: 'Bank Transfer'
        },
        {
            id: 'pay_7',
            tenantId: 'tenant_1',
            propertyId: 'prop_1',
            landlordId: 'user_landlord_1',
            tenantName: 'Sarah Chen',
            propertyName: 'Sunset Apartments',
            unitNumber: '4A',
            amount: 1200,
            date: '2024-10-01',
            dueDate: '2024-10-01',
            status: 'paid',
            method: 'Bank Transfer'
        },
        {
            id: 'pay_8',
            tenantId: 'tenant_1',
            propertyId: 'prop_1',
            landlordId: 'user_landlord_1',
            tenantName: 'Sarah Chen',
            propertyName: 'Sunset Apartments',
            unitNumber: '4A',
            amount: 1200,
            date: null,
            dueDate: '2024-12-01',
            status: 'pending',
            method: null
        }
    ],

    maintenanceRequests: [
        {
            id: 'maint_1',
            tenantId: 'tenant_1',
            propertyId: 'prop_1',
            landlordId: 'user_landlord_1',
            tenantName: 'Sarah Chen',
            propertyName: 'Sunset Apartments',
            unitNumber: '4A',
            title: 'Leaking Kitchen Faucet',
            description: 'The kitchen faucet has been dripping constantly for the past two days. Water is pooling under the sink.',
            priority: 'urgent',
            status: 'in-progress',
            createdAt: '2024-11-08T10:30:00',
            updatedAt: '2024-11-09T14:00:00'
        },
        {
            id: 'maint_2',
            tenantId: 'tenant_2',
            propertyId: 'prop_1',
            landlordId: 'user_landlord_1',
            tenantName: 'James Wilson',
            propertyName: 'Sunset Apartments',
            unitNumber: '2B',
            title: 'Broken Window Latch',
            description: 'The latch on the bedroom window is broken and the window won\'t close properly.',
            priority: 'open',
            status: 'open',
            createdAt: '2024-11-10T09:15:00',
            updatedAt: '2024-11-10T09:15:00'
        },
        {
            id: 'maint_3',
            tenantId: 'tenant_4',
            propertyId: 'prop_2',
            landlordId: 'user_landlord_1',
            tenantName: 'David Kim',
            propertyName: 'Oak Street Residences',
            unitNumber: '3A',
            title: 'AC Not Cooling',
            description: 'The air conditioning unit is running but not producing cold air. Already tried resetting it.',
            priority: 'urgent',
            status: 'open',
            createdAt: '2024-11-11T16:00:00',
            updatedAt: '2024-11-11T16:00:00'
        },
        {
            id: 'maint_4',
            tenantId: 'tenant_3',
            propertyId: 'prop_1',
            landlordId: 'user_landlord_1',
            tenantName: 'Maria Garcia',
            propertyName: 'Sunset Apartments',
            unitNumber: '6C',
            title: 'Light Fixture Replacement',
            description: 'The ceiling light in the living room has stopped working. Tried replacing the bulb but it still doesn\'t work.',
            priority: 'pending',
            status: 'resolved',
            createdAt: '2024-10-28T11:00:00',
            updatedAt: '2024-11-01T10:00:00'
        }
    ],

    messages: [
        {
            id: 'msg_1',
            conversationId: 'conv_1',
            senderId: 'user_landlord_1',
            receiverId: 'tenant_1',
            receiverName: 'Sarah Chen',
            text: 'Hi Sarah, just confirming we received your rent payment for November. Thank you!',
            timestamp: '2024-11-01T15:30:00',
            read: true
        },
        {
            id: 'msg_2',
            conversationId: 'conv_1',
            senderId: 'tenant_1',
            receiverId: 'user_landlord_1',
            receiverName: 'Sarah Chen',
            text: 'Thanks Marcus! Also, I submitted a maintenance request for the kitchen faucet. Could you take a look when possible?',
            timestamp: '2024-11-01T15:45:00',
            read: true
        },
        {
            id: 'msg_3',
            conversationId: 'conv_1',
            senderId: 'user_landlord_1',
            receiverId: 'tenant_1',
            receiverName: 'Sarah Chen',
            text: 'Of course! I\'ll have our plumber check it out this week. I\'ll keep you posted on the schedule.',
            timestamp: '2024-11-01T16:00:00',
            read: true
        },
        {
            id: 'msg_4',
            conversationId: 'conv_2',
            senderId: 'user_landlord_1',
            receiverId: 'tenant_2',
            receiverName: 'James Wilson',
            text: 'Hi James, this is a reminder that your November rent is now overdue. Please process the payment at your earliest convenience.',
            timestamp: '2024-11-05T09:00:00',
            read: false
        },
        {
            id: 'msg_5',
            conversationId: 'conv_2',
            senderId: 'tenant_2',
            receiverId: 'user_landlord_1',
            receiverName: 'James Wilson',
            text: 'Sorry about that Marcus. I\'ll transfer it by end of this week.',
            timestamp: '2024-11-05T12:30:00',
            read: true
        },
        {
            id: 'msg_6',
            conversationId: 'conv_3',
            senderId: 'tenant_4',
            receiverId: 'user_landlord_1',
            receiverName: 'David Kim',
            text: 'Hi, the AC still isn\'t working. It\'s getting really hot in here. Any update on when someone can look at it?',
            timestamp: '2024-11-11T18:00:00',
            read: false
        }
    ],

    conversations: [
        {
            id: 'conv_1',
            tenantId: 'tenant_1',
            tenantName: 'Sarah Chen',
            lastMessage: 'Of course! I\'ll have our plumber check it out this week.',
            lastTimestamp: '2024-11-01T16:00:00',
            unread: 0,
            color: '#2563EB'
        },
        {
            id: 'conv_2',
            tenantId: 'tenant_2',
            tenantName: 'James Wilson',
            lastMessage: 'Sorry about that Marcus. I\'ll transfer it by end of this week.',
            lastTimestamp: '2024-11-05T12:30:00',
            unread: 0,
            color: '#7C3AED'
        },
        {
            id: 'conv_3',
            tenantId: 'tenant_4',
            tenantName: 'David Kim',
            lastMessage: 'Hi, the AC still isn\'t working. It\'s getting really hot in here.',
            lastTimestamp: '2024-11-11T18:00:00',
            unread: 1,
            color: '#EA580C'
        },
        {
            id: 'conv_4',
            tenantId: 'tenant_5',
            tenantName: 'Emily Brown',
            lastMessage: 'Thanks for the quick response!',
            lastTimestamp: '2024-10-28T10:00:00',
            unread: 0,
            color: '#16A34A'
        }
    ]
};