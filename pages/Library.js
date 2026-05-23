class LibraryPage {
    constructor(dataStore) {
        this.dataStore = dataStore;
        this.selectedCountry = '';
        this.init();
    }

    init() {
        this.bindEvents();
        this.render();
        this.initLocationSelector();
    }

    bindEvents() {
        document.getElementById('country-select').addEventListener('change', (e) => {
            this.selectedCountry = e.target.value;
            this.updateSubSelector();
            this.render();
        });
        document.getElementById('city-select').addEventListener('change', () => this.render());
    }

    initLocationSelector() {
        const countrySelect = document.getElementById('country-select');
        const countries = this.dataStore.getCountries();

        countrySelect.innerHTML = `
            <option value="">全部地区</option>
            <optgroup label="中国">
                <option value="china">中国（全部）</option>
            </optgroup>
            <optgroup label="世界其他国家">
                ${countries.filter(c => c.id !== 'china').map(c =>
                    `<option value="${c.id}">${c.name}</option>`
                ).join('')}
            </optgroup>
        `;
        this.updateSubSelector();
    }

    updateSubSelector() {
        const subSelect = document.getElementById('city-select');

        if (this.selectedCountry) {
            const subRegions = this.dataStore.getSubRegions(this.selectedCountry);
            if (subRegions.length > 0) {
                const label = this.selectedCountry === 'china' ? '省份/直辖市' : '城市';
                subSelect.innerHTML = `
                    <option value="">全部${label}</option>
                    ${subRegions.map(r => `<option value="${r.id}">${r.name}</option>`).join('')}
                `;
                subSelect.disabled = false;
                return;
            }
        }

        subSelect.innerHTML = '<option value="">请先选择国家</option>';
        subSelect.disabled = true;
    }

    render() {
        const grid = document.getElementById('library-grid');
        const countryFilter = document.getElementById('country-select').value;
        const subFilter = document.getElementById('city-select').value;

        let books = this.dataStore.getLibraryBooks();

        if (subFilter) {
            books = books.filter(book => book.locationId === subFilter);
        } else if (countryFilter) {
            books = books.filter(book => {
                const loc = this.dataStore.getLocationById(book.locationId);
                if (!loc) return false;
                if (loc.type === 'country') return book.locationId === countryFilter;
                return loc.country === (countryFilter === 'china' ? '中国' : this.dataStore.getLocationById(countryFilter)?.name);
            });
        }

        if (books.length === 0) {
            grid.innerHTML = this.getEmptyState();
            return;
        }

        grid.innerHTML = books.map(book => this.renderBookCard(book)).join('');
        this.attachCardEvents();
    }

    renderBookCard(book) {
        const coverSrc = book.cover || `covers/《${book.title}》.webp`;
        const displayTitle = book.sublocation ? `${book.title}（${book.sublocation}）` : book.title;
        const status = this.dataStore.getBookStatus(book.id);
        const isToRead = status === 'to-read';

        return `
            <div class="book-card has-cover" data-book-id="${book.id}">
                <img src="${coverSrc}" alt="${book.title}" class="book-card-img"
                    onerror="this.style.display='none';this.nextElementSibling.style.display='flex';">
                <div class="book-card-img book-card-fallback" style="display:none"><i class="fas fa-book"></i></div>
                <div class="book-card-content">
                    <h3 class="book-card-title">${displayTitle}</h3>
                    <p class="book-card-author">${book.author}</p>
                    <span class="book-card-location">
                        <i class="fas fa-map-marker-alt"></i>
                        ${book.locationName}
                    </span>
                </div>
                <button class="btn-want-read ${isToRead ? 'added' : ''}" data-book-id="${book.id}"
                    title="${isToRead ? '已加入书架' : '想读'}">
                    <i class="fas ${isToRead ? 'fa-check' : 'fa-bookmark'}"></i>
                </button>
            </div>
        `;
    }

    attachCardEvents() {
        document.querySelectorAll('.book-card').forEach(card => {
            card.addEventListener('click', () => this.showBookDetail(card.dataset.bookId));
        });
        document.querySelectorAll('.btn-want-read').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const bookId = btn.dataset.bookId;
                this.dataStore.setBookStatus(bookId, 'to-read');
                this.render();
                if (typeof window.app?.shelfPage?.render === 'function') {
                    window.app.shelfPage.render();
                }
            });
        });
    }

    showBookDetail(bookId) {
        const book = this.dataStore.getLibraryBookById(bookId);
        if (!book) return;

        const modal = document.getElementById('book-detail-modal');
        const content = document.getElementById('book-detail-content');
        const title = document.getElementById('detail-title');
        const displayTitle = book.sublocation ? `${book.title}（${book.sublocation}）` : book.title;

        title.textContent = displayTitle;
        content.innerHTML = `
            <div class="book-detail-img">
                <img src="${book.cover || `covers/《${book.title}》.webp`}" alt="${book.title}"
                    onerror="this.style.display='none';var f=document.createElement('i');f.className='fas fa-book';this.parentElement.appendChild(f);">
            </div>
            <div class="book-detail-meta">
                <span><i class="fas fa-user"></i> ${book.author}</span>
                <span><i class="fas fa-map-marker-alt"></i> ${book.locationName}</span>
                <span><i class="fas fa-star"></i> ${book.rating}</span>
            </div>
            <div class="book-detail-review">
                <h4>简介</h4>
                <p>${book.description || '暂无简介'}</p>
            </div>
        `;

        modal.classList.remove('hidden');
    }

    getEmptyState() {
        return `
            <div class="empty-state">
                <i class="fas fa-book"></i>
                <h3>暂无书籍</h3>
                <p>请选择其他地区浏览</p>
            </div>
        `;
    }

    refresh() { this.render(); }
}
