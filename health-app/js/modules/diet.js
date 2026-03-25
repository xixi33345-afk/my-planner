// 饮食模块 - 记录三餐+加餐+营养追踪
class DietModule extends BaseModule {
    constructor(dataManager, container) {
        super(dataManager, container);
        this.currentExpanded = null; // 当前展开的餐次
    }

    render() {
        const today = this.getToday();
        const todayData = this.dataManager.getTodayData('diet') || this.getDefaultTodayData();
        const goals = this.dataManager.goals;

        // 计算今日总营养
        const totals = this.calculateTodayTotals(todayData);

        this.container.innerHTML = `
            <div class="diet-module">
                <!-- 今日摄入总览卡片 -->
                <div class="diet-summary-card">
                    <div class="summary-header">
                        <div class="summary-label">今日摄入</div>
                        <div class="summary-value">${totals.calories} / ${goals.dailyCalories} kcal</div>
                    </div>
                    <div class="progress-ring-container">
                        <svg class="progress-ring" width="140" height="140">
                            <circle class="progress-ring-bg" cx="70" cy="70" r="60"></circle>
                            <circle class="progress-ring-fill" cx="70" cy="70" r="60"
                                    style="stroke-dasharray: ${this.getCircleProgress(totals.calories, goals.dailyCalories)}"></circle>
                        </svg>
                        <div class="progress-center">${Math.round(totals.calories / goals.dailyCalories * 100)}%</div>
                    </div>
                    <div class="macro-stats">
                        <div class="macro-item">
                            <div class="macro-label">蛋白质</div>
                            <div class="macro-value">${totals.protein}g</div>
                            <div class="macro-bar">
                                <div class="macro-fill macro-protein" style="width: ${this.getMacroPercentage(totals.protein, totals)}%"></div>
                            </div>
                        </div>
                        <div class="macro-item">
                            <div class="macro-label">碳水</div>
                            <div class="macro-value">${totals.carbs}g</div>
                            <div class="macro-bar">
                                <div class="macro-fill macro-carbs" style="width: ${this.getMacroPercentage(totals.carbs, totals)}%"></div>
                            </div>
                        </div>
                        <div class="macro-item">
                            <div class="macro-label">脂肪</div>
                            <div class="macro-value">${totals.fat}g</div>
                            <div class="macro-bar">
                                <div class="macro-fill macro-fat" style="width: ${this.getMacroPercentage(totals.fat, totals)}%"></div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- 四餐卡片 -->
                <div class="meals-grid">
                    ${this.renderMealCard('breakfast', '早餐', '🌅', todayData.meals.breakfast)}
                    ${this.renderMealCard('lunch', '午餐', '🌞', todayData.meals.lunch)}
                    ${this.renderMealCard('dinner', '晚餐', '🌙', todayData.meals.dinner)}
                    ${this.renderMealCard('snacks', '加餐', '🍎', todayData.meals.snacks)}
                </div>

                <!-- 饮水记录 -->
                <div class="water-card">
                    <div class="water-header">
                        <span class="water-icon">💧</span>
                        <span class="water-label">饮水记录</span>
                    </div>
                    <div class="water-progress">
                        <div class="water-value">${todayData.waterIntake} / ${goals.dailyWater} ml</div>
                        <div class="water-bar">
                            <div class="water-fill" style="width: ${Math.min(todayData.waterIntake / goals.dailyWater * 100, 100)}%"></div>
                        </div>
                    </div>
                    <div class="water-buttons">
                        <button class="btn-water" data-amount="250">+250ml</button>
                        <button class="btn-water" data-amount="500">+500ml</button>
                        <button class="btn-water" data-amount="1000">+1000ml</button>
                    </div>
                </div>
            </div>
        `;

        this.bindEvents();
        this.isRendered = true;
    }

    renderMealCard(mealType, mealName, icon, foods) {
        const totalCal = foods.reduce((sum, food) => sum + food.calories, 0);

        return `
            <div class="meal-card ${this.currentExpanded === mealType ? 'expanded' : ''}" data-meal="${mealType}">
                <div class="meal-header">
                    <div class="meal-info">
                        <span class="meal-icon">${icon}</span>
                        <span class="meal-name">${mealName}</span>
                    </div>
                    <div class="meal-calories">
                        ${totalCal} kcal
                        <span class="expand-icon">›</span>
                    </div>
                </div>
                <div class="meal-content">
                    ${foods.length > 0 ? this.renderFoodList(foods, mealType) : '<div class="empty-meal">暂无食物记录</div>'}
                    <button class="btn-add-food" data-meal="${mealType}">+ 添加食物</button>
                </div>
            </div>
        `;
    }

    renderFoodList(foods, mealType) {
        return foods.map((food, index) => `
            <div class="food-item">
                <div class="food-info">
                    <div class="food-name">${food.name}</div>
                    <div class="food-nutrients">
                        蛋白${food.protein}g | 碳水${food.carbs}g | 脂肪${food.fat}g
                    </div>
                </div>
                <div class="food-actions">
                    <span class="food-cal">${food.calories} kcal</span>
                    <button class="btn-delete-food" data-meal="${mealType}" data-index="${index}">×</button>
                </div>
            </div>
        `).join('');
    }

    bindEvents() {
        // 餐次卡片点击展开/收起
        this.container.querySelectorAll('.meal-card').forEach(card => {
            const header = card.querySelector('.meal-header');
            header.addEventListener('click', () => {
                const mealType = card.dataset.meal;
                this.toggleMeal(mealType);
            });
        });

        // 添加食物按钮
        this.container.querySelectorAll('.btn-add-food').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const mealType = btn.dataset.meal;
                this.showAddFoodDialog(mealType);
            });
        });

        // 删除食物按钮
        this.container.querySelectorAll('.btn-delete-food').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const mealType = btn.dataset.meal;
                const index = parseInt(btn.dataset.index);
                this.deleteFood(mealType, index);
            });
        });

        // 饮水按钮
        this.container.querySelectorAll('.btn-water').forEach(btn => {
            btn.addEventListener('click', () => {
                const amount = parseInt(btn.dataset.amount);
                this.addWater(amount);
            });
        });
    }

    toggleMeal(mealType) {
        if (this.currentExpanded === mealType) {
            this.currentExpanded = null;
        } else {
            this.currentExpanded = mealType;
        }
        this.render();
    }

    showAddFoodDialog(mealType) {
        // 创建弹窗
        const dialog = document.createElement('div');
        dialog.className = 'food-dialog';
        dialog.innerHTML = `
            <div class="dialog-overlay"></div>
            <div class="dialog-content">
                <div class="dialog-header">
                    <h3>添加食物</h3>
                    <button class="dialog-close">×</button>
                </div>
                <div class="dialog-body">
                    <input type="text" class="food-search" placeholder="搜索食物...">
                    <div class="food-categories">
                        <button class="category-btn active" data-category="all">全部</button>
                        <button class="category-btn" data-category="主食">主食</button>
                        <button class="category-btn" data-category="肉类">肉类</button>
                        <button class="category-btn" data-category="蔬菜">蔬菜</button>
                        <button class="category-btn" data-category="水果">水果</button>
                    </div>
                    <div class="food-list"></div>
                </div>
            </div>
        `;

        document.body.appendChild(dialog);

        // 渲染食物列表
        this.renderFoodDatabase(dialog, FOOD_DATABASE);

        // 绑定事件
        dialog.querySelector('.dialog-close').addEventListener('click', () => {
            document.body.removeChild(dialog);
        });

        dialog.querySelector('.dialog-overlay').addEventListener('click', () => {
            document.body.removeChild(dialog);
        });

        // 搜索
        dialog.querySelector('.food-search').addEventListener('input', (e) => {
            const keyword = e.target.value;
            const filteredFoods = searchFoods(keyword);
            this.renderFoodDatabase(dialog, filteredFoods);
        });

        // 分类筛选
        dialog.querySelectorAll('.category-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                dialog.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const category = btn.dataset.category;
                const filteredFoods = category === 'all' ? FOOD_DATABASE : getFoodsByCategory(category);
                this.renderFoodDatabase(dialog, filteredFoods);
            });
        });

        // 食物点击
        dialog.querySelector('.food-list').addEventListener('click', (e) => {
            const foodItem = e.target.closest('.db-food-item');
            if (foodItem) {
                const foodId = parseInt(foodItem.dataset.id);
                const food = FOOD_DATABASE.find(f => f.id === foodId);
                this.addFood(mealType, food);
                document.body.removeChild(dialog);
            }
        });
    }

    renderFoodDatabase(dialog, foods) {
        const list = dialog.querySelector('.food-list');
        list.innerHTML = foods.map(food => `
            <div class="db-food-item" data-id="${food.id}">
                <div class="db-food-info">
                    <div class="db-food-name">${food.name}</div>
                    <div class="db-food-nutrients">${food.calories} kcal | 蛋白${food.protein}g 碳水${food.carbs}g 脂肪${food.fat}g</div>
                </div>
            </div>
        `).join('');
    }

    addFood(mealType, food) {
        const today = this.getToday();
        let todayData = this.dataManager.getTodayData('diet');

        if (!todayData) {
            todayData = this.getDefaultTodayData();
        }

        // 添加食物到对应餐次
        todayData.meals[mealType].push({
            id: this.generateId('food'),
            name: food.name,
            calories: food.calories,
            protein: food.protein,
            carbs: food.carbs,
            fat: food.fat,
            time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
        });

        // 更新总计
        const totals = this.calculateTodayTotals(todayData);
        todayData.totalCalories = totals.calories;

        // 保存数据
        const dietData = { ...this.dataManager.diet };
        dietData[today] = todayData;
        this.dataManager.saveData('diet', dietData);

        this.showToast('添加成功');
        this.render();
    }

    deleteFood(mealType, index) {
        if (!this.confirm('确定要删除这条记录吗？')) return;

        const today = this.getToday();
        const todayData = this.dataManager.getTodayData('diet');

        todayData.meals[mealType].splice(index, 1);

        // 更新总计
        const totals = this.calculateTodayTotals(todayData);
        todayData.totalCalories = totals.calories;

        // 保存数据
        const dietData = { ...this.dataManager.diet };
        dietData[today] = todayData;
        this.dataManager.saveData('diet', dietData);

        this.showToast('删除成功');
        this.render();
    }

    addWater(amount) {
        const today = this.getToday();
        let todayData = this.dataManager.getTodayData('diet');

        if (!todayData) {
            todayData = this.getDefaultTodayData();
        }

        todayData.waterIntake += amount;

        // 保存数据
        const dietData = { ...this.dataManager.diet };
        dietData[today] = todayData;
        this.dataManager.saveData('diet', dietData);

        this.showToast(`+${amount}ml 💧`);
        this.render();
    }

    calculateTodayTotals(todayData) {
        let totalCalories = 0;
        let totalProtein = 0;
        let totalCarbs = 0;
        let totalFat = 0;

        Object.values(todayData.meals).forEach(mealFoods => {
            mealFoods.forEach(food => {
                totalCalories += food.calories;
                totalProtein += food.protein;
                totalCarbs += food.carbs;
                totalFat += food.fat;
            });
        });

        return {
            calories: Math.round(totalCalories),
            protein: Math.round(totalProtein * 10) / 10,
            carbs: Math.round(totalCarbs * 10) / 10,
            fat: Math.round(totalFat * 10) / 10
        };
    }

    getDefaultTodayData() {
        return {
            date: this.getToday(),
            meals: {
                breakfast: [],
                lunch: [],
                dinner: [],
                snacks: []
            },
            totalCalories: 0,
            waterIntake: 0,
            timestamp: Date.now()
        };
    }

    getCircleProgress(current, target) {
        const radius = 60;
        const circumference = 2 * Math.PI * radius;
        const progress = Math.min(current / target, 1);
        const offset = circumference * (1 - progress);
        return `${circumference} ${offset}`;
    }

    getMacroPercentage(value, totals) {
        const macroCalories = calculateMacroCalories(totals.protein, totals.carbs, totals.fat);
        const ratio = calculateMacroRatio(totals.protein, totals.carbs, totals.fat);

        if (value === totals.protein) return ratio.protein;
        if (value === totals.carbs) return ratio.carbs;
        if (value === totals.fat) return ratio.fat;
        return 0;
    }
}
