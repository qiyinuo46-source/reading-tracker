const STORAGE_KEYS = {
    CURRENT_USER: 'currentUser',
    RECORDS_PREFIX: 'records_'
};

function getCurrentUser() {
    const saved = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return saved ? JSON.parse(saved) : null;
}

function setCurrentUser(user) {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
}

function removeCurrentUser() {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
}

function getUserRecords(userId) {
    const saved = localStorage.getItem(`${STORAGE_KEYS.RECORDS_PREFIX}${userId}`);
    return saved ? JSON.parse(saved) : [];
}

function saveUserRecords(userId, records) {
    localStorage.setItem(`${STORAGE_KEYS.RECORDS_PREFIX}${userId}`, JSON.stringify(records));
}

function formatDate(date) {
    const d = new Date(date);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function formatDateDisplay(date) {
    const d = new Date(date);
    return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
}

function getMonthName(month) {
    const months = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月'];
    return months[month];
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function executedFunction(...args) {
        if (!inThrottle) {
            func(...args);
            inThrottle = true;
            setTimeout(() => (inThrottle = false), limit);
        }
    };
}