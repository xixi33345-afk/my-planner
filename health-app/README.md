# 🏥 健康管家 - 智能健康管理应用

一个功能丰富、设计精美的健康管理Web应用，借鉴薄荷健康、Keep等主流APP的设计理念，提供体重追踪、饮食日记、运动记录等全方位健康管理功能。

## ✨ 核心特性

### 📊 **仪表盘** - 一览今日健康数据
- 当前体重显示（Glassmorphism玻璃态效果）
- 今日卡路里、运动、饮水进度一目了然
- 快速操作按钮，一键跳转到记录页面

### 🍽️ **饮食日记** - 精准营养追踪
- **四餐记录**：早餐、午餐、晚餐、加餐
- **100种常见食物数据库**：参考《中国食物成分表》
- **营养素分析**：自动计算蛋白质、碳水、脂肪占比
- **卡路里进度环**：可视化今日摄入情况
- **饮水追踪**：快速添加250ml/500ml/1000ml
- **折叠卡片设计**：点击展开查看食物详情，无需滚动

### ⚖️ **体重趋势** - 科学体重管理
- 当前体重实时显示
- Chart.js趋势图表（最近30天）
- 快速打卡功能
- 自动数据迁移（兼容旧版）

### 💪 **运动记录** - 多种运动类型
- 快速选择：跑步、瑜伽、健身、骑行、游泳、跳绳
- 自动计算卡路里消耗
- 今日运动时长统计

### 👤 **我的** - 个人中心
- 个人信息管理（身高、年龄、BMI）
- 目标设置：体重、卡路里、饮水、运动
- 数据导出/导入（JSON格式）
- 清空数据功能

## 🎨 设计亮点

### Premium Web Design 设计原则

1. **高端字体排版**
   - Inter 几何无衬线字体
   - 极端的字体大小对比
   - 行高 1.6 优秀可读性

2. **Glassmorphism 玻璃态**
   - 半透明背景 + 毛玻璃模糊
   - backdrop-filter 特效
   - 精致的边框和阴影

3. **流畅微交互**
   - 按钮悬停：缩放 + 发光
   - 卡片悬停：提升 8px
   - cubic-bezier 平滑缓动
   - 页面加载淡入上升动画

4. **移动优先布局**
   - 底部Tab导航（符合拇指可达区域）
   - 桌面端自动切换为侧边栏
   - 响应式断点：768px / 1024px
   - 视口锁定，无滚动穿透

5. **色彩系统**
   - Off-black (#0f172a) 和 Soft cream (#fafafa)
   - 渐变主题：紫蓝色（#667eea - #764ba2）
   - 营养素专属颜色编码

## 🏗️ 技术架构

### 核心技术栈
- **原生JavaScript (ES6+)** - 类、模块化、箭头函数
- **localStorage** - 分区存储，批量操作优化
- **Chart.js** - 数据可视化
- **CSS Grid/Flexbox** - 响应式布局
- **PWA** - 支持添加到主屏幕

### 架构设计

```javascript
// 模块化架构
HealthApp (主控制器)
  ├── DataManager (数据管理)
  │   ├── weight
  │   ├── diet
  │   ├── exercise
  │   ├── goals
  │   └── profile
  └── Modules (懒加载)
      ├── DashboardModule
      ├── DietModule
      ├── WeightModule
      ├── ExerciseModule
      └── ProfileModule
```

### 性能优化
- **Tab懒加载** - 只渲染当前Tab，切换时销毁旧模块
- **Chart.js延迟初始化** - requestAnimationFrame
- **localStorage批量写入** - 防抖300ms
- **事件委托** - 减少监听器数量

## 📁 文件结构

```
health-app/
├── index.html                    # 主页面（Tab导航）
├── manifest.json                 # PWA配置
├── css/
│   ├── base.css                 # 基础样式
│   ├── components.css           # 通用组件
│   ├── tabs.css                 # Tab导航
│   └── modules/
│       ├── dashboard.css
│       ├── diet.css
│       ├── weight.css
│       ├── exercise.css
│       └── profile.css
├── js/
│   ├── app.js                   # 主应用控制器
│   ├── data-manager.js          # 数据管理器
│   ├── modules/
│   │   ├── base-module.js       # 模块基类
│   │   ├── dashboard.js
│   │   ├── diet.js
│   │   ├── weight.js
│   │   ├── exercise.js
│   │   └── profile.js
│   ├── utils/
│   │   └── calculator.js        # 营养计算工具
│   └── data/
│       └── food-database.js     # 100种食物数据
└── README.md
```

## 🚀 使用方法

### 快速开始
1. 在浏览器中打开 [index.html](index.html)
2. 首次使用会自动创建默认配置
3. 开始记录你的健康数据！

### 数据说明
- 所有数据保存在浏览器 localStorage
- 自动迁移旧版数据（向后兼容）
- 支持数据导出备份（JSON格式）
- 自动清理90天前的数据

### 移动端使用
- 在Safari/Chrome中打开
- 点击"添加到主屏幕"
- 作为独立应用使用

## 🎯 功能亮点对比

| 功能 | 薄荷健康 | Keep | 本应用 |
|------|---------|------|-------|
| 饮食记录 | ✅ | ❌ | ✅ |
| 卡路里计算 | ✅ | ❌ | ✅ |
| 体重追踪 | ✅ | ✅ | ✅ |
| 运动记录 | ✅ | ✅ | ✅ |
| 本地存储 | ❌ | ❌ | ✅ |
| 无需注册 | ❌ | ❌ | ✅ |
| 完全免费 | ❌ | ❌ | ✅ |
| 隐私保护 | ⚠️ | ⚠️ | ✅ |

## 💡 使用技巧

### 饮食记录
1. 点击餐次卡片展开
2. 点击"添加食物"
3. 搜索或分类筛选食物
4. 点击食物即可添加

### 快速打卡
- 从仪表盘使用快速操作按钮
- 或直接切换到对应Tab

### 目标设置
1. 进入"我的"Tab
2. 设置目标体重、每日卡路里等
3. 保存后在仪表盘查看进度

## 📊 数据隐私

- ✅ **100%本地存储** - 数据仅保存在你的浏览器
- ✅ **无需注册** - 无账号系统，无服务器
- ✅ **完全离线** - 无网络请求，隐私安全
- ✅ **数据导出** - 随时导出备份

## 🔄 数据迁移

应用会自动检测并迁移旧版体重打卡网站的数据：
- `weightRecords` → `health_weight`
- `targetWeight` → `health_goals.weight`

## 🌟 未来计划

- [ ] 更多食物数据（扩展到500+）
- [ ] 自定义食物功能
- [ ] 周报/月报统计
- [ ] 数据可视化增强
- [ ] 本地提醒功能
- [ ] 云同步（可选）

## 📝 开发说明

### 修改食物数据库
编辑 `js/data/food-database.js`，按照现有格式添加食物：

```javascript
{
  id: 101,
  name: '新食物名称',
  category: '分类',
  calories: 100,
  protein: 5,
  carbs: 10,
  fat: 2
}
```

### 自定义主题颜色
修改 `css/base.css` 中的 CSS 变量：

```css
:root {
  --primary-color: #667eea;  /* 主色调 */
  --secondary-color: #764ba2; /* 辅色 */
}
```

## 🙏 致谢

- **设计灵感**：薄荷健康、Keep、FitTime
- **数据参考**：《中国食物成分表》
- **字体**：Google Fonts - Inter
- **图表库**：Chart.js
- **设计原则**：premium_web_design skill

## 📄 许可证

MIT License - 自由使用和修改

---

**开始你的健康之旅！ 💪🌟**
