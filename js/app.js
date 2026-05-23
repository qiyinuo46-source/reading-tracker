class ReadingTracker {
    constructor() {
        this.dataStore = new DataStore();
        this.authManager = null;
        this.libraryPage = null;
        this.recordsPage = null;
        this.mapPage = null;
        this.statsPage = null;
        this.currentPage = 'library';
        this.init();
    }

    init() {
        this.initAuthManager();
        try {
            this.initPages();
            this.initNavigation();
            this.initModal();
            this.initCoverPreview();
            this.initIntroObserver();
            this.initAboutNav();
        } catch (e) {
            console.warn('页面初始化出错，但不影响登录功能:', e);
        }
        this.checkAuth();
    }

    initAuthManager() {
        this.authManager = new AuthForm(this.dataStore, () => this.onLogin());
    }

    initPages() {
        this.libraryPage = new LibraryPage(this.dataStore);
        this.recordsPage = new MyRecordsPage(this.dataStore);
        this.mapPage = new MapPage(this.dataStore);
        this.statsPage = new StatsPage(this.dataStore);
        this.shelfPage = new ShelfPage(this.dataStore);
        this.reportPage = new ReportPage(this.dataStore);
    }

    initNavigation() {
        document.querySelectorAll('.nav-item').forEach(item => {
            if (item.id === 'about-nav-item') return;
            item.addEventListener('click', () => {
                const pageId = item.dataset.page;
                this.navigateTo(pageId);
            });
        });
    }

    initAboutNav() {
        const aboutNav = document.getElementById('about-nav-item');
        if (aboutNav) {
            aboutNav.addEventListener('click', () => this.showIntro());
        }
    }

    showIntro() {
        document.getElementById('auth-section').classList.add('hidden');
        document.getElementById('main-section').classList.add('hidden');
        document.getElementById('intro-section').classList.remove('hidden');
        document.querySelector('.intro-hero').scrollIntoView({ behavior: 'smooth' });
        this.triggerRevealAnimations();
    }

    initIntroObserver() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.2, rootMargin: '0px 0px -40px 0px' });

        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    }

    triggerRevealAnimations() {
        setTimeout(() => {
            document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
        }, 200);
    }

    navigateTo(pageId) {
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        const targetNav = document.querySelector(`[data-page="${pageId}"]`);
        if (targetNav) targetNav.classList.add('active');

        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        const pageEl = document.getElementById(`page-${pageId}`);
        if (pageEl) pageEl.classList.add('active');

        this.currentPage = pageId;

        if (pageId === 'library' && this.libraryPage) this.libraryPage.refresh();
        else if (pageId === 'myrecords' && this.recordsPage) this.recordsPage.refresh();
        else if (pageId === 'map' && this.mapPage) setTimeout(() => this.mapPage.refresh(), 100);
        else if (pageId === 'stats' && this.statsPage) this.statsPage.refresh();
        else if (pageId === 'shelf' && this.shelfPage) setTimeout(() => this.shelfPage.render(), 50);
        else if (pageId === 'report' && this.reportPage) setTimeout(() => this.reportPage.render(), 100);
    }

    initModal() {
        const modal = document.getElementById('record-modal');
        document.getElementById('close-modal').addEventListener('click', () => this.closeModal());
        document.getElementById('cancel-record').addEventListener('click', () => this.closeModal());
        modal.addEventListener('click', (e) => { if (e.target === modal) this.closeModal(); });
        document.getElementById('record-form').addEventListener('submit', (e) => this.handleRecordSubmit(e));

        const detailModal = document.getElementById('book-detail-modal');
        document.getElementById('close-detail').addEventListener('click', () => detailModal.classList.add('hidden'));
        detailModal.addEventListener('click', (e) => { if (e.target === detailModal) detailModal.classList.add('hidden'); });
    }

    initCoverPreview() {
        const coverInput = document.getElementById('book-cover');
        const preview = document.getElementById('cover-preview');
        coverInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (ev) => { preview.innerHTML = `<img src="${ev.target.result}" alt="封面预览">`; };
                reader.readAsDataURL(file);
            }
        });
    }

    onLogin() {
        const user = this.dataStore.getCurrentUser();
        document.getElementById('current-user').textContent = user.username;
        document.getElementById('intro-section').classList.add('hidden');
        document.getElementById('auth-section').classList.add('hidden');
        document.getElementById('main-section').classList.remove('hidden');
        if (this.libraryPage) this.libraryPage.refresh();
    }

    checkAuth() {
        if (this.dataStore.isLoggedIn()) {
            this.onLogin();
            return true;
        }

        document.getElementById('intro-section').classList.remove('hidden');
        document.getElementById('auth-section').classList.add('hidden');
        document.getElementById('main-section').classList.add('hidden');
        this.triggerRevealAnimations();
        return false;
    }

    handleRecordSubmit(e) {
        e.preventDefault();
        const recordId = document.getElementById('record-id').value;
        const coverFile = document.getElementById('book-cover').files[0];
        const regionId = document.getElementById('record-city').value;
        const countryId = document.getElementById('record-country').value;

        let locationId = regionId || countryId;
        let locationName = '';
        const loc = this.dataStore.getLocationById(locationId);
        if (loc) locationName = loc.name;

        const recordData = {
            bookTitle: document.getElementById('book-title').value,
            bookAuthor: document.getElementById('book-author').value,
            locationId: locationId,
            locationName: locationName,
            readDate: document.getElementById('read-date').value,
            rating: document.getElementById('book-rating').value || '',
            tags: document.getElementById('book-tags').value.trim(),
            review: document.getElementById('book-review').value,
            cover: ''
        };

        if (coverFile) {
            const reader = new FileReader();
            reader.onload = (ev) => {
                recordData.cover = ev.target.result;
                this.saveRecord(recordId, recordData);
            };
            reader.readAsDataURL(coverFile);
        } else {
            if (recordId) {
                const existing = this.dataStore.getUserRecordById(recordId);
                if (existing) {
                    recordData.cover = existing.cover || '';
                    recordData.rating = existing.rating || recordData.rating;
                    recordData.tags = existing.tags || recordData.tags;
                }
            }
            this.saveRecord(recordId, recordData);
        }
    }

    saveRecord(recordId, recordData) {
        if (recordId) {
            this.dataStore.updateRecord(recordId, recordData);
            this.showToast('记录已更新', 'success');
        } else {
            this.dataStore.addRecord(recordData);
            this.showToast('记录已添加', 'success');
        }
        this.closeModal();
        this.refreshAll();
    }

    closeModal() {
        document.getElementById('record-modal').classList.add('hidden');
    }

    refreshAll() {
        if (this.currentPage === 'myrecords' && this.recordsPage) this.recordsPage.refresh();
        if (this.mapPage) this.mapPage.refresh();
        if (this.statsPage) this.statsPage.refresh();
    }

    showToast(message, type = '') {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.className = `toast ${type}`;
        toast.classList.remove('hidden');
        setTimeout(() => toast.classList.add('hidden'), 3000);
    }

    editRecord(recordId) { this.openAddModal(recordId); }

    deleteRecord(recordId) {
        if (confirm('确定要删除这条记录吗？')) {
            this.dataStore.deleteRecord(recordId);
            this.showToast('记录已删除', 'success');
            this.refreshAll();
        }
    }

    openAddModal(recordId = null) {
        this.recordsPage.openAddModal(recordId);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.app = new ReadingTracker();
});
