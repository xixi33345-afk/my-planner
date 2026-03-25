// 主应用控制器 - 管理Tab切换和模块
class HealthApp {
    constructor() {
        this.currentTab = 'dashboard';
        this.modules = {};
        this.dataManager = new DataManager();

        this.init();
    }

    init() {
        // 绑定Tab点击事件
        this.bindTabEvents();

        // 渲染初始Tab（仪表盘）
        this.switchTab('dashboard');
    }

    // 绑定Tab事件
    bindTabEvents() {
        const tabButtons = document.querySelectorAll('.tab-item');

        tabButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const tabName = button.dataset.tab;
                this.switchTab(tabName);
            });
        });
    }

    // 切换Tab
    switchTab(tabName) {
        // 销毁当前模块
        if (this.modules[this.currentTab]) {
            this.modules[this.currentTab].destroy();
        }

        // 更新Tab样式
        this.updateTabStyles(tabName);

        // 懒加载并渲染新模块
        const module = this.getModule(tabName);
        module.render();

        // 更新当前Tab
        this.currentTab = tabName;

        // 更新标题
        this.updateHeader(tabName);
    }

    // 获取或创建模块
    getModule(tabName) {
        // 如果模块已存在，直接返回
        if (this.modules[tabName]) {
            return this.modules[tabName];
        }

        // 创建新模块
        const container = document.getElementById('module-container');
        let module;

        switch (tabName) {
            case 'dashboard':
                module = new DashboardModule(this.dataManager, container);
                break;
            case 'diet':
                module = new DietModule(this.dataManager, container);
                break;
            case 'weight':
                module = new WeightModule(this.dataManager, container);
                break;
            case 'exercise':
                module = new ExerciseModule(this.dataManager, container);
                break;
            case 'profile':
                module = new ProfileModule(this.dataManager, container);
                break;
            default:
                console.error('未知的Tab:', tabName);
                module = new DashboardModule(this.dataManager, container);
        }

        this.modules[tabName] = module;
        return module;
    }

    // 更新Tab样式
    updateTabStyles(activeTab) {
        const tabButtons = document.querySelectorAll('.tab-item');

        tabButtons.forEach(button => {
            if (button.dataset.tab === activeTab) {
                button.classList.add('active');
            } else {
                button.classList.remove('active');
            }
        });
    }

    // 更新页面标题
    updateHeader(tabName) {
        const titles = {
            dashboard: '仪表盘',
            diet: '饮食日记',
            weight: '体重趋势',
            exercise: '运动记录',
            profile: '我的'
        };

        const headerTitle = document.getElementById('header-title');
        if (headerTitle) {
            headerTitle.textContent = titles[tabName] || '健康管家';
        }
    }

    // 跳转到指定Tab（供其他模块调用）
    navigateTo(tabName) {
        this.switchTab(tabName);
    }
}

// 页面加载完成后初始化
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new HealthApp();
});
