// ============================================
// HOUSELINK — Messages Component
// ============================================

let activeConversation = null;

function renderMessages() {
    const user = Store.getCurrentUser();
    const conversations = Store.getConversations();
    
    if (!activeConversation && conversations.length > 0) {
        activeConversation = conversations[0].id;
    }
    
    const activeConv = conversations.find(c => c.id === activeConversation);
    const messages = activeConversation ? Store.getMessages(activeConversation) : [];
    
    const app = document.getElementById('app');
    app.innerHTML = `
        <div class="app-layout">
            ${renderSidebar('messages')}
            <div class="main-content">
                ${renderTopBar('Messages', 'Communicate with your tenants')}
                <div class="page-container">
                    <div class="messages-layout">
                        <!-- Conversations List -->
                        <div class="conversations-list">
                            <div class="conversations-header">
                                <h3>Conversations</h3>
                            </div>
                            ${conversations.map(c => `
                                <div class="conversation-item ${c.id === activeConversation ? 'active' : ''}" onclick="selectConversation('${c.id}')">
                                    <div class="conversation-avatar" style="background:${c.color}">${Helpers.getInitials(c.tenantName)}</div>
                                    <div class="conversation-info">
                                        <div class="name">${Helpers.escapeHtml(c.tenantName)}</div>
                                        <div class="preview">${Helpers.escapeHtml(c.lastMessage)}</div>
                                    </div>
                                    <div class="conversation-meta">
                                        <div class="time">${Helpers.timeAgo(c.lastTimestamp)}</div>
                                        ${c.unread > 0 ? `<div class="unread">${c.unread}</div>` : ''}
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                        
                        <!-- Chat Area -->
                        <div class="chat-area">
                            ${activeConv ? `
                                <div class="chat-header">
                                    <div class="conversation-avatar" style="background:${activeConv.color};width:36px;height:36px;font-size:13px">${Helpers.getInitials(activeConv.tenantName)}</div>
                                    <div>
                                        <div class="name">${Helpers.escapeHtml(activeConv.tenantName)}</div>
                                        <div class="status-text">Tenant</div>
                                    </div>
                                </div>
                                <div class="chat-messages" id="chatMessages">
                                    ${messages.map(m => `
                                        <div class="chat-message ${m.senderId === user.id ? 'sent' : 'received'}">
                                            <div class="chat-bubble">${Helpers.escapeHtml(m.text)}</div>
                                            <div class="chat-time">${Helpers.formatDateTime(m.timestamp)}</div>
                                        </div>
                                    `).join('')}
                                </div>
                                <div class="chat-input">
                                    <input type="text" id="messageInput" placeholder="Type a message..." onkeypress="if(event.key==='Enter')sendChatMessage()">
                                    <button onclick="sendChatMessage()">➤</button>
                                </div>
                            ` : `
                                <div class="empty-state" style="margin:auto">
                                    <div class="icon">💬</div>
                                    <h3>Select a conversation</h3>
                                    <p>Choose a conversation from the left to start messaging</p>
                                </div>
                            `}
                        </div>
                    </div>
                </div>
            </div>
        </div>
        ${renderSidebarOverlay()}
    `;
    
    // Scroll to bottom
    const chatMessages = document.getElementById('chatMessages');
    if (chatMessages) {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    bindSidebarEvents();
}

function selectConversation(convId) {
    activeConversation = convId;
    renderMessages();
}

function sendChatMessage() {
    const input = document.getElementById('messageInput');
    const text = input.value.trim();
    if (!text || !activeConversation) return;
    
    const conversations = Store.getConversations();
    const conv = conversations.find(c => c.id === activeConversation);
    
    Store.sendMessage(activeConversation, text, conv ? conv.tenantName : '');
    
    input.value = '';
    renderMessages();
}