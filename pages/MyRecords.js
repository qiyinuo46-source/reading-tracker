class MyRecordsPage {
    constructor(dataStore) {
        this.dataStore = dataStore;
        this.init();
    }

    init() {
        this.bindEvents();
        this.render();
    }

    bindEvents() {
        document.getElementById('add-record-btn').addEventListener('click', () => this.openAddModal());
        document.getElementById('record-country').addEventListener('change', (e) => {
            this.updateSubSelector(e.target.value);
        });
    }

    render() {
        const list = document.getElementById('records-list');
        const records = this.dataStore.getUserRecords();

        if (records.length === 0) {
            list.innerHTML = this.getEmptyState();
            return;
        }

        const sorted = [...records].sort((a, b) => new Date(b.readDate) - new Date(a.readDate));
        list.innerHTML = sorted.map(r => this.renderRecordItem(r)).join('');
    }

    renderRecordItem(record) {
        const coverSrc = record.cover || `covers/《${record.bookTitle}》.webp`;
        return `
            <div class="record-item has-cover" data-record-id="${record.id}">
                <img src="${coverSrc}" alt="${record.bookTitle}" class="record-item-img"
                    onerror="this.style.display='none';this.nextElementSibling.style.display='flex';">
                <div class="record-item-img record-item-fallback" style="display:none"><i class="fas fa-book"></i></div>
                <div class="record-item-content">
                    <div class="record-item-header">
                        <h3 class="record-item-title">${record.bookTitle}</h3>
                        <div class="record-item-actions">
                            <button class="edit-btn" onclick="window.app.editRecord('${record.id}')">
                                <i class="fas fa-edit"></i> 编辑
                            </button>
                            <button class="delete-btn" onclick="window.app.deleteRecord('${record.id}')">
                                <i class="fas fa-trash"></i> 删除
                            </button>
                        </div>
                    </div>
                    <div class="record-item-meta">
                        <span><i class="fas fa-user"></i> ${record.bookAuthor}</span>
                        <span><i class="fas fa-map-marker-alt"></i> ${record.locationName}</span>
                        <span><i class="fas fa-calendar"></i> ${record.readDate}</span>
                    </div>
                    ${record.rating ? `<div class="record-item-rating">${this.renderRating(record.rating)}</div>` : ''}
                    ${record.tags ? `<div class="record-item-tags">${this.renderTags(record.tags)}</div>` : ''}
                    <div class="record-item-review"><p>${record.review || '暂无评论'}</p></div>
                </div>
            </div>
        `;
    }

    getEmptyState() {
        return `
            <div class="empty-state">
                <i class="fas fa-bookmark"></i>
                <h3>暂无读书记录</h3>
                <p>点击上方"添加记录"按钮开始记录你的阅读之旅</p>
            </div>
        `;
    }

    initLocationSelectors() {
        const countrySelect = document.getElementById('record-country');
        const countries = this.dataStore.getCountries();

        countrySelect.innerHTML = `
            <option value="">请选择国家</option>
            <optgroup label="中国">
                <option value="china">中国</option>
            </optgroup>
            <optgroup label="世界其他国家">
                ${countries.filter(c => c.id !== 'china').map(c =>
                    `<option value="${c.id}">${c.name}</option>`
                ).join('')}
            </optgroup>
        `;
    }

    updateSubSelector(countryId) {
        const subSelect = document.getElementById('record-city');

        if (countryId) {
            const subRegions = this.dataStore.getSubRegions(countryId);
            if (subRegions.length > 0) {
                const label = countryId === 'china' ? '省份/直辖市' : '城市';
                subSelect.innerHTML = `
                    <option value="">选择${label}或保持国家级别</option>
                    ${subRegions.map(r => `<option value="${r.id}">${r.name}</option>`).join('')}
                `;
                subSelect.disabled = false;
                return;
            }
        }

        subSelect.innerHTML = '<option value="">选择城市或保持国家级别</option>';
        subSelect.disabled = true;
    }

    openAddModal(recordId = null) {
        const modal = document.getElementById('record-modal');
        const form = document.getElementById('record-form');
        const title = document.getElementById('modal-title');

        form.reset();
        document.getElementById('record-id').value = '';
        document.getElementById('cover-preview').innerHTML = '<i class="fas fa-image"></i>';
        this.initLocationSelectors();

        if (recordId) {
            const record = this.dataStore.getUserRecordById(recordId);
            if (record) {
                title.innerHTML = '<i class="fas fa-edit"></i> 编辑记录';
                document.getElementById('record-id').value = record.id;
                document.getElementById('book-title').value = record.bookTitle;
                document.getElementById('book-author').value = record.bookAuthor;

                const loc = this.dataStore.getLocationById(record.locationId);
                if (loc) {
                    if (loc.country === '中国' && ['province', 'municipality', 'sar'].includes(loc.type)) {
                        document.getElementById('record-country').value = 'china';
                        this.updateSubSelector('china');
                        document.getElementById('record-city').value = record.locationId;
                    } else if (loc.type === 'city') {
                        const country = this.dataStore.getCountries().find(c => c.name === loc.country);
                        if (country) {
                            document.getElementById('record-country').value = country.id;
                            this.updateSubSelector(country.id);
                            document.getElementById('record-city').value = record.locationId;
                        }
                    } else {
                        document.getElementById('record-country').value = record.locationId;
                        this.updateSubSelector(record.locationId);
                    }
                }

                document.getElementById('read-date').value = record.readDate;
                document.getElementById('book-rating').value = record.rating || '';
                document.getElementById('book-tags').value = record.tags || '';
                document.getElementById('book-review').value = record.review || '';
                if (record.cover) {
                    document.getElementById('cover-preview').innerHTML = `<img src="${record.cover}" alt="封面">`;
                }
            }
        } else {
            title.innerHTML = '<i class="fas fa-plus"></i> 添加记录';
            document.getElementById('read-date').valueAsDate = new Date();
            this.updateSubSelector('');
        }

        modal.classList.remove('hidden');
    }

    renderRating(rating) {
        const stars = Array.from({ length: Number(rating) }, () => '<i class="fas fa-star"></i>').join('');
        return `${stars}<span>${rating} 分</span>`;
    }

    renderTags(tags) {
        return tags.split(',').map(t => t.trim()).filter(Boolean)
            .map(t => `<span class="tag-badge">${t}</span>`).join(' ');
    }

    refresh() { this.render(); }
}
