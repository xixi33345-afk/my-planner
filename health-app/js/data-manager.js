// 数据管理器 - 统一管理所有localStorage操作
class DataManager {
    constructor() {
        this.saveQueue = {};
        this.saveTimer = null;

        // 运行数据迁移
        this.migrate();

        // 加载所有数据
        this.weight = this.loadData('weight');
        this.diet = this.loadData('diet');
        this.exercise = this.loadData('exercise');
        this.goals = this.loadData('goals');
        this.profile = this.loadData('profile');
    }

    // 数据迁移（从v1.0到v2.0）
    migrate() {
        const meta = this.loadData('meta');

        // 如果是新用户或已迁移，跳过
        if (meta && meta.version === "2.0") {
            return;
        }

        console.log('开始数据迁移...');

        // 迁移旧版体重数据
        const oldWeight = localStorage.getItem('weightRecords');
        const oldTarget = localStorage.getItem('targetWeight');

        if (oldWeight) {
            try {
                const weightData = JSON.parse(oldWeight);
                localStorage.setItem('health_weight', JSON.stringify(weightData));
                console.log('体重数据迁移成功');
            } catch (e) {
                console.error('体重数据迁移失败', e);
            }
        }

        if (oldTarget) {
            const goals = {
                weight: parseFloat(oldTarget),
                dailyCalories: 2000,
                macroRatio: { protein: 30, carbs: 50, fat: 20 }
            };
            localStorage.setItem('health_goals', JSON.stringify(goals));
            console.log('目标数据迁移成功');
        }

        // 标记为v2.0
        localStorage.setItem('health_meta', JSON.stringify({
            version: "2.0",
            migratedAt: Date.now()
        }));

        console.log('数据迁移完成');
    }

    // 加载数据
    loadData(module) {
        try {
            const data = localStorage.getItem(`health_${module}`);
            return data ? JSON.parse(data) : this.getDefaultData(module);
        } catch (e) {
            console.error(`加载${module}数据失败`, e);
            return this.getDefaultData(module);
        }
    }

    // 获取默认数据
    getDefaultData(module) {
        const defaults = {
            weight: [],
            diet: {},
            exercise: {},
            goals: {
                weight: null,
                dailyCalories: 2000,
                dailyWater: 2000,  // ml
                dailyExercise: 30, // 分钟
                macroRatio: { protein: 30, carbs: 50, fat: 20 }
            },
            profile: {
                height: null,      // cm
                age: null,
                gender: 'other',
                activityLevel: 'moderate'
            },
            meta: {
                version: "2.0",
                createdAt: Date.now()
            }
        };

        return defaults[module] || null;
    }

    // 保存数据（防抖批量保存）
    saveData(module, data) {
        // 立即更新内存中的数据
        this[module] = data;

        // 加入保存队列
        this.saveQueue[module] = data;

        // 防抖：300ms内批量保存
        clearTimeout(this.saveTimer);
        this.saveTimer = setTimeout(() => {
            this.flushSaveQueue();
        }, 300);
    }

    // 批量写入localStorage
    flushSaveQueue() {
        Object.entries(this.saveQueue).forEach(([module, data]) => {
            try {
                localStorage.setItem(`health_${module}`, JSON.stringify(data));
            } catch (e) {
                console.error(`保存${module}数据失败`, e);
                // localStorage可能已满，尝试清理
                if (e.name === 'QuotaExceededError') {
                    this.cleanOldData();
                }
            }
        });

        this.saveQueue = {};
    }

    // 清理90天前的数据
    cleanOldData() {
        const cutoffDate = Date.now() - 90 * 24 * 60 * 60 * 1000;

        // 清理旧饮食数据
        const cleanedDiet = {};
        Object.entries(this.diet).forEach(([date, data]) => {
            if (data.timestamp > cutoffDate) {
                cleanedDiet[date] = data;
            }
        });

        // 清理旧运动数据
        const cleanedExercise = {};
        Object.entries(this.exercise).forEach(([date, data]) => {
            if (data.timestamp > cutoffDate) {
                cleanedExercise[date] = data;
            }
        });

        this.saveData('diet', cleanedDiet);
        this.saveData('exercise', cleanedExercise);

        // 立即写入
        this.flushSaveQueue();

        console.log('已清理90天前的数据');
    }

    // 获取今日数据
    getTodayData(module) {
        const today = new Date().toLocaleDateString('zh-CN');

        if (module === 'weight') {
            return this.weight.find(r => r.date === today);
        } else if (module === 'diet' || module === 'exercise') {
            return this[module][today] || null;
        }

        return null;
    }

    // 获取最新体重
    getLatestWeight() {
        if (this.weight.length === 0) return null;
        return this.weight[0];
    }

    // 数据导出
    exportData() {
        const allData = {
            version: "2.0",
            exportedAt: new Date().toISOString(),
            weight: this.weight,
            diet: this.diet,
            exercise: this.exercise,
            goals: this.goals,
            profile: this.profile
        };

        const blob = new Blob([JSON.stringify(allData, null, 2)], {
            type: 'application/json'
        });

        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `health_data_${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
    }

    // 数据导入
    importData(jsonString) {
        try {
            const data = JSON.parse(jsonString);

            if (data.version !== "2.0") {
                throw new Error('不支持的数据版本');
            }

            // 导入所有数据
            if (data.weight) this.saveData('weight', data.weight);
            if (data.diet) this.saveData('diet', data.diet);
            if (data.exercise) this.saveData('exercise', data.exercise);
            if (data.goals) this.saveData('goals', data.goals);
            if (data.profile) this.saveData('profile', data.profile);

            this.flushSaveQueue();

            return true;
        } catch (e) {
            console.error('数据导入失败', e);
            return false;
        }
    }

    // 清空所有数据
    clearAllData() {
        if (confirm('确定要清空所有数据吗？此操作不可恢复！')) {
            ['weight', 'diet', 'exercise', 'goals', 'profile', 'meta'].forEach(module => {
                localStorage.removeItem(`health_${module}`);
            });

            // 重新加载
            location.reload();
        }
    }
}
