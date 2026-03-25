// 运动模块
class ExerciseModule extends BaseModule {
    render() {
        const today = this.getToday();
        const todayData = this.dataManager.getTodayData('exercise') || this.getDefaultTodayData();
        const goals = this.dataManager.goals;

        this.container.innerHTML = `
            <div class="exercise-module">
                <!-- 今日运动总览 -->
                <div class="exercise-summary">
                    <div class="summary-label">今日运动</div>
                    <div class="summary-value">${todayData.totalDuration} / ${goals.dailyExercise} 分钟</div>
                    <div class="summary-calories">消耗 ${todayData.totalCalories} kcal</div>
                </div>

                <!-- 快速添加运动类型 -->
                <div class="exercise-types">
                    <h3>快速记录</h3>
                    <div class="type-grid">
                        <button class="type-btn" data-type="跑步">🏃 跑步</button>
                        <button class="type-btn" data-type="瑜伽">🧘 瑜伽</button>
                        <button class="type-btn" data-type="健身">💪 健身</button>
                        <button class="type-btn" data-type="骑行">🚴 骑行</button>
                        <button class="type-btn" data-type="游泳">🏊 游泳</button>
                        <button class="type-btn" data-type="跳绳">🎽 跳绳</button>
                    </div>
                </div>

                <!-- 今日记录列表 -->
                <div class="exercise-list">
                    <h3>今日记录</h3>
                    ${todayData.exercises.length > 0 ? this.renderExerciseList(todayData.exercises) : this.getEmptyStateHTML('📊', '还没有运动记录')}
                </div>
            </div>
        `;

        this.bindEvents();
        this.isRendered = true;
    }

    renderExerciseList(exercises) {
        return exercises.map((ex, index) => `
            <div class="exercise-item">
                <div class="exercise-info">
                    <div class="exercise-type">${ex.type}</div>
                    <div class="exercise-details">${ex.duration}分钟 · ${ex.calories} kcal · ${ex.time}</div>
                </div>
                <button class="btn-delete" data-index="${index}">×</button>
            </div>
        `).join('');
    }

    bindEvents() {
        this.container.querySelectorAll('.type-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const type = btn.dataset.type;
                this.showAddExerciseDialog(type);
            });
        });

        this.container.querySelectorAll('.btn-delete').forEach(btn => {
            btn.addEventListener('click', () => {
                const index = parseInt(btn.dataset.index);
                this.deleteExercise(index);
            });
        });
    }

    showAddExerciseDialog(type) {
        const duration = prompt(`请输入${type}的时长（分钟）：`);
        if (!duration || isNaN(duration) || duration <= 0) return;

        this.addExercise(type, parseInt(duration));
    }

    addExercise(type, duration) {
        const profile = this.dataManager.profile;
        const weight = this.dataManager.getLatestWeight()?.weight || 65;
        const calories = calculateExerciseCalories(type, duration, weight);

        const today = this.getToday();
        let todayData = this.dataManager.getTodayData('exercise');

        if (!todayData) {
            todayData = this.getDefaultTodayData();
        }

        todayData.exercises.push({
            id: this.generateId('ex'),
            type: type,
            duration: duration,
            calories: calories,
            time: this.formatTime(Date.now())
        });

        todayData.totalDuration = todayData.exercises.reduce((sum, ex) => sum + ex.duration, 0);
        todayData.totalCalories = todayData.exercises.reduce((sum, ex) => sum + ex.calories, 0);

        const exerciseData = { ...this.dataManager.exercise };
        exerciseData[today] = todayData;
        this.dataManager.saveData('exercise', exerciseData);

        this.showToast('添加成功');
        this.render();
    }

    deleteExercise(index) {
        if (!this.confirm('确定要删除这条记录吗？')) return;

        const today = this.getToday();
        const todayData = this.dataManager.getTodayData('exercise');

        todayData.exercises.splice(index, 1);
        todayData.totalDuration = todayData.exercises.reduce((sum, ex) => sum + ex.duration, 0);
        todayData.totalCalories = todayData.exercises.reduce((sum, ex) => sum + ex.calories, 0);

        const exerciseData = { ...this.dataManager.exercise };
        exerciseData[today] = todayData;
        this.dataManager.saveData('exercise', exerciseData);

        this.showToast('删除成功');
        this.render();
    }

    getDefaultTodayData() {
        return {
            date: this.getToday(),
            exercises: [],
            totalDuration: 0,
            totalCalories: 0,
            timestamp: Date.now()
        };
    }
}
