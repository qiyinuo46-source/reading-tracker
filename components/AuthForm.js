class AuthForm {
    constructor(dataStore, onLogin) {
        this.dataStore = dataStore;
        this.onLogin = onLogin;
        this.init();
    }

    init() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.bindEvents());
        } else {
            this.bindEvents();
        }
    }

    bindEvents() {
        document.querySelectorAll('.auth-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                e.preventDefault();
                this.switchTab(e.currentTarget.dataset.tab);
            });
        });

        const loginForm = document.getElementById('login-form');
        const registerForm = document.getElementById('register-form');

        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin();
            });
        }

        if (registerForm) {
            registerForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleRegister();
            });
        }

        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => this.handleLogout());
        }
    }

    switchTab(tab) {
        if (!tab) return;
        document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
        const targetTab = document.querySelector(`[data-tab="${tab}"]`);
        if (targetTab) targetTab.classList.add('active');

        const loginForm = document.getElementById('login-form');
        const registerForm = document.getElementById('register-form');
        if (loginForm) loginForm.classList.toggle('hidden', tab !== 'login');
        if (registerForm) registerForm.classList.toggle('hidden', tab !== 'register');
        this.hideMessage();
    }

    handleLogin(e) {
        if (e) e.preventDefault();
        const usernameEl = document.getElementById('login-username');
        const passwordEl = document.getElementById('login-password');
        if (!usernameEl || !passwordEl) return;

        const username = usernameEl.value.trim();
        const password = passwordEl.value;

        if (!username || !password) {
            this.showMessage('请输入用户名和密码', 'error');
            return;
        }

        if (this.dataStore.login(username, password)) {
            this.showMessage('登录成功！正在跳转...', 'success');
            setTimeout(() => {
                if (this.onLogin) this.onLogin();
            }, 800);
        } else {
            this.showMessage('用户名或密码错误', 'error');
        }
    }

    handleRegister(e) {
        if (e) e.preventDefault();
        const usernameEl = document.getElementById('register-username');
        const passwordEl = document.getElementById('register-password');
        const confirmEl = document.getElementById('register-confirm');
        if (!usernameEl || !passwordEl || !confirmEl) return;

        const username = usernameEl.value.trim();
        const password = passwordEl.value;
        const confirm = confirmEl.value;

        if (!username || !password) {
            this.showMessage('请填写用户名和密码', 'error');
            return;
        }

        if (password !== confirm) {
            this.showMessage('两次密码输入不一致', 'error');
            return;
        }

        if (password.length < 6) {
            this.showMessage('密码长度至少6位', 'error');
            return;
        }

        const result = this.dataStore.register(username, password);
        if (result.success) {
            this.showMessage('注册成功！正在跳转...', 'success');
            setTimeout(() => {
                if (this.onLogin) this.onLogin();
            }, 800);
        } else {
            this.showMessage(result.message, 'error');
        }
    }

    handleLogout() {
        this.dataStore.logout();
        const authSection = document.getElementById('auth-section');
        const mainSection = document.getElementById('main-section');
        const introSection = document.getElementById('intro-section');
        if (authSection) authSection.classList.add('hidden');
        if (mainSection) mainSection.classList.add('hidden');
        if (introSection) introSection.classList.remove('hidden');
        const hero = document.querySelector('.intro-hero');
        if (hero) hero.scrollIntoView({ behavior: 'smooth' });
        this.clearForms();
    }

    showMessage(text, type) {
        const el = document.getElementById('auth-message');
        if (!el) return;
        el.textContent = text;
        el.className = `message ${type}`;
        el.classList.remove('hidden');
    }

    hideMessage() {
        const el = document.getElementById('auth-message');
        if (el) el.classList.add('hidden');
    }

    clearForms() {
        const fields = ['login-username', 'login-password', 'register-username', 'register-password', 'register-confirm'];
        fields.forEach(id => {
            const el = document.getElementById(id);
            if (el) el.value = '';
        });
    }
}
