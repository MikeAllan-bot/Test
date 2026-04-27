// ============================================
// HOUSELINK — Auth Component
// ============================================

function renderLogin() {
    const app = document.getElementById('app');
    app.innerHTML = `
        <div class="auth-container">
            <div class="auth-card">
                <div class="auth-logo">
                    <h1>House<span>Link</span></h1>
                    <p>by Korva</p>
                </div>
                
                <h2 class="auth-title">Welcome back</h2>
                <p class="auth-subtitle">Sign in to manage your properties</p>
                
                <form id="loginForm">
                    <div class="form-group">
                        <label class="form-label">Email Address</label>
                        <input type="email" class="form-input" id="loginEmail" placeholder="Enter your email" required>
                    </div>
                    
                    <div class="form-group">
                        <label class="form-label">Password</label>
                        <input type="password" class="form-input" id="loginPassword" placeholder="Enter your password" required>
                    </div>
                    
                    <button type="submit" class="btn btn-primary">Sign In</button>
                </form>
                
                <p class="auth-footer">
                    Don't have an account? <a onclick="Router.navigate('register')">Create one</a>
                </p>
                
                <div class="demo-box">
                    <p>🔑 Demo Credentials</p>
                    <code>
                        Landlord: landlord@houselink.com / password<br>
                        Tenant: tenant@houselink.com / password
                    </code>
                </div>
            </div>
        </div>
    `;

    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        const user = Store.login(email, password);
        if (user) {
            showToast('Welcome back, ' + user.name + '!', 'success');
            Router.navigate('dashboard');
        } else {
            showToast('Invalid email or password', 'error');
        }
    });
}

function renderRegister() {
    const app = document.getElementById('app');
    app.innerHTML = `
        <div class="auth-container">
            <div class="auth-card">
                <div class="auth-logo">
                    <h1>House<span>Link</span></h1>
                    <p>by Korva</p>
                </div>
                
                <h2 class="auth-title">Create your account</h2>
                <p class="auth-subtitle">Start managing your properties today</p>
                
                <form id="registerForm">
                    <div class="form-group">
                        <label class="form-label">Full Name</label>
                        <input type="text" class="form-input" id="regName" placeholder="Enter your full name" required>
                    </div>
                    
                    <div class="form-group">
                        <label class="form-label">Email Address</label>
                        <input type="email" class="form-input" id="regEmail" placeholder="Enter your email" required>
                    </div>
                    
                    <div class="form-group">
                        <label class="form-label">Phone Number</label>
                        <input type="tel" class="form-input" id="regPhone" placeholder="Enter your phone number">
                    </div>
                    
                    <div class="form-group">
                        <label class="form-label">Account Type</label>
                        <select class="form-select" id="regRole">
                            <option value="landlord">Landlord / Property Manager</option>
                            <option value="tenant">Tenant</option>
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label class="form-label">Password</label>
                        <input type="password" class="form-input" id="regPassword" placeholder="Create a password" required>
                    </div>
                    
                    <button type="submit" class="btn btn-primary">Create Account</button>
                </form>
                
                <p class="auth-footer">
                    Already have an account? <a onclick="Router.navigate('login')">Sign in</a>
                </p>
            </div>
        </div>
    `;

    document.getElementById('registerForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const userData = {
            name: document.getElementById('regName').value,
            email: document.getElementById('regEmail').value,
            phone: document.getElementById('regPhone').value,
            role: document.getElementById('regRole').value,
            password: document.getElementById('regPassword').value
        };
        
        const user = Store.register(userData);
        if (user) {
            showToast('Account created successfully!', 'success');
            Router.navigate('dashboard');
        } else {
            showToast('An account with this email already exists', 'error');
        }
    });
}