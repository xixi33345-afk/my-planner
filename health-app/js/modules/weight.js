// 体重模块 - 简化版体重记录和趋势
class WeightModule extends BaseModule {
    constructor(dataManager, container) {
        super(dataManager, container);
        this.chart = null;
    }

    render() {
        const latestWeight = this.dataManager.getLatestWeight();

        this.container.innerHTML = `
            <div class="weight-module">
                <!-- 当前体重卡片 -->
                <div class="current-weight-card glass-card">
                    <div class="stat-label">当前体重</div>
                    <div class="stat-value">${latestWeight ? latestWeight.weight.toFixed(1) : '--'}</div>
                    <div class="stat-unit">kg</div>
                </div>

                <!-- 趋势图表 -->
                <div class="chart-card">
                    <h3>体重趋势</h3>
                    <canvas id="weightChart"></canvas>
                </div>

                <!-- 快速打卡 -->
                <div class="quick-checkin">
                    <h3>今日打卡</h3>
                    <form id="weightCheckInForm">
                        <input type="number" id="weightInput" step="0.1" placeholder="输入今日体重 (kg)" required>
                        <button type="submit" class="btn-primary">打卡</button>
                    </form>
                </div>
            </div>
        `;

        this.bindEvents();
        this.initChart();
        this.isRendered = true;
    }

    bindEvents() {
        const form = this.container.querySelector('#weightCheckInForm');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addWeightRecord();
        });
    }

    addWeightRecord() {
        const input = this.container.querySelector('#weightInput');
        const weight = parseFloat(input.value);

        if (!weight || weight <= 0) {
            this.showToast('请输入有效的体重值', 'error');
            return;
        }

        const today = this.getToday();
        let records = [...this.dataManager.weight];

        // 检查今天是否已打卡
        const existingIndex = records.findIndex(r => r.date === today);
        const record = {
            date: today,
            weight: weight,
            timestamp: Date.now()
        };

        if (existingIndex >= 0) {
            records[existingIndex] = record;
        } else {
            records.unshift(record);
        }

        this.dataManager.saveData('weight', records);
        this.showToast('打卡成功！');
        input.value = '';
        this.render();
    }

    initChart() {
        const ctx = this.container.querySelector('#weightChart');
        if (!ctx) return;

        const recentRecords = this.dataManager.weight.slice(0, 30).reverse();
        const labels = recentRecords.map(r => {
            const date = new Date(r.timestamp);
            return (date.getMonth() + 1) + '/' + date.getDate();
        });
        const data = recentRecords.map(r => r.weight);

        this.chart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: '体重 (kg)',
                    data: data,
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    borderWidth: 3,
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: { beginAtZero: false }
                }
            }
        });
    }

    destroy() {
        if (this.chart) {
            this.chart.destroy();
            this.chart = null;
        }
        super.destroy();
    }
}
