class StatsPage {
    constructor(dataStore) {
        this.dataStore = dataStore;
        this.locationChart = null;
        this.timelineChart = null;
        this._scope = 'world';  // 'world' | 'china'
        this.init();
    }

    init() {
        this.initCharts();
        this.initScopeToggle();
        this.render();
    }

    initScopeToggle() {
        document.querySelectorAll('.chart-toggle-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this._scope = btn.dataset.scope;
                document.querySelectorAll('.chart-toggle-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.updateLocationChart();
            });
        });
    }

    initCharts() {
        const locationCtx = document.getElementById('location-chart').getContext('2d');
        const timelineCtx = document.getElementById('timeline-chart').getContext('2d');

        this.locationChart = new Chart(locationCtx, {
            type: 'doughnut',
            data: {
                labels: [],
                datasets: [{
                    data: [],
                    backgroundColor: []
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'right'
                    }
                }
            }
        });

        this.timelineChart = new Chart(timelineCtx, {
            type: 'line',
            data: {
                labels: [],
                datasets: [
                    {
                        label: '本月阅读',
                        data: [],
                        borderColor: '#4a90a4',
                        backgroundColor: 'rgba(74, 144, 164, 0.15)',
                        fill: true,
                        tension: 0.4,
                        pointRadius: 4
                    },
                    {
                        label: '累计阅读',
                        data: [],
                        borderColor: '#e67e22',
                        backgroundColor: 'rgba(230, 126, 34, 0.15)',
                        fill: false,
                        tension: 0.4,
                        borderDash: [6, 3],
                        pointRadius: 4
                    }
                ]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'top'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            stepSize: 1
                        }
                    }
                }
            }
        });
    }

    render() {
        this.updateStats();
        this.renderStreak();
    }

    updateStats() {
        const stats = this.dataStore.getStats();

        document.getElementById('total-books').textContent = stats.totalBooks;
        document.getElementById('total-locations').textContent = stats.totalLocations;
        document.getElementById('this-month').textContent = stats.thisMonth;
        document.getElementById('this-year').textContent = stats.thisYear;

        this.updateLocationChart();

        const timelineMonths = stats.timelineData.map(d => d.month);
        const timelineCounts = stats.timelineData.map(d => d.count);
        const cumulativeCounts = stats.timelineData.map(d => d.cumulative);

        this.timelineChart.data.labels = timelineMonths;
        this.timelineChart.data.datasets[0].data = timelineCounts;
        this.timelineChart.data.datasets[1].data = cumulativeCounts;
        this.timelineChart.update();
    }

    updateLocationChart() {
        const stats = this.dataStore.getStats();
        const rawStats = stats.locationStats;
        const locations = this.dataStore.getLocations();

        let filteredStats = {};

        if (this._scope === 'world') {
            Object.entries(rawStats).forEach(([name, count]) => {
                const loc = locations.find(l => l.name === name);
                if (loc && loc.country === '中国' && loc.type !== 'country') {
                    filteredStats['中国'] = (filteredStats['中国'] || 0) + count;
                } else {
                    filteredStats[name] = (filteredStats[name] || 0) + count;
                }
            });
        } else {
            const chinaNames = new Set(
                locations
                    .filter(l => l.country === '中国' && ['province', 'municipality', 'sar'].includes(l.type))
                    .map(l => l.name)
            );
            Object.entries(rawStats).forEach(([name, count]) => {
                if (chinaNames.has(name)) {
                    filteredStats[name] = count;
                }
            });
        }

        const labels = Object.keys(filteredStats);
        const values = Object.values(filteredStats);
        const colors = labels.map((_, i) => this.getRandomColor(i));

        this.locationChart.data.labels = labels;
        this.locationChart.data.datasets[0].data = values;
        this.locationChart.data.datasets[0].backgroundColor = colors;
        this.locationChart.update();
    }

    getRandomColor(index) {
        const colors = ['#e74c3c', '#3498db', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c', '#e67e22', '#34495e'];
        return colors[index % colors.length];
    }

    refresh() {
        this.updateStats();
        this.renderStreak();
    }

    // ================================================================
    //  Reading Streak — GitHub-style 热力图
    // ================================================================

    _fmtLocal(date) {
        return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    }

    renderStreak() {
        const container = document.getElementById('streak-heatmap');
        const monthsRow = container ? container.nextElementSibling : null;
        if (!container) return;

        const now = new Date();
        const year = now.getFullYear();

        // 构建全年每日阅读计数
        const dailyCounts = {};
        this.dataStore.getUserRecords().forEach(r => {
            const d = r.readDate;
            if (d && d.startsWith(String(year))) {
                dailyCounts[d] = (dailyCounts[d] || 0) + 1;
            }
        });

        // 固定阈值：1本→浅绿，2本→中绿，3本→深绿，4+本→最深绿
        const getLevel = (count) => {
            if (!count) return 0;
            if (count === 1) return 1;
            if (count === 2) return 2;
            if (count === 3) return 3;
            return 4;
        };

        // 从 1月1日开始，找到它所在的周一作为起始
        const start = new Date(year, 0, 1);
        const dayOfWeek = start.getDay();
        const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
        const cursor = new Date(year, 0, 1 + mondayOffset);

        const DAY_MS = 86400000;
        const weeks = [];
        const monthBoundaries = [];
        let lastMonth = -1;

        const end = new Date(year, 11, 31);
        while (cursor <= end) {
            const week = [];
            for (let d = 0; d < 7; d++) {
                const date = new Date(cursor.getTime() + d * DAY_MS);
                const dateStr = this._fmtLocal(date);
                const isCurrentYear = date.getFullYear() === year;
                const count = isCurrentYear ? (dailyCounts[dateStr] || 0) : null;
                const month = date.getMonth();

                week.push({
                    date: dateStr,
                    count: count,
                    level: isCurrentYear ? getLevel(count) : -1,
                    month: month
                });

                if (d === 0 && month !== lastMonth) {
                    lastMonth = month;
                    monthBoundaries.push({ month, weekIdx: weeks.length });
                }
            }
            weeks.push(week);
            cursor.setTime(cursor.getTime() + 7 * DAY_MS);
        }

        // 渲染格子
        container.innerHTML = weeks.map(week => `
            <div class="streak-week">${week.map(day => {
                const cls = day.level < 0 ? 'streak-cell streak-cell-empty' : `streak-cell streak-l${day.level}`;
                const tip = day.level >= 0
                    ? `${day.date} · ${day.count || 0} 本书`
                    : '';
                const label = day.date ? day.date.slice(5) : '';
                return `<span class="${cls}" data-tooltip="${tip}" aria-label="${label}"></span>`;
            }).join('')}</div>
        `).join('');

        // 月份标签
        if (monthsRow) {
            const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                            'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            monthsRow.innerHTML = weeks.map((week, idx) => {
                const boundary = monthBoundaries.find(b => b.weekIdx === idx);
                return `<span class="streak-week" style="width:13px;flex-shrink:0;">
                    <span class="streak-month-label">${boundary ? MONTHS[boundary.month] : ''}</span>
                </span>`;
            }).join('');
        }
    }
}