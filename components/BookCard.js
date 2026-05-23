class BookCard {
    constructor(book, onClick) {
        this.book = book;
        this.onClick = onClick;
    }

    render() {
        const coverSrc = this.book.cover || `covers/《${this.book.title}》.webp`;
        return `
            <div class="book-card has-cover" data-book-id="${this.book.id}">
                <img src="${coverSrc}" alt="${this.book.title}" class="book-card-img"
                    onerror="this.style.display='none';this.nextElementSibling.style.display='flex';">
                <div class="book-card-img book-card-fallback" style="display:none"><i class="fas fa-book"></i></div>
                <div class="book-card-content">
                    <h3 class="book-card-title">${this.book.title}</h3>
                    <p class="book-card-author">${this.book.author}</p>
                    <span class="book-card-location">
                        <i class="fas fa-map-marker-alt"></i>
                        ${this.book.locationName}
                    </span>
                </div>
            </div>
        `;
    }

    attachEvents(container) {
        container.querySelector(`[data-book-id="${this.book.id}"]`)
            .addEventListener('click', () => this.onClick(this.book.id));
    }
}