// 营养和健康计算器工具

// 计算BMI
function calculateBMI(weight, height) {
    // weight: kg, height: cm
    if (!weight || !height || height === 0) return null;

    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    return Math.round(bmi * 10) / 10;
}

// 获取BMI状态
function getBMIStatus(bmi) {
    if (!bmi) return '未知';

    if (bmi < 18.5) return '偏瘦';
    if (bmi < 24) return '正常';
    if (bmi < 28) return '偏胖';
    return '肥胖';
}

// 计算基础代谢率（BMR）
function calculateBMR(weight, height, age, gender) {
    // Harris-Benedict公式
    // weight: kg, height: cm, age: years
    if (!weight || !height || !age) return null;

    let bmr;
    if (gender === 'male') {
        bmr = 66 + (13.7 * weight) + (5 * height) - (6.8 * age);
    } else {
        bmr = 655 + (9.6 * weight) + (1.8 * height) - (4.7 * age);
    }

    return Math.round(bmr);
}

// 计算每日总消耗（TDEE）
function calculateTDEE(bmr, activityLevel) {
    if (!bmr) return null;

    const multipliers = {
        sedentary: 1.2,     // 久坐不动
        light: 1.375,       // 轻度活动
        moderate: 1.55,     // 中度活动
        active: 1.725,      // 高度活动
        veryActive: 1.9     // 极度活动
    };

    const multiplier = multipliers[activityLevel] || 1.55;
    return Math.round(bmr * multiplier);
}

// 计算营养素卡路里
function calculateMacroCalories(protein, carbs, fat) {
    // 蛋白质：4 kcal/g
    // 碳水：4 kcal/g
    // 脂肪：9 kcal/g
    const proteinCal = (protein || 0) * 4;
    const carbsCal = (carbs || 0) * 4;
    const fatCal = (fat || 0) * 9;

    return {
        protein: Math.round(proteinCal),
        carbs: Math.round(carbsCal),
        fat: Math.round(fatCal),
        total: Math.round(proteinCal + carbsCal + fatCal)
    };
}

// 计算营养素占比
function calculateMacroRatio(protein, carbs, fat) {
    const calories = calculateMacroCalories(protein, carbs, fat);
    const total = calories.total;

    if (total === 0) {
        return { protein: 0, carbs: 0, fat: 0 };
    }

    return {
        protein: Math.round((calories.protein / total) * 100),
        carbs: Math.round((calories.carbs / total) * 100),
        fat: Math.round((calories.fat / total) * 100)
    };
}

// 计算运动消耗卡路里
function calculateExerciseCalories(exerciseType, duration, weight) {
    // duration: 分钟, weight: kg
    // MET值（代谢当量）
    const metValues = {
        '跑步': 8.0,
        '快走': 4.5,
        '骑行': 6.0,
        '游泳': 7.0,
        '瑜伽': 3.0,
        '健身': 5.5,
        '跳绳': 10.0,
        '打篮球': 6.5,
        '打羽毛球': 5.5,
        '爬山': 7.5
    };

    const met = metValues[exerciseType] || 5.0;

    // 消耗卡路里 = MET × 体重(kg) × 时间(小时)
    const hours = duration / 60;
    const calories = met * weight * hours;

    return Math.round(calories);
}

// 格式化日期
function formatDate(date) {
    if (typeof date === 'string') {
        return date;
    }

    const d = new Date(date);
    return d.toLocaleDateString('zh-CN');
}

// 格式化时间
function formatTime(timestamp) {
    const date = new Date(timestamp);
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
}

// 获取今日日期
function getToday() {
    return new Date().toLocaleDateString('zh-CN');
}

// 获取星期
function getWeekday(date) {
    const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const d = typeof date === 'string' ? new Date(date) : date;
    return weekdays[d.getDay()];
}

// 格式化日期显示
function formatDateDisplay(date) {
    const d = typeof date === 'string' ? new Date(date) : date;
    const year = d.getFullYear();
    const month = (d.getMonth() + 1).toString();
    const day = d.getDate().toString();
    const weekday = getWeekday(d);

    return `${year}年${month}月${day}日 ${weekday}`;
}

// 获取最近N天的日期列表
function getRecentDates(days) {
    const dates = [];
    const today = new Date();

    for (let i = 0; i < days; i++) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        dates.push(formatDate(date));
    }

    return dates;
}

// 计算两个日期之间的天数
function daysBetween(date1, date2) {
    const d1 = typeof date1 === 'string' ? new Date(date1) : date1;
    const d2 = typeof date2 === 'string' ? new Date(date2) : date2;

    const diffTime = Math.abs(d2 - d1);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    return diffDays;
}
