class MapPage {
    constructor(dataStore) {
        this.dataStore = dataStore;
        this.map = null;
        this.markers = [];
        this.infoWindows = [];
        this.polygons = [];
        this.geoPolygons = [];
        this.geoTexts = [];
        this.geojsonData = null;
        this.viewMode = 'world';
        this._chinaCache = null;
        this._chinaPolygons = [];
        this._countryHoverRefs = new Map();
        this._selectedLocation = null;
        this._selectedPolygons = [];
        this._polygonClickFlag = false;
        this._nameMap = null;
        this.init();
    }

    // 中国各省份/直辖市/自治区/特别行政区的视觉中心坐标
    static CHINA_CENTERS = {
        '北京市': [116.40, 40.20],
        '天津市': [117.38, 39.34],
        '河北省': [115.76, 38.51],
        '山西省': [112.33, 37.57],
        '内蒙古自治区': [111.65, 40.80],
        '辽宁省': [122.55, 41.52],
        '吉林省': [126.00, 43.68],
        '黑龙江省': [127.55, 47.50],
        '上海市': [121.47, 31.23],
        '江苏省': [119.80, 33.05],
        '浙江省': [120.50, 29.30],
        '安徽省': [117.00, 31.80],
        '福建省': [118.05, 26.30],
        '江西省': [116.00, 27.80],
        '山东省': [117.60, 36.05],
        '河南省': [113.70, 33.85],
        '湖北省': [112.35, 30.95],
        '湖南省': [111.70, 28.00],
        '广东省': [113.55, 23.50],
        '广西壮族自治区': [108.35, 23.80],
        '海南省': [109.75, 19.20],
        '重庆市': [106.90, 30.00],
        '四川省': [103.50, 30.50],
        '贵州省': [106.70, 26.80],
        '云南省': [101.00, 25.05],
        '西藏自治区': [88.50, 31.00],
        '陕西省': [108.90, 35.35],
        '甘肃省': [104.00, 38.00],
        '青海省': [96.10, 35.05],
        '宁夏回族自治区': [106.20, 37.30],
        '新疆维吾尔自治区': [84.50, 41.00],
        '台湾省': [120.95, 23.72],
        '香港特别行政区': [114.17, 22.32],
        '澳门特别行政区': [113.55, 22.20],
    };

    _getChinaCenter(name) {
        const c = MapPage.CHINA_CENTERS[name];
        if (c) return c;
        const stripped = name.replace(/省|市|自治区|维吾尔|回族|壮族|特别行政区/g, '');
        for (const [key, val] of Object.entries(MapPage.CHINA_CENTERS)) {
            if (key.includes(stripped) || stripped.includes(key.replace(/省|市|自治区|维吾尔|回族|壮族|特别行政区/g, ''))) {
                return val;
            }
        }
        return null;
    }

    init() {
        this.initMap();
        this.initToggle();
        this.loadGeoJSON();
        this.initSearch();
        this.render();

        this.map.on('click', () => {
            if (!this._polygonClickFlag) {
                this._deselectAll();
            }
        });
    }

    initMap() {
        this.map = new AMap.Map('map', {
            zoom: 2,
            center: [0, 20],
            viewMode: '2D',
            resizeEnable: true,
            showLabel: false
        });
    }

    initToggle() {
        document.getElementById('world-map-btn').addEventListener('click', () => this.setViewMode('world'));
        document.getElementById('china-map-btn').addEventListener('click', () => this.setViewMode('china'));
    }

    loadGeoJSON() {
        if (typeof WORLD_GEOJSON === 'undefined' || !WORLD_GEOJSON) {
            console.warn('GeoJSON 数据未加载');
            this.geojsonData = null;
            return;
        }

        this.geojsonData = WORLD_GEOJSON;

        if (this.geojsonData && this.geojsonData.features) {
            this.geojsonData.features.forEach(feature => {
                feature.geometry = this._transformGeometry(feature.geometry);
            });

            this._nameMap = new Map();
            this.geojsonData.features.forEach(feature => {
                const zh = feature.properties.NAME_ZH || feature.properties.NAME || '';
                const en = feature.properties.NAME || '';
                if (zh && en) this._nameMap.set(zh, en);
            });
        }

        if (this.viewMode === 'world') this.updateMap();
    }

    _transformGeometry(geometry) {
        const clone = JSON.parse(JSON.stringify(geometry));
        if (clone.type === 'Polygon') {
            clone.coordinates = clone.coordinates.map(ring =>
                ring.map(p => WGS84_TO_GCJ02(p[0], p[1]))
            );
        } else if (clone.type === 'MultiPolygon') {
            clone.coordinates = clone.coordinates.map(poly =>
                poly.map(ring =>
                    ring.map(p => WGS84_TO_GCJ02(p[0], p[1]))
                )
            );
        }
        return clone;
    }

    setViewMode(mode) {
        if (this.viewMode === mode) return;
        this.viewMode = mode;
        document.getElementById('world-map-btn').classList.toggle('active', mode === 'world');
        document.getElementById('china-map-btn').classList.toggle('active', mode === 'china');
        if (typeof resetBookPanel === 'function') resetBookPanel();
        this.setMapView();
        this.updateMap();
    }

    setMapView() {
        if (this.viewMode === 'china') {
            this.map.setZoomAndCenter(4, [104.1954, 35.8617]);
        } else {
            this.map.setZoomAndCenter(2, [20, 0]);
        }
    }

    render() { this.updateMap(); }

    updateMap() {
        this.clearAll();
        this.markers = [];
        this.infoWindows = [];
        this.polygons = [];
        this.geoPolygons = [];
        this.geoTexts = [];

        if (typeof refreshBookDataReads === 'function') {
            refreshBookDataReads(this.dataStore);
        }

        if (this.viewMode === 'world') {
            this.renderWorldPolygons();
        } else {
            this.renderChinaPolygons();
        }
    }

    // ================================================================
    //  世界地图 — GeoJSON 多边形 + 国家标签
    // ================================================================

    renderWorldPolygons() {
        if (!this.geojsonData || !this.geojsonData.features) return;

        const readIds = this.getReadLocationIds();
        const locations = this.dataStore.getCountries();

        this.geojsonData.features.forEach(feature => {
            const props = feature.properties;
            const countryNameZh = props.NAME_ZH || props.NAME;
            const countryNameEn = props.NAME || '';

            const location = this.matchCountryToLocation(countryNameZh, countryNameEn, locations);
            const isRead = location ? readIds.has(location.id) : false;
            const hasBooks = location
                ? this.dataStore.getRecommendedBooksByLocation(location.id).length > 0
                : false;

            const polys = this.createPolygonsForFeature(feature, location, isRead, hasBooks);
            polys.forEach(poly => {
                this.map.add(poly);
                this.geoPolygons.push(poly);
            });

            if (hasBooks && location && props.LABEL_X != null && props.LABEL_Y != null) {
                const transformed = WGS84_TO_GCJ02(props.LABEL_X, props.LABEL_Y);
                const text = new AMap.Text({
                    text: location.name,
                    position: transformed,
                    style: {
                        'background-color': 'rgba(0,0,0,0.5)',
                        'color': '#fff',
                        'font-size': '11px',
                        'padding': '2px 5px',
                        'border-radius': '3px',
                        'white-space': 'nowrap',
                        'pointer-events': 'none'
                    },
                    zIndex: 70
                });
                this.map.add(text);
                this.geoTexts.push(text);
            }
        });
    }

    matchCountryToLocation(nameZh, nameEn, locations) {
        let match = locations.find(l => l.name === nameZh);
        if (match) return match;

        const nameVariants = [nameZh, nameZh.replace(/ /g, ''), nameEn];
        if (nameZh === '大韩民国') nameVariants.push('韩国');
        if (nameZh === '朝鲜民主主义人民共和国') nameVariants.push('朝鲜');
        if (nameEn === 'United States of America') nameVariants.push('美国');
        if (nameEn === 'United Kingdom') nameVariants.push('英国');
        if (nameEn === 'Russia') nameVariants.push('俄罗斯');
        if (nameEn === 'Vietnam') nameVariants.push('越南');
        if (nameEn === 'Turkey') nameVariants.push('土耳其');
        if (nameEn === 'South Korea') nameVariants.push('韩国');
        if (nameEn === 'North Korea') nameVariants.push('朝鲜');
        if (nameEn === 'Czechia' || nameEn === 'Czech Republic') nameVariants.push('捷克');

        for (const variant of nameVariants) {
            match = locations.find(l => l.name === variant);
            if (match) return match;
        }
        return null;
    }

    // ================================================================
    //  多边形创建（世界 & 中国共用）—— mouseover / mouseout + 共享 hover 引用
    // ================================================================

    createPolygonsForFeature(feature, location, isRead, hasBooks) {
        const defaultFill = hasBooks ? '#5b8c9e' : '#7f8c8d';
        const defaultOpacity = isRead ? 0.50 : (hasBooks ? 0.22 : 0.10);
        const readFill = '#2ecc71';
        const readOpacity = 0.50;
        const defaultStrokeColor = isRead ? '#27ae60' : (hasBooks ? '#3d6b7a' : '#bdc3c7');
        const defaultStrokeWeight = isRead ? 2 : 0.8;

        const countryKey = location ? location.id : ('_feat_' + Math.random());
        let sharedRef = this._countryHoverRefs.get(countryKey);
        if (!sharedRef) {
            sharedRef = { active: false, resetTimer: null };
            this._countryHoverRefs.set(countryKey, sharedRef);
        }

        const polys = [];
        const geometries = this.extractGeometries(feature.geometry);

        geometries.forEach(coords => {
            const path = coords[0].map(p => [p[0], p[1]]);
            if (path.length < 3) return;

            const fillColor = isRead ? readFill : defaultFill;
            const fillOpacity = isRead ? readOpacity : defaultOpacity;

            const polygon = new AMap.Polygon({
                path: path,
                fillColor: fillColor,
                fillOpacity: fillOpacity,
                strokeColor: defaultStrokeColor,
                strokeWeight: defaultStrokeWeight,
                strokeOpacity: 0.5,
                strokeStyle: 'solid',
                zIndex: isRead ? 60 : 40
            });

            polygon._countryLocation = location;
            polygon._isRead = isRead;
            polygon._hasBooks = hasBooks;
            polygon._defaultFill = fillColor;
            polygon._defaultOpacity = fillOpacity;
            polygon._defaultStrokeColor = defaultStrokeColor;
            polygon._defaultStrokeWeight = defaultStrokeWeight;
            polygon._highlighted = false;
            polygon._countryHoverRef = sharedRef;

            polygon.on('mouseover', () => { this.onPolygonHover(polygon); });
            polygon.on('mouseout', () => { this.onPolygonOut(polygon); });
            polygon.on('click', () => { this.onPolygonClick(polygon); });

            polys.push(polygon);
        });

        return polys;
    }

    extractGeometries(geometry) {
        if (geometry.type === 'Polygon') return [geometry.coordinates];
        if (geometry.type === 'MultiPolygon') return geometry.coordinates;
        return [];
    }

    // ================================================================
    //  hover 事件（共享引用防闪烁）
    // ================================================================

    onPolygonHover(polygon) {
        if (polygon._highlighted || polygon._selected) return;
        polygon._highlighted = true;

        const ref = polygon._countryHoverRef;
        if (ref) {
            ref.active = true;
            if (ref.resetTimer) {
                clearTimeout(ref.resetTimer);
                ref.resetTimer = null;
            }
        }

        polygon.setOptions({
            fillColor: '#e74c3c',
            fillOpacity: 0.45,
            strokeColor: '#c0392b',
            strokeWeight: 2,
            strokeOpacity: 0.9,
            zIndex: 80
        });

        const location = polygon._countryLocation;
        if (location && typeof updateBookPanel === 'function') {
            updateBookPanel(location.name);
        }
    }

    onPolygonOut(polygon) {
        if (!polygon._highlighted || polygon._selected) return;
        polygon._highlighted = false;

        polygon.setOptions({
            fillColor: polygon._defaultFill,
            fillOpacity: polygon._defaultOpacity,
            strokeColor: polygon._defaultStrokeColor,
            strokeWeight: polygon._defaultStrokeWeight,
            strokeOpacity: 0.5,
            zIndex: polygon._isRead ? 60 : 40
        });

        const ref = polygon._countryHoverRef;
        if (ref) {
            ref.active = false;
            if (ref.resetTimer) clearTimeout(ref.resetTimer);
            ref.resetTimer = setTimeout(() => {
                if (!ref.active) {
                    if (this._selectedLocation) {
                        if (typeof updateBookPanel === 'function') updateBookPanel(this._selectedLocation.name);
                    } else {
                        if (typeof resetBookPanel === 'function') resetBookPanel();
                    }
                }
                ref.resetTimer = null;
            }, 80);
        } else {
            if (this._selectedLocation) {
                if (typeof updateBookPanel === 'function') updateBookPanel(this._selectedLocation.name);
            } else {
                if (typeof resetBookPanel === 'function') resetBookPanel();
            }
        }
    }

    onPolygonClick(polygon) {
        const location = polygon._countryLocation;
        if (!location) return;

        this._polygonClickFlag = true;
        setTimeout(() => { this._polygonClickFlag = false; }, 100);

        if (this._selectedLocation && this._selectedLocation.id === location.id) {
            this._deselectAll();
            return;
        }

        this._deselectAll();
        this._selectedLocation = location;

        const ref = polygon._countryHoverRef;
        if (ref) ref.selected = true;

        const allPolys = [...this.geoPolygons, ...this._chinaPolygons, ...this.polygons];
        allPolys.forEach(p => {
            if (p._countryLocation && p._countryLocation.id === location.id) {
                p._selected = true;
                p._highlighted = false;
                p.setOptions({
                    fillColor: '#c0392b',
                    fillOpacity: 0.55,
                    strokeColor: '#a93226',
                    strokeWeight: 2.5,
                    strokeOpacity: 0.9,
                    zIndex: 85
                });
                this._selectedPolygons.push(p);
            }
        });

        if (typeof updateBookPanel === 'function') updateBookPanel(location.name);
    }

    _deselectAll() {
        this._selectedLocation = null;
        this._selectedPolygons.forEach(p => {
            p._selected = false;
            p.setOptions({
                fillColor: p._defaultFill,
                fillOpacity: p._defaultOpacity,
                strokeColor: p._defaultStrokeColor,
                strokeWeight: p._defaultStrokeWeight,
                strokeOpacity: 0.5,
                zIndex: p._isRead ? 60 : 40
            });
        });
        this._selectedPolygons = [];
        this._countryHoverRefs.forEach(ref => { ref.selected = false; });
        if (typeof resetBookPanel === 'function') resetBookPanel();
    }

    // ================================================================
    //  地图搜索
    // ================================================================

    initSearch() {
        const input = document.getElementById('map-search-input');
        const results = document.getElementById('map-search-results');
        if (!input || !results) return;

        let debounceTimer;
        input.addEventListener('input', () => {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => {
                const query = input.value.trim();
                if (query.length < 1) {
                    results.classList.add('hidden');
                    return;
                }
                const matches = this.searchLocations(query);
                this.renderSearchResults(matches, results);
            }, 200);
        });

        input.addEventListener('focus', () => {
            const query = input.value.trim();
            if (query.length >= 1) {
                const matches = this.searchLocations(query);
                this.renderSearchResults(matches, results);
            }
        });

        document.addEventListener('click', (e) => {
            if (!e.target.closest('.map-search')) {
                results.classList.add('hidden');
            }
        });
    }

    searchLocations(query) {
        const q = query.toLowerCase();
        const matches = [];

        this.dataStore.getCountries().forEach(loc => {
            const enName = this._nameMap ? this._nameMap.get(loc.name) || '' : '';
            if (loc.name.includes(query) || (enName && enName.toLowerCase().includes(q))) {
                matches.push({ ...loc, _viewMode: 'world', _typeLabel: '国家' });
            }
        });

        this.dataStore.getChinaRegions().forEach(loc => {
            const shortName = loc.name.replace(/省|市|自治区|维吾尔|回族|壮族|特别行政区/g, '');
            if (loc.name.includes(query) || shortName.includes(query)) {
                matches.push({ ...loc, _viewMode: 'china', _typeLabel: '省份' });
            }
        });

        return matches.slice(0, 12);
    }

    renderSearchResults(matches, container) {
        if (matches.length === 0) {
            container.innerHTML = '<div class="map-search-no-results">未找到匹配地点</div>';
            container.classList.remove('hidden');
            return;
        }
        container.innerHTML = matches.map(m => `
            <div class="map-search-result-item" data-id="${m.id}" data-view="${m._viewMode}">
                <span class="map-search-result-name">${m.name}</span>
                <span class="map-search-result-type">${m._typeLabel}</span>
            </div>
        `).join('');
        container.classList.remove('hidden');

        container.querySelectorAll('.map-search-result-item').forEach(item => {
            item.addEventListener('click', () => {
                const id = item.dataset.id;
                const viewMode = item.dataset.view;
                container.classList.add('hidden');
                document.getElementById('map-search-input').value = '';
                this.flyToLocation(id, viewMode);
            });
        });
    }

    flyToLocation(locationId, viewMode) {
        if (this.viewMode !== viewMode) {
            this.setViewMode(viewMode);
        }

        let location;
        if (viewMode === 'world') {
            location = this.dataStore.getCountries().find(l => l.id === locationId);
        } else {
            location = this.dataStore.getChinaRegions().find(l => l.id === locationId);
        }
        if (!location) return;

        const zoom = viewMode === 'world' ? 5 : 7;
        this.map.setZoomAndCenter(zoom, [location.lng, location.lat]);

        const trySelect = (attempts) => {
            if (attempts <= 0) return;
            const allPolys = [...this.geoPolygons, ...this._chinaPolygons, ...this.polygons];
            const target = allPolys.find(p => p._countryLocation && p._countryLocation.id === locationId);
            if (target) {
                this.onPolygonClick(target);
            } else {
                setTimeout(() => trySelect(attempts - 1), 300);
            }
        };
        setTimeout(() => trySelect(5), 400);
    }

    _selectLocationById(locationId) {
        const allPolys = [...this.geoPolygons, ...this._chinaPolygons, ...this.polygons];
        const target = allPolys.find(p => p._countryLocation && p._countryLocation.id === locationId);
        if (target) {
            this.onPolygonClick(target);
        }
    }

    // ================================================================
    //  中国地图 — 省份多边形（DistrictSearch 获取边界）
    // ================================================================

    renderChinaPolygons() {
        const locations = this.getMarkerLocations();
        const readIds = this.getReadLocationIds();

        if (this._chinaCache) {
            this._renderCachedChinaPolygons(locations, readIds);
            return;
        }

        const ds = new AMap.DistrictSearch({
            level: 'country',
            extensions: 'all',
            subdistrict: 1
        });

        ds.search('中国', (status, result) => {
            if (status !== 'complete' || !result.districtList || !result.districtList.length) {
                console.warn('DistrictSearch 失败，使用标记点回退');
                this._renderChinaMarkersFallback(locations, readIds);
                return;
            }

            const districtList = result.districtList[0].districtList || [];
            if (!districtList.length) {
                console.warn('未获取到省份列表');
                this._renderChinaMarkersFallback(locations, readIds);
                return;
            }

            const cache = [];

            districtList.forEach(district => {
                const name = district.name;
                if (!name) return;

                const location = this.matchChinaProvince(name, locations);
                const boundaries = district.boundaries;
                if (!boundaries || !boundaries.length) return;

                cache.push({ name: name, location: location, boundaries: boundaries });
            });

            if (cache.length === 0) {
                console.warn('未匹配到任何省份边界');
                this._renderChinaMarkersFallback(locations, readIds);
                return;
            }

            this._chinaCache = cache;
            this._renderCachedChinaPolygons(locations, readIds);
        });
    }

    matchChinaProvince(districtName, locations) {
        let match = locations.find(l => l.name === districtName);
        if (match) return match;

        const shortMap = {
            '北京': '北京市', '天津': '天津市', '上海': '上海市', '重庆': '重庆市',
            '河北': '河北省', '山西': '山西省', '辽宁': '辽宁省', '吉林': '吉林省',
            '黑龙江': '黑龙江省', '江苏': '江苏省', '浙江': '浙江省', '安徽': '安徽省',
            '福建': '福建省', '江西': '江西省', '山东': '山东省', '河南': '河南省',
            '湖北': '湖北省', '湖南': '湖南省', '广东': '广东省',
            '海南': '海南省', '四川': '四川省', '贵州': '贵州省', '云南': '云南省',
            '陕西': '陕西省', '甘肃': '甘肃省', '青海': '青海省',
            '台湾': '台湾省', '广西': '广西壮族自治区', '内蒙古': '内蒙古自治区',
            '西藏': '西藏自治区', '宁夏': '宁夏回族自治区', '新疆': '新疆维吾尔自治区',
            '香港': '香港特别行政区', '澳门': '澳门特别行政区',
        };

        const mapped = shortMap[districtName];
        if (mapped) {
            match = locations.find(l => l.name === mapped);
            if (match) return match;
        }

        const stripped = districtName.replace(/省|市|自治区|维吾尔|回族|壮族|特别行政区/g, '');
        match = locations.find(l =>
            l.name.includes(stripped) || stripped.includes(l.name.replace(/省|市|自治区|维吾尔|回族|壮族|特别行政区/g, ''))
        );
        if (match) return match;

        for (const [short, full] of Object.entries(shortMap)) {
            if (districtName.includes(short) || short.includes(stripped)) {
                match = locations.find(l => l.name === full);
                if (match) return match;
            }
        }

        return null;
    }

    _renderCachedChinaPolygons(locations, readIds) {
        if (!this._chinaCache) return;

        this._chinaPolygons = [];

        this._chinaCache.forEach(item => {
            const location = item.location;
            const isRead = location ? readIds.has(location.id) : false;
            const hasBooks = location
                ? this.dataStore.getRecommendedBooksByLocation(location.id).length > 0
                : false;

            const countryKey = location ? location.id : ('_china_' + item.name);
            let sharedRef = this._countryHoverRefs.get(countryKey);
            if (!sharedRef) {
                sharedRef = { active: false, resetTimer: null };
                this._countryHoverRefs.set(countryKey, sharedRef);
            }

            item.boundaries.forEach(boundary => {
                const path = boundary.split(';').map(p => {
                    const [lng, lat] = p.split(',').map(Number);
                    return [lng, lat];
                }).filter(p => !isNaN(p[0]) && !isNaN(p[1]));

                if (path.length < 3) return;

                const defaultFill = hasBooks ? '#5b8c9e' : '#7f8c8d';
                const defaultOpacity = isRead ? 0.50 : (hasBooks ? 0.22 : 0.10);
                const fillColor = isRead ? '#2ecc71' : defaultFill;
                const fillOpacity = isRead ? 0.50 : defaultOpacity;
                const defaultStrokeColor = isRead ? '#27ae60' : (hasBooks ? '#3d6b7a' : '#bdc3c7');
                const defaultStrokeWeight = isRead ? 2 : 0.6;

                const polygon = new AMap.Polygon({
                    path: path,
                    fillColor: fillColor,
                    fillOpacity: fillOpacity,
                    strokeColor: defaultStrokeColor,
                    strokeWeight: defaultStrokeWeight,
                    strokeOpacity: 0.5,
                    strokeStyle: 'solid',
                    zIndex: isRead ? 55 : 35
                });

                polygon._countryLocation = location;
                polygon._isRead = isRead;
                polygon._hasBooks = hasBooks;
                polygon._defaultFill = fillColor;
                polygon._defaultOpacity = fillOpacity;
                polygon._defaultStrokeColor = defaultStrokeColor;
                polygon._defaultStrokeWeight = defaultStrokeWeight;
                polygon._highlighted = false;
                polygon._countryHoverRef = sharedRef;

                polygon.on('mouseover', () => { this.onPolygonHover(polygon); });
                polygon.on('mouseout', () => { this.onPolygonOut(polygon); });
                polygon.on('click', () => { this.onPolygonClick(polygon); });

                this.map.add(polygon);
                this._chinaPolygons.push(polygon);
                this.polygons.push(polygon);
            });
        });

        // 省份名称标签 — 所有省级行政区（省、自治区、直辖市、特别行政区）
        const labeledIds = new Set();

        this._chinaCache.forEach(item => {
            const location = item.location;
            const locId = location ? location.id : item.name;
            if (labeledIds.has(locId)) return;

            const displayName = location
                ? location.name.replace(/省|市|自治区|维吾尔|回族|壮族|特别行政区/g, '')
                : item.name.replace(/省|市|自治区|维吾尔|回族|壮族|特别行政区/g, '');

            let cx, cy;

            // 优先使用预定义视觉中心坐标
            const fullName = location ? location.name : item.name;
            const center = this._getChinaCenter(fullName);
            if (center) {
                cx = center[0];
                cy = center[1];
            }

            if (cx == null && location) {
                cx = location.lng;
                cy = location.lat;
            }
            if (cx == null) return;

            labeledIds.add(locId);

            const text = new AMap.Text({
                text: displayName,
                position: [cx, cy],
                style: {
                    'color': '#fff',
                    'font-size': '14px',
                    'font-weight': 'bold',
                    'text-shadow': '0 0 4px #000, 0 0 8px #000, 0 1px 3px #000',
                    'white-space': 'nowrap',
                    'pointer-events': 'none'
                },
                zIndex: 65
            });
            this.map.add(text);
            this.geoTexts.push(text);
        });

        // 为没有边界的省份（香港、澳门等）补充标签
        this.dataStore.getChinaRegions().forEach(loc => {
            if (labeledIds.has(loc.id)) return;
            const displayName = loc.name.replace(/省|市|自治区|维吾尔|回族|壮族|特别行政区/g, '');

            const center = this._getChinaCenter(loc.name);
            const pos = center || [loc.lng, loc.lat];

            const text = new AMap.Text({
                text: displayName,
                position: pos,
                style: {
                    'color': '#fff',
                    'font-size': '14px',
                    'font-weight': 'bold',
                    'text-shadow': '0 0 4px #000, 0 0 8px #000, 0 1px 3px #000',
                    'white-space': 'nowrap',
                    'pointer-events': 'none'
                },
                zIndex: 65
            });
            this.map.add(text);
            this.geoTexts.push(text);
        });
    }

    _renderChinaMarkersFallback(locations, readIds) {
        locations.forEach(location => {
            const isRead = readIds.has(location.id);
            const fillColor = isRead ? '#27ae60' : '#5b8c9e';
            const radius = isRead ? 12 : 8;

            const markerContent = document.createElement('div');
            markerContent.className = 'amap-custom-marker';
            markerContent.innerHTML = `<div class="amap-marker-circle" style="
                width:${radius * 2}px;height:${radius * 2}px;
                background:${fillColor};border:2px solid #fff;
                border-radius:50%;box-shadow:0 2px 6px rgba(0,0,0,0.3);
                cursor:pointer;
            "></div>`;

            const marker = new AMap.Marker({
                position: [location.lng, location.lat],
                content: markerContent,
                offset: new AMap.Pixel(-radius, -radius),
                zIndex: isRead ? 120 : 100
            });

            marker._hoverLocation = location;
            marker.on('mouseover', () => {
                if (typeof updateBookPanel === 'function') updateBookPanel(location.name);
            });
            marker.on('mouseout', () => {
                setTimeout(() => {
                    if (typeof resetBookPanel === 'function') resetBookPanel();
                }, 80);
            });

            this.map.add(marker);
            this.markers.push(marker);
        });

        const readLocations = locations.filter(loc => readIds.has(loc.id));
        this.fetchReadPolygons(readLocations);
    }

    fetchReadPolygons(readLocations) {
        readLocations.forEach(location => {
            const level = this.getDistrictLevel(location.type);
            const ds = new AMap.DistrictSearch({
                level: level,
                extensions: 'all',
                subdistrict: 0
            });
            ds.search(location.name, (status, result) => {
                if (status === 'complete' && result.districtList.length > 0) {
                    const boundaries = result.districtList[0].boundaries;
                    if (boundaries && boundaries.length > 0) {
                        boundaries.forEach(boundary => {
                            const path = boundary.split(';').map(p => {
                                const [lng, lat] = p.split(',').map(Number);
                                return [lng, lat];
                            }).filter(p => !isNaN(p[0]) && !isNaN(p[1]));

                            if (path.length < 3) return;

                            const polygon = new AMap.Polygon({
                                path: path,
                                fillColor: '#27ae60',
                                fillOpacity: 0.12,
                                strokeColor: '#27ae60',
                                strokeWeight: 1.5,
                                strokeOpacity: 0.4,
                                strokeStyle: 'solid',
                                zIndex: 50
                            });
                            this.map.add(polygon);
                            this.polygons.push(polygon);
                        });
                    }
                }
            });
        });
    }

    getDistrictLevel(type) {
        if (type === 'country') return 'country';
        if (type === 'province' || type === 'municipality' || type === 'sar') return 'province';
        if (type === 'city') return 'city';
        return 'district';
    }

    // ================================================================
    //  清理
    // ================================================================

    clearAll() {
        this._selectedLocation = null;
        this._selectedPolygons = [];
        if (this.markers.length > 0) this.map.remove(this.markers);
        if (this.polygons.length > 0) this.map.remove(this.polygons);
        if (this.geoPolygons.length > 0) this.map.remove(this.geoPolygons);
        if (this.geoTexts.length > 0) this.map.remove(this.geoTexts);
        if (this._chinaPolygons.length > 0) this.map.remove(this._chinaPolygons);
        this.markers = [];
        this.polygons = [];
        this.geoPolygons = [];
        this.geoTexts = [];
        this._chinaPolygons = [];
        this.infoWindows.forEach(iw => iw.close());
        this.infoWindows = [];
    }

    // ================================================================
    //  工具方法
    // ================================================================

    getMarkerLocations() {
        if (this.viewMode === 'china') {
            return this.dataStore.getChinaRegions();
        }
        return this.dataStore.getCountries();
    }

    getReadLocationIds() {
        const readIds = new Set();
        this.dataStore.getUserRecords().forEach(record => {
            const loc = this.dataStore.getLocationById(record.locationId);
            if (!loc) return;

            if (this.viewMode === 'china') {
                if (loc.country === '中国' && ['province', 'municipality', 'sar'].includes(loc.type)) {
                    readIds.add(loc.id);
                } else if (loc.country === '中国') {
                    readIds.add('china');
                }
            } else {
                if (loc.type === 'country') {
                    readIds.add(loc.id);
                } else if (loc.country === '中国') {
                    readIds.add('china');
                } else if (loc.type === 'city') {
                    const parentCountry = this.dataStore.getCountries().find(c => c.name === loc.country);
                    if (parentCountry) readIds.add(parentCountry.id);
                }
            }
        });
        return readIds;
    }

    refresh() {
        if (this.map) this.map.resize();
        this.updateMap();
    }
}
