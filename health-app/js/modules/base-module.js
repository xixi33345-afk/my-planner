// 模块基类 - 所有模块的基础
class BaseModule {
    constructor(dataManager, container) {
        this.dataManager = dataManager;
        this.container = container;
        this.isRendered = false;
    }

    // 渲染模块（子类必须实现）
    render() {
        throw new Error('子类必须实现render方法');
    }

    // 销毁模块（清理资源）
    destroy() {
        if (this.container) {
            this.container.innerHTML = '';
        }
        this.isRendered = false;
    }

    // 工具方法：创建元素
    createElement(tag, className, innerHTML) {
        const el = document.createElement(tag);
        if (className) el.className = className;
        if (innerHTML) el.innerHTML = innerHTML;
        return el;
    }

    // 工具方法：格式化日期
    formatDate(date) {
        if (typeof date === 'string') {
            return date;
        }
        return date.toLocaleDateString('zh-CN');
    }

    // 工具方法：格式化时间
    formatTime(timestamp) {
        const date = new Date(timestamp);
        return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
    }

    // 工具方法：获取今日日期
    getToday() {
        return new Date().toLocaleDateString('zh-CN');
    }

    // 工具方法：生成唯一ID
    generateId(prefix = 'id') {
        return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }

    // 工具方法：显示提示
    showToast(message, type = 'success') {
        // 创建toast元素
        const toast = this.createElement('div', `toast toast-${type}`, message);
        document.body.appendChild(toast);

        // 3秒后移除
        setTimeout(() => {
            toast.classList.add('toast-hide');
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 300);
        }, 3000);
    }

    // 工具方法：显示确认对话框
    confirm(message) {
        return window.confirm(message);
    }

    // 工具方法：空状态HTML
    getEmptyStateHTML(icon, message) {
        return `
            <div class="empty-state">
                <div class="empty-state-icon">${icon}</div>
                <div class="empty-state-text">${message}</div>
            </div>
        `;
    }
}
