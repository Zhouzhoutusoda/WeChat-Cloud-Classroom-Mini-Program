# 🎨 Apple Style Design Tokens - 在线云课堂

> **设计理念**：深色系 · 高级灰 · 磨砂玻璃 · 极简克制 · 高端质感

---

## 📐 设计系统概览

| 特性 | 描述 |
|------|------|
| 主题 | Dark Mode (深色模式) |
| 风格 | Apple Human Interface Guidelines |
| 核心特点 | Glassmorphism / 大圆角 / 轻阴影 / 层级感 |

---

## 🎨 颜色系统 (Color Tokens)

### 背景色 (Backgrounds)

```css
/* 主背景 - 深空灰 */
--bg-primary: #0D0D0F;           /* 最深层背景 */
--bg-secondary: #1C1C1E;         /* 次级背景/卡片 */
--bg-tertiary: #2C2C2E;          /* 第三层背景 */
--bg-elevated: #3A3A3C;          /* 悬浮/弹窗背景 */

/* 毛玻璃背景 */
--bg-glass: rgba(28, 28, 30, 0.72);
--bg-glass-light: rgba(44, 44, 46, 0.65);
--bg-glass-dark: rgba(13, 13, 15, 0.85);
```

### 文字颜色 (Text Colors)

```css
/* 文字层级 */
--text-primary: #FFFFFF;          /* 主标题 */
--text-secondary: rgba(255, 255, 255, 0.85);  /* 正文 */
--text-tertiary: rgba(255, 255, 255, 0.55);   /* 辅助文字 */
--text-quaternary: rgba(255, 255, 255, 0.35); /* 占位符/禁用 */
--text-inverse: #0D0D0F;          /* 反色文字(用于亮色按钮) */
```

### 强调色 (Accent Colors)

```css
/* Apple Blue - 主强调色 */
--accent-primary: #0A84FF;        /* Apple 蓝 */
--accent-primary-hover: #409CFF;
--accent-primary-pressed: #0066CC;

/* 辅助强调色 */
--accent-cyan: #64D2FF;           /* 高级青 */
--accent-teal: #30D158;           /* 活力绿 */
--accent-purple: #BF5AF2;         /* 紫罗兰 */
--accent-orange: #FF9F0A;         /* 琥珀橙 */
--accent-pink: #FF375F;           /* 玫瑰红 */
```

### 语义色 (Semantic Colors)

```css
/* 状态颜色 */
--color-success: #30D158;         /* 成功 */
--color-warning: #FFD60A;         /* 警告 */
--color-error: #FF453A;           /* 错误 */
--color-info: #64D2FF;            /* 信息 */

/* 标签/徽章 */
--badge-free: linear-gradient(135deg, #30D158, #34C759);
--badge-discount: linear-gradient(135deg, #FF9F0A, #FFCC00);
--badge-hot: linear-gradient(135deg, #FF375F, #FF6482);
```

### 边框与分割线 (Borders & Dividers)

```css
--border-primary: rgba(255, 255, 255, 0.12);
--border-secondary: rgba(255, 255, 255, 0.08);
--border-focus: rgba(10, 132, 255, 0.6);
--divider: rgba(255, 255, 255, 0.06);
```

---

## 📝 字体系统 (Typography)

### 字体族

```css
--font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 
               'SF Pro Text', 'Helvetica Neue', 'PingFang SC', 
               'Microsoft YaHei', sans-serif;
```

### 字体层级

| 层级 | 名称 | 大小 | 字重 | 行高 | 用途 |
|------|------|------|------|------|------|
| H1 | Large Title | 68rpx | 700 | 1.2 | 页面大标题 |
| H2 | Title 1 | 52rpx | 600 | 1.25 | 区块标题 |
| H3 | Title 2 | 40rpx | 600 | 1.3 | 卡片标题 |
| H4 | Title 3 | 34rpx | 500 | 1.35 | 列表标题 |
| Body | Body | 32rpx | 400 | 1.5 | 正文 |
| Body2 | Body Small | 28rpx | 400 | 1.5 | 次要正文 |
| Caption | Caption | 24rpx | 400 | 1.4 | 辅助说明 |
| Micro | Micro | 20rpx | 400 | 1.4 | 徽章/标签 |

```css
/* 字体变量 */
--font-size-micro: 20rpx;
--font-size-caption: 24rpx;
--font-size-body2: 28rpx;
--font-size-body: 32rpx;
--font-size-h4: 34rpx;
--font-size-h3: 40rpx;
--font-size-h2: 52rpx;
--font-size-h1: 68rpx;

--font-weight-regular: 400;
--font-weight-medium: 500;
--font-weight-semibold: 600;
--font-weight-bold: 700;

--line-height-tight: 1.2;
--line-height-normal: 1.4;
--line-height-relaxed: 1.5;
```

---

## 📦 圆角系统 (Border Radius)

| Token | 值 | 使用场景 |
|-------|-----|---------|
| `--radius-xs` | 8rpx | 小按钮、标签 |
| `--radius-sm` | 12rpx | 输入框、小卡片 |
| `--radius-md` | 16rpx | 按钮、一般卡片 |
| `--radius-lg` | 24rpx | 大卡片、弹窗 |
| `--radius-xl` | 32rpx | 底部弹窗 |
| `--radius-2xl` | 40rpx | 特大卡片 |
| `--radius-full` | 9999rpx | 圆形/胶囊按钮 |

```css
--radius-xs: 8rpx;
--radius-sm: 12rpx;
--radius-md: 16rpx;
--radius-lg: 24rpx;
--radius-xl: 32rpx;
--radius-2xl: 40rpx;
--radius-full: 9999rpx;
```

---

## 🌫️ 阴影系统 (Shadows)

### 标准阴影

```css
/* 轻阴影 - 卡片悬浮 */
--shadow-sm: 0 2rpx 8rpx rgba(0, 0, 0, 0.15),
             0 1rpx 3rpx rgba(0, 0, 0, 0.1);

/* 中等阴影 - 弹窗/下拉 */
--shadow-md: 0 8rpx 24rpx rgba(0, 0, 0, 0.2),
             0 4rpx 8rpx rgba(0, 0, 0, 0.15);

/* 重阴影 - Modal/遮罩 */
--shadow-lg: 0 16rpx 48rpx rgba(0, 0, 0, 0.3),
             0 8rpx 16rpx rgba(0, 0, 0, 0.2);

/* 超重阴影 - 浮层 */
--shadow-xl: 0 24rpx 64rpx rgba(0, 0, 0, 0.4),
             0 12rpx 24rpx rgba(0, 0, 0, 0.25);
```

### 发光阴影 (强调色)

```css
/* 按钮按下发光效果 */
--shadow-glow-blue: 0 0 40rpx rgba(10, 132, 255, 0.4);
--shadow-glow-cyan: 0 0 40rpx rgba(100, 210, 255, 0.4);
--shadow-glow-green: 0 0 40rpx rgba(48, 209, 88, 0.4);
```

---

## 📏 间距系统 (Spacing)

### 基础间距单位

```css
/* 基础单位: 8rpx */
--space-0: 0;
--space-1: 8rpx;      /* 4px */
--space-2: 16rpx;     /* 8px */
--space-3: 24rpx;     /* 12px */
--space-4: 32rpx;     /* 16px */
--space-5: 40rpx;     /* 20px */
--space-6: 48rpx;     /* 24px */
--space-8: 64rpx;     /* 32px */
--space-10: 80rpx;    /* 40px */
--space-12: 96rpx;    /* 48px */
--space-16: 128rpx;   /* 64px */
--space-20: 160rpx;   /* 80px */
```

### 常用组合

| 场景 | Token | 值 |
|------|-------|-----|
| 页面内边距 | `--page-padding` | 32rpx |
| 卡片内边距 | `--card-padding` | 24rpx |
| 元素间隙 | `--gap-sm` | 16rpx |
| 区块间隙 | `--gap-md` | 24rpx |
| 大区块间隙 | `--gap-lg` | 40rpx |

---

## ✨ 动画系统 (Animations)

### 缓动函数

```css
/* Apple 标准缓动 */
--ease-out: cubic-bezier(0.25, 0.46, 0.45, 0.94);
--ease-in-out: cubic-bezier(0.45, 0, 0.55, 1);
--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
--ease-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);
```

### 持续时间

```css
--duration-fast: 150ms;
--duration-normal: 250ms;
--duration-slow: 350ms;
--duration-slower: 500ms;
```

### 动画预设

```css
/* 淡入 */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* 上滑进入 */
@keyframes slideUp {
  from { 
    opacity: 0; 
    transform: translateY(40rpx); 
  }
  to { 
    opacity: 1; 
    transform: translateY(0); 
  }
}

/* 缩放进入 */
@keyframes scaleIn {
  from { 
    opacity: 0; 
    transform: scale(0.95); 
  }
  to { 
    opacity: 1; 
    transform: scale(1); 
  }
}

/* 骨架屏闪烁 */
@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

/* 按钮按下 */
@keyframes buttonPress {
  0% { transform: scale(1); }
  50% { transform: scale(0.97); }
  100% { transform: scale(1); }
}
```

---

## 🧩 组件规范

### 毛玻璃导航栏

```css
.glass-navbar {
  background: var(--bg-glass);
  backdrop-filter: saturate(180%) blur(40rpx);
  -webkit-backdrop-filter: saturate(180%) blur(40rpx);
  border-bottom: 1rpx solid var(--border-secondary);
}
```

### iOS 风格按钮

```css
/* 主要按钮 */
.btn-primary {
  background: linear-gradient(135deg, #0A84FF, #409CFF);
  border-radius: var(--radius-full);
  color: white;
  font-weight: 600;
  transition: all var(--duration-normal) var(--ease-out);
}

.btn-primary:active {
  transform: scale(0.97);
  box-shadow: var(--shadow-glow-blue);
}

/* 次要按钮 */
.btn-secondary {
  background: var(--bg-tertiary);
  border: 1rpx solid var(--border-primary);
  border-radius: var(--radius-full);
  color: var(--text-primary);
}
```

### 卡片组件

```css
.card {
  background: var(--bg-secondary);
  border-radius: var(--radius-lg);
  padding: var(--card-padding);
  box-shadow: var(--shadow-sm);
  border: 1rpx solid var(--border-secondary);
  transition: all var(--duration-normal) var(--ease-out);
}

.card:active {
  transform: scale(0.98);
  background: var(--bg-tertiary);
}
```

### 骨架屏

```css
.skeleton {
  background: linear-gradient(
    90deg,
    var(--bg-tertiary) 25%,
    var(--bg-elevated) 50%,
    var(--bg-tertiary) 75%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: var(--radius-sm);
}
```

---

## 📱 响应式断点

```css
/* 小屏手机 */
@media (max-width: 320px) { }

/* 标准手机 */
@media (min-width: 321px) and (max-width: 375px) { }

/* 大屏手机 */
@media (min-width: 376px) and (max-width: 414px) { }

/* 超大屏/平板 */
@media (min-width: 415px) { }
```

---

## 🏷️ 标签/徽章

```css
/* 免费标签 */
.tag-free {
  background: var(--badge-free);
  color: white;
  padding: 4rpx 16rpx;
  border-radius: var(--radius-xs);
  font-size: var(--font-size-micro);
}

/* 折扣标签 */
.tag-discount {
  background: var(--badge-discount);
  color: var(--text-inverse);
  padding: 4rpx 16rpx;
  border-radius: var(--radius-xs);
  font-size: var(--font-size-micro);
}
```

---

## 📋 设计检查清单

- [x] 深色主题背景
- [x] 毛玻璃效果导航栏
- [x] 大圆角卡片设计
- [x] Apple Blue 强调色
- [x] 按压动效反馈
- [x] 骨架屏加载
- [x] 页面进入动画
- [x] 空状态页面设计
- [x] 字体层级系统
- [x] 统一间距系统

---

> 🍎 **Designed with Apple Human Interface Guidelines in mind**

