class ReportPage {
    constructor(dataStore) {
        this.dataStore = dataStore;
        this.map = null;
        this._year = new Date().getFullYear();
        this._polygons = [];
        this._markers = [];
        this._readCountryIds = new Set();
        this._readBookMap = new Map();
        this._layerRendered = false;
    }

    // ---------- 地图初始化 ----------

    initMap() {
        // 销毁旧地图实例
        if (this.map) {
            try { this.map.destroy(); } catch (e) { /* ignore */ }
            this.map = null;
        }
        this._layerRendered = false;
        this._polygons = [];
        this._markers = [];

        const el = document.getElementById('report-map');
        if (!el) return;
        el.innerHTML = '';

        this.map = new AMap.Map('report-map', {
            zoom: 2,
            center: [20, 15],
            viewMode: '2D',
            resizeEnable: true,
            showLabel: false,
            mapStyle: 'amap://styles/dark',
            features: ['bg', 'road'],
        });
    }

    // ---------- 主渲染 ----------

    render() {
        const container = document.getElementById('report-app');
        if (!container) return;

        const done = this._buildReadData();
        const totalBooks = [...this._readBookMap.values()].reduce((s, a) => s + a.length, 0);

        container.innerHTML = `
            <div class="report-container">
                ${this._renderHeader(totalBooks, done)}
                <div class="report-body">
                    <div class="report-map-wrap">
                        <div id="report-map" class="report-map"></div>
                    </div>
                </div>
            </div>`;

        // 等 DOM 就绪后再初始化地图
        setTimeout(() => {
            this.initMap();
            if (this.map) {
                const tryRender = () => {
                    if (this._layerRendered) return;
                    this._layerRendered = true;
                    this._renderMapLayer();
                };
                this.map.on('complete', tryRender);
                // AMap dark-style 下 complete 事件可能不触发，加多层保底
                setTimeout(tryRender, 600);
                setTimeout(() => { if (!this._layerRendered) tryRender(); }, 2000);
            }
        }, 150);

        // 年份切换
        const sel = document.getElementById('report-year-select');
        if (sel) {
            sel.addEventListener('change', () => {
                this._year = parseInt(sel.value, 10);
                this.render();
            });
        }
    }

    // ---------- 头部：标题 + 年份选择器 ----------

    _renderHeader(totalBooks, countries) {
        const years = this._getYears();
        const opts = years.map(y =>
            `<option value="${y}" ${y === this._year ? 'selected' : ''}>${y}</option>`
        ).join('');
        return `
            <div class="report-header">
                <div class="report-header-badge">Year-in-Books</div>
                <h1 class="report-title">${this._year} 年读书年度报告</h1>
                <p class="report-subtitle">
                    这一年，你游历了 <strong>${countries}</strong> 个国家/地区，
                    读完了 <strong>${totalBooks}</strong> 本书
                </p>
                <div class="report-year-picker">
                    <i class="fas fa-chevron-left" id="report-year-prev"></i>
                    <select id="report-year-select">${opts}</select>
                    <i class="fas fa-chevron-right" id="report-year-next"></i>
                </div>
            </div>`;
    }

    _getYears() {
        const s = new Set();
        s.add(new Date().getFullYear());
        this.dataStore.getUserRecords().forEach(r => {
            if (r.readDate) { const y = parseInt(r.readDate.slice(0, 4), 10); if (!isNaN(y)) s.add(y); }
        });
        return [...s].sort((a, b) => b - a);
    }

    // ---------- 构建年度已读数据 ----------

    _buildReadData() {
        this._readCountryIds = new Set();
        this._readBookMap = new Map();

        const records = this.dataStore.getUserRecords().filter(r =>
            r.readDate && r.readDate.startsWith(String(this._year))
        );

        records.forEach(r => {
            const loc = this.dataStore.getLocationById(r.locationId);
            if (!loc) return;

            // 找到所属国家
            let countryId, countryName;
            if (loc.type === 'country') {
                countryId = loc.id;
                countryName = loc.name;
            } else if (loc.country === '中国') {
                countryId = 'china';
                countryName = '中国';
            } else {
                const parent = this.dataStore.getCountries().find(c => c.name === loc.country);
                if (parent) { countryId = parent.id; countryName = parent.name; }
                else { countryId = loc.country; countryName = loc.country; }
            }

            if (!countryId) return;

            this._readCountryIds.add(countryId);
            if (!this._readBookMap.has(countryId)) this._readBookMap.set(countryId, []);
            this._readBookMap.get(countryId).push({
                title: r.bookTitle || '',
                author: r.bookAuthor || '',
                cover: r.cover || '',
                date: r.readDate || '',
                locationName: loc.name
            });
        });

        return this._readCountryIds.size;
    }

    // ---------- 地图渲染 ----------

    // GeoJSON NAME_ZH / NAME 到 LOCATIONS.name 的映射表
    _ZH_MAP = {
        '中华人民共和国': '中国',
        '大韩民国': '韩国',
        '朝鲜民主主义人民共和国': '朝鲜',
        '阿拉伯联合酋长国': '阿联酋',
        '蒙古国': '蒙古',
        '中华民国': '台湾省',
    };

    _EN_MAP = {
        'China': '中国',
        'South Korea': '韩国',
        'North Korea': '朝鲜',
        'United Arab Emirates': '阿联酋',
        'Mongolia': '蒙古',
        'United States of America': '美国',
        'United Kingdom': '英国',
        'Russia': '俄罗斯',
        'France': '法国',
        'Japan': '日本',
        'Germany': '德国',
    };

    _resolveLocation(nameZh, nameEn, locations) {
        // 1) 直接匹配
        let loc = locations.find(l => l.name === nameZh);
        if (loc) return loc;

        // 2) 中文映射表
        const zhMapped = this._ZH_MAP[nameZh];
        if (zhMapped) {
            loc = locations.find(l => l.name === zhMapped);
            if (loc) return loc;
        }

        // 3) 英文映射表
        const enMapped = this._EN_MAP[nameEn];
        if (enMapped) {
            loc = locations.find(l => l.name === enMapped);
            if (loc) return loc;
        }

        return null;
    }

    _renderMapLayer() {
        this._clearMapLayer();
        if (!this.map || typeof WORLD_GEOJSON === 'undefined' || !WORLD_GEOJSON) return;

        const features = WORLD_GEOJSON.features;
        if (!features) return;

        const locations = this.dataStore.getCountries();

        features.forEach(feature => {
            const props = feature.properties;
            const nameZh = props.NAME_ZH || props.NAME || '';
            const nameEn = props.NAME || '';

            const location = this._resolveLocation(nameZh, nameEn, locations);
            const isRead = location ? this._readCountryIds.has(location.id) : false;

            // 变换坐标
            const geom = this._transformGeoJSON(props, feature.geometry);
            if (!geom) return;

            // 渲染多边形
            const polys = this._geomToPath(geom);
            polys.forEach(path => {
                if (path.length < 3) return;
                const poly = new AMap.Polygon({
                    path: path,
                    fillColor: isRead ? '#e8a835' : '#1e2a35',
                    fillOpacity: isRead ? 0.65 : 0.25,
                    strokeColor: isRead ? '#c68e2e' : '#2a3a48',
                    strokeWeight: isRead ? 1.5 : 0.5,
                    strokeOpacity: isRead ? 0.9 : 0.7,
                    strokeStyle: 'solid',
                    zIndex: isRead ? 30 : 10,
                });
                this.map.add(poly);
                this._polygons.push(poly);
            });

            // 已读国家：放置书封标记
            if (isRead && location && props.LABEL_X != null && props.LABEL_Y != null) {
                const pos = WGS84_TO_GCJ02(props.LABEL_X, props.LABEL_Y);
                this._placeBookMarkers(location, pos);
            }
        });
    }

    _geomToPath(geometry) {
        const paths = [];
        const addRing = (ring) => {
            paths.push(ring.map(p => [p[0], p[1]]));
        };
        if (geometry.type === 'Polygon') {
            geometry.coordinates.forEach(addRing);
        } else if (geometry.type === 'MultiPolygon') {
            geometry.coordinates.forEach(poly => poly.forEach(addRing));
        }
        return paths;
    }

    _transformGeoJSON(props, geometry) {
        const clone = JSON.parse(JSON.stringify(geometry));
        const transformRing = (ring) => {
            return ring.map(p => WGS84_TO_GCJ02(p[0], p[1]));
        };
        if (clone.type === 'Polygon') {
            clone.coordinates = clone.coordinates.map(transformRing);
        } else if (clone.type === 'MultiPolygon') {
            clone.coordinates = clone.coordinates.map(poly => poly.map(transformRing));
        }
        return clone;
    }

    // ---------- 书封标记（每个国家最多展示3本） ----------

    _placeBookMarkers(location, basePos) {
        const books = this._readBookMap.get(location.id);
        if (!books || !books.length) return;

        const display = books.slice(0, 3);
        display.forEach((book, idx) => {
            // 偏移避免重叠
            const offsetLng = (idx - (display.length - 1) / 2) * 2.5;
            const pos = [basePos[0] + offsetLng, basePos[1]];

            const coverSrc = book.cover || `covers/《${book.title}》.webp`;
            const markerEl = document.createElement('div');
            markerEl.className = 'report-book-marker';
            markerEl.innerHTML = `
                <div class="report-book-pin"></div>
                <div class="report-book-card">
                    <img src="${coverSrc}" alt="${this._esc(book.title)}"
                        onerror="this.style.display='none';this.nextElementSibling.style.display='flex';">
                    <div class="report-book-card-fb" style="display:none"><span>${this._esc(book.title)}</span></div>
                    <div class="report-book-tooltip">
                        <strong>${this._esc(book.title)}</strong>
                        <span>${this._esc(book.author)}</span>
                        <small>${book.locationName} · ${book.date}</small>
                    </div>
                </div>`;

            const marker = new AMap.Marker({
                position: pos,
                content: markerEl,
                offset: new AMap.Pixel(-22, -80),
                zIndex: 110 + idx,
            });
            this.map.add(marker);
            this._markers.push(marker);
        });
    }

    // ---------- 清理 ----------

    _clearMapLayer() {
        if (this._polygons.length) { this.map.remove(this._polygons); this._polygons = []; }
        if (this._markers.length) { this.map.remove(this._markers); this._markers = []; }
    }

    refresh() {
        this.render();
    }

    _esc(s) {
        const d = document.createElement('div');
        d.textContent = s || '';
        return d.innerHTML;
    }
}
