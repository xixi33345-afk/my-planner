// 我的模块 - 目标管理和设置
class ProfileModule extends BaseModule {
    render() {
        const profile = this.dataManager.profile;
        const goals = this.dataManager.goals;
        const weight = this.dataManager.getLatestWeight();

        this.container.innerHTML = `
            <div class="profile-module">
                <!-- 个人信息 -->
                <div class="profile-card">
                    <h3>个人信息</h3>
                    <div class="profile-info">
                        <div class="info-item">
                            <span>身高:</span>
                            <span>${profile.height || '未设置'} cm</span>
                        </div>
                        <div class="info-item">
                            <span>年龄:</span>
                            <span>${profile.age || '未设置'} 岁</span>
                        </div>
                        ${weight ? `<div class="info-item"><span>BMI:</span><span>${this.calculateBMI(weight.weight, profile.height)}</span></div>` : ''}
                    </div>
                    <button class="btn-edit" id="editProfileBtn">编辑信息</button>
                </div>

                <!-- 目标设置 -->
                <div class="goals-card">
                    <h3>我的目标</h3>
                    <div class="goal-item">
                        <label>目标体重 (kg)</label>
                        <input type="number" id="goalWeight" value="${goals.weight || ''}" step="0.1">
                    </div>
                    <div class="goal-item">
                        <label>每日卡路里 (kcal)</label>
                        <input type="number" id="goalCalories" value="${goals.dailyCalories}">
                    </div>
                    <div class="goal-item">
                        <label>每日饮水 (ml)</label>
                        <input type="number" id="goalWater" value="${goals.dailyWater}">
                    </div>
                    <div class="goal-item">
                        <label>每日运动 (分钟)</label>
                        <input type="number" id="goalExercise" value="${goals.dailyExercise}">
                    </div>
                    <button class="btn-primary" id="saveGoalsBtn">保存目标</button>
                </div>

                <!-- 数据管理 -->
                <div class="data-card">
                    <h3>数据管理</h3>
                    <div class="data-actions">
                        <button class="btn-secondary" id="exportDataBtn">导出数据</button>
                        <button class="btn-secondary" id="clearDataBtn">清空数据</button>
                    </div>
                </div>
            </div>
        `;

        this.bindEvents();
        this.isRendered = true;
    }

    calculateBMI(weight, height) {
        if (!height || height === 0) return '--';
        const bmi = calculateBMI(weight, height);
        const status = getBMIStatus(bmi);
        return `${bmi} (${status})`;
    }

    bindEvents() {
        // 保存目标
        this.container.querySelector('#saveGoalsBtn').addEventListener('click', () => {
            this.saveGoals();
        });

        // 编辑个人信息
        this.container.querySelector('#editProfileBtn').addEventListener('click', () => {
            this.editProfile();
        });

        // 导出数据
        this.container.querySelector('#exportDataBtn').addEventListener('click', () => {
            this.dataManager.exportData();
            this.showToast('数据导出成功');
        });

        // 清空数据
        this.container.querySelector('#clearDataBtn').addEventListener('click', () => {
            this.dataManager.clearAllData();
        });
    }

    saveGoals() {
        const goals = {
            weight: parseFloat(this.container.querySelector('#goalWeight').value) || null,
            dailyCalories: parseInt(this.container.querySelector('#goalCalories').value) || 2000,
            dailyWater: parseInt(this.container.querySelector('#goalWater').value) || 2000,
            dailyExercise: parseInt(this.container.querySelector('#goalExercise').value) || 30,
            macroRatio: this.dataManager.goals.macroRatio
        };

        this.dataManager.saveData('goals', goals);
        this.showToast('目标保存成功');
    }

    editProfile() {
        const profile = this.dataManager.profile;

        const height = prompt('请输入身高（cm）:', profile.height || '');
        const age = prompt('请输入年龄（岁）:', profile.age || '');

        if (height) profile.height = parseInt(height);
        if (age) profile.age = parseInt(age);

        this.dataManager.saveData('profile', profile);
        this.showToast('信息更新成功');
        this.render();
    }
}
