class RecordItem {
    constructor(record, onEdit, onDelete) {
        this.record = record;
        this.onEdit = onEdit;
        this.onDelete = onDelete;
    }

    render() {
        const coverSrc = this.record.cover || `covers/《${this.record.bookTitle}》.webp`;
        return `
            <div class="record-item has-cover" data-record-id="${this.record.id}">
                <img src="${coverSrc}" alt="${this.record.bookTitle}" class="record-item-img"
                    onerror="this.style.display='none';this.nextElementSibling.style.display='flex';">
                <div class="record-item-img record-item-fallback" style="display:none"><i class="fas fa-book"></i></div>
                <div class="record-item-content">
                    <div class="record-item-header">
                        <h3 class="record-item-title">${this.record.bookTitle}</h3>
                        <div class="record-item-actions">
                            <button class="edit-btn" onclick="window.app.editRecord('${this.record.id}')">
                                <i class="fas fa-edit"></i> 编辑
                            </button>
                            <button class="delete-btn" onclick="window.app.deleteRecord('${this.record.id}')">
                                <i class="fas fa-trash"></i> 删除
                            </button>
                        </div>
                    </div>
                    <div class="record-item-meta">
                        <span><i class="fas fa-user"></i> ${this.record.bookAuthor}</span>
                        <span><i class="fas fa-map-marker-alt"></i> ${this.record.locationName}</span>
                        <span><i class="fas fa-calendar"></i> ${this.record.readDate}</span>
                    </div>
                    <div class="record-item-review">
                        <p>${this.record.review || '暂无评论'}</p>
                    </div>
                </div>
            </div>
        `;
    }
}