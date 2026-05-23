class ShelfPage {
    constructor(dataStore) {
        this.dataStore = dataStore;
        this._year = new Date().getFullYear();
    }

    static SPINE_COLORS = [
        '#8b2500', '#4a3623', '#1b3a4b', '#2d5a3f', '#5c1a3b',
        '#3d2b1f', '#1c4a4a', '#6b3a2a', '#4a1a2e', '#2e4057',
        '#7a4a1a', '#1f3d3d', '#5c2e1a', '#3a1f3a', '#2c4a2c',
        '#8b4513', '#1a3a5c', '#4e2a1a', '#2e1f3a', '#3a4a1a',
        '#6b1a1a', '#1a4a3a', '#4a2e5c', '#5c4a1a', '#2a1a3a',
        '#3a5c1a', '#7a2e1a', '#1a3a4a', '#5c1a1a', '#3a4a2e',
    ];

    // ---------- 主渲染入口 ----------

    render() {
        const container = document.getElementById('shelf-app');
        if (!container) return;

        const toRead   = this.dataStore.getBooksByStatus('to-read');
        const finished = this._getFinishedBooks();

        container.innerHTML = `
            ${this._renderToolbar()}
            <div class="shelf-panels shelf-panels--two">
                ${this._renderPanel('to-read',  'To Read',    toRead,   'shelf-panel--warm')}
                ${this._renderPanel('finished', 'Finished',   finished, 'shelf-panel--green')}
            </div>`;

        // 年份切换事件绑定
        const yearSel = document.getElementById('shelf-year-select');
        if (yearSel) {
            yearSel.addEventListener('change', () => {
                this._year = parseInt(yearSel.value, 10);
                this.render();
            });
        }
    }

    // ---------- Finished 数据：用户已读记录 + finished 状态的书 ----------

    _getFinishedBooks() {
        // 用户阅读记录（按选中年份过滤）
        const yearRecords = this.dataStore.getUserRecords().filter(r => {
            return r.readDate && r.readDate.startsWith(String(this._year));
        });

        // 用户记录格式 → 统一格式
        const fromRecords = yearRecords.map(r => ({
            title: r.bookTitle || '未命名',
            author: r.bookAuthor || '未知作者',
            cover: r.cover || '',
            _readDate: r.readDate
        }));

        // finished 状态的推荐库书籍
        const fromStatus = this.dataStore.getBooksByStatus('finished')
            .filter(b => !fromRecords.some(r => r.title === b.title)); // 去重

        return [...fromRecords, ...fromStatus];
    }

    // ---------- 顶部工具栏（含年份选择） ----------

    _renderToolbar() {
        const years = this._getAvailableYears();
        const yearOpts = years.map(y =>
            `<option value="${y}" ${y === this._year ? 'selected' : ''}>${y}</option>`
        ).join('');

        return `
            <div class="shelf-toolbar">
                <div class="shelf-toolbar-left">
                    <span class="shelf-toolbar-icon"><i class="fas fa-layer-group"></i></span>
                    <span class="shelf-toolbar-title">Year-in-Reading Shelf</span>
                    <span class="shelf-toolbar-sub">年度书架</span>
                </div>
                <div class="shelf-toolbar-actions">
                    <button class="shelf-sort-btn"><i class="fas fa-random"></i> Auto By Status</button>
                    <button class="shelf-sort-btn active"><i class="fas fa-palette"></i> Auto By Color</button>
                    <button class="shelf-sort-btn"><i class="fas fa-arrows-alt-v"></i> Auto By Size</button>
                    <span class="shelf-toolbar-sep">|</span>
                    <div class="shelf-year-select">
                        <i class="fas fa-calendar-alt"></i>
                        <select id="shelf-year-select">${yearOpts}</select>
                    </div>
                </div>
            </div>`;
    }

    _getAvailableYears() {
        const years = new Set();
        years.add(new Date().getFullYear());
        this.dataStore.getUserRecords().forEach(r => {
            if (r.readDate) {
                const y = parseInt(r.readDate.slice(0, 4), 10);
                if (!isNaN(y)) years.add(y);
            }
        });
        return [...years].sort((a, b) => b - a);
    }

    // ---------- 三栏面板 ----------

    _renderPanel(key, label, books, toneClass) {
        const isEmpty = !books || books.length === 0;
        return `
            <div class="shelf-panel ${toneClass}">
                <div class="shelf-panel-header">
                    <h3>${label}</h3>
                    <span class="shelf-panel-count">${books.length} 本</span>
                </div>
                <div class="shelf-panel-body">
                    ${isEmpty
                        ? `<div class="shelf-panel-empty"><i class="fas fa-book-open"></i><span>—</span></div>`
                        : (key === 'to-read' || key === 'finished'
                            ? this._renderSpines(books)
                            : this._renderCovers(books, key))}
                </div>
                <div class="shelf-ledge">
                    <div class="shelf-ledge-top"></div>
                    <div class="shelf-ledge-front"></div>
                </div>
            </div>`;
    }

    // ---------- 封面展示 ----------

    _renderCovers(books, key) {
        if (key === 'finished') {
            const perRow = 5;
            const rows = [];
            for (let i = 0; i < books.length; i += perRow) {
                rows.push(books.slice(i, i + perRow));
            }
            return rows.map(row => `
                <div class="shelf-covers-row">
                    ${row.map((book, idx) => this._renderCover(book, idx)).join('')}
                </div>
            `).join('');
        }
        return `<div class="shelf-covers-row">${books.map((book, idx) => this._renderCover(book, idx)).join('')}</div>`;
    }

    _renderCover(book, idx) {
        const title = book.title || book.bookTitle || '';
        const coverSrc = book.cover || `covers/《${title}》.webp`;
        return `
            <div class="shelf-cover-item" style="animation-delay:${idx * 0.05}s">
                <img src="${coverSrc}" alt="${title}"
                    onerror="this.style.display='none';this.nextElementSibling.style.display='flex';">
                <div class="shelf-cover-fallback" style="display:none">
                    <span>${this._esc(title)}</span>
                </div>
                <p class="shelf-cover-label" title="${this._esc(title)}">${this._esc(title)}</p>
            </div>`;
    }

    // ---------- 书脊展示（To Read） ----------

    _renderSpines(books) {
        return `
            <div class="shelf-spines-row">
                ${books.map((book, idx) => {
                    const color = ShelfPage.SPINE_COLORS[idx % ShelfPage.SPINE_COLORS.length];
                    const h = 155 + (idx * 11) % 32;
                    const title = book.title || book.bookTitle || '';
                    const coverSrc = book.cover || `covers/《${title}》.webp`;
                    return `
                        <div class="shelf-spine-item" style="--spine-c:${color};--spine-h:${h}px;animation-delay:${idx * 0.04}s">
                            <div class="shelf-spine-top" style="background-image:url('${coverSrc}')"></div>
                            <div class="shelf-spine-body">
                                <span class="shelf-spine-title">${this._esc(title)}</span>
                                <span class="shelf-spine-author">${this._esc(book.author || book.bookAuthor || '')}</span>
                            </div>
                            <div class="shelf-spine-foot"></div>
                        </div>`;
                }).join('')}
            </div>`;
    }

    _esc(s) {
        const d = document.createElement('div');
        d.textContent = s || '';
        return d.innerHTML;
    }
}
