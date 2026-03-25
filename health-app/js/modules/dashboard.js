// 仪表盘模块 - 今日数据总览
class DashboardModule extends BaseModule {
    render() {
        const today = this.getToday();
        const latestWeight = this.dataManager.getLatestWeight();
        const todayDiet = this.dataManager.getTodayData('diet');
        const todayExercise = this.dataManager.getTodayData('exercise');
        const goals = this.dataManager.goals;

        // 计算今日数据
        const dietCal = todayDiet ? todayDiet.totalCalories : 0;
        const exerciseDuration = todayExercise ? todayExercise.totalDuration : 0;
        const waterIntake = todayDiet ? todayDiet.waterIntake : 0;

        this.container.innerHTML = `
            <div class="dashboard-module">
                <!-- 日期显示 -->
                <div class="dashboard-date">
                    ${formatDateDisplay(new Date())}
                </div>

                <!-- 当前体重大卡片 -->
                <div class="dashboard-weight-card glass-card">
                    <div class="weight-label">当前体重</div>
                    <div class="weight-value">${latestWeight ? latestWeight.weight.toFixed(1) : '--'}</div>
                    <div class="weight-unit">kg</div>
                    ${latestWeight && this.dataManager.weight.length >= 2 ? this.renderWeightChange() : ''}
                </div>

                <!-- 今日数据网格 -->
                <div class="dashboard-stats">
                    <div class="stat-item">
                        <div class="stat-icon">🍽️</div>
                        <div class="stat-label">卡路里</div>
                        <div class="stat-value">${dietCal} / ${goals.dailyCalories}</div>
                        <div class="stat-bar">
                            <div class="stat-fill" style="width: ${Math.min(dietCal / goals.dailyCalories * 100, 100)}%; background: #f59e0b;"></div>
                        </div>
                    </div>

                    <div class="stat-item">
                        <div class="stat-icon">💪</div>
                        <div class="stat-label">运动</div>
                        <div class="stat-value">${exerciseDuration} / ${goals.dailyExercise} 分钟</div>
                        <div class="stat-bar">
                            <div class="stat-fill" style="width: ${Math.min(exerciseDuration / goals.dailyExercise * 100, 100)}%; background: #10b981;"></div>
                        </div>
                    </div>

                    <div class="stat-item">
                        <div class="stat-icon">💧</div>
                        <div class="stat-label">饮水</div>
                        <div class="stat-value">${waterIntake} / ${goals.dailyWater} ml</div>
                        <div class="stat-bar">
                            <div class="stat-fill" style="width: ${Math.min(waterIntake / goals.dailyWater * 100, 100)}%; background: #3b82f6;"></div>
                        </div>
                    </div>
                </div>

                <!-- 快速操作 -->
                <div class="dashboard-actions">
                    <h3>快速操作</h3>
                    <div class="action-buttons">
                        <button class="action-btn" data-action="weight">
                            <span class="action-icon">⚖️</span>
                            <span class="action-text">记体重</span>
                        </button>
                        <button class="action-btn" data-action="diet">
                            <span class="action-icon">🍴</span>
                            <span class="action-text">记饮食</span>
                        </button>
                        <button class="action-btn" data-action="exercise">
                            <span class="action-icon">🏃</span>
                            <span class="action-text">记运动</span>
                        </button>
                    </div>
                </div>
            </div>
        `;

        this.bindEvents();
        this.isRendered = true;
    }

    renderWeightChange() {
        const latest = this.dataManager.weight[0];
        const previous = this.dataManager.weight[1];
        const change = latest.weight - previous.weight;
        const changeText = change > 0 ? '+' + change.toFixed(1) : change.toFixed(1);
        const changeClass = change < 0 ? 'weight-change-down' : 'weight-change-up';

        return `
            <div class="weight-change ${changeClass}">
                昨日 ${changeText} kg ${change < 0 ? '↓' : '↑'}
            </div>
        `;
    }

    bindEvents() {
        this.container.querySelectorAll('.action-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const action = btn.dataset.action;
                if (window.app) {
                    window.app.navigateTo(action);
                }
            });
        });
    }
}
