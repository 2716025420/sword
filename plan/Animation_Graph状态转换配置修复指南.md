# Animation Graph状态转换配置修复指南

## 🎯 问题分析

根据你提供的配置信息，问题在于**状态转换的Exit Times设置**：

```
Duration: 0.3
Enable Exit Times: true
Exit Times: 1
Destination Start Time: 0
```

**问题所在**：`Exit Times: 1` 这个设置导致动画只播放到第一帧就立即转换！

## 🔍 Exit Times配置详解

### Exit Times的作用：
- 控制何时从当前状态转换到下一个状态
- 值范围：0-1（表示动画播放进度的百分比）
- `Exit Times: 1` 表示**播放到动画的100%时才转换**

### 你的配置问题：
```
Exit Times: 1  ← 错误！这会导致动画播放完整后才转换
```

但实际上，你的动画可能因为其他原因**只播放了一帧**，然后被强制转换了。

## 🚀 正确的状态转换配置

### 推荐配置（用于站立↔奔跑转换）：

#### Idle → Run 转换：
```
Duration: 0.1（快速过渡）
Enable Exit Times: false  ← 关键！禁用Exit Times
Exit Times: 0
Destination Start Time: 0
```

#### Run → Idle 转换：
```
Duration: 0.1（快速过渡）
Enable Exit Times: false  ← 关键！禁用Exit Times
Exit Times: 0
Destination Start Time: 0
```

### 为什么禁用Exit Times？
- **Exit Times会强制等待动画播放到指定进度**
- **禁用后可以立即转换**，让动画自然播放
- **避免动画被中断或只播放一帧**

## 🔧 立即修复步骤

### 第一步：修改状态转换配置

#### 在Animation Graph编辑器中：
1. **选择Idle → Run的转换箭头**
2. **取消勾选"Enable Exit Times"**
3. **设置Duration为0.1**
4. **同样修改Run → Idle的转换**

#### 正确的转换配置：
```
转换条件：isMoving == true/false
Duration: 0.1
Enable Exit Times: false  ← 取消勾选！
Exit Times: 0（自动）
Destination Start Time: 0
```

### 第二步：检查动画剪辑配置

确保动画剪辑本身配置正确：

#### girl_idle.anim：
```
Wrap Mode: Loop
Speed: 1.0
关键帧：多个帧（确保不是只有一帧）
```

#### girl_run.anim：
```
Wrap Mode: Loop  
Speed: 1.0
关键帧：多个帧（确保不是只有一帧）
```

### 第三步：简化测试

暂时绕过Animation Graph，直接测试动画剪辑：

```typescript
// 测试用简单脚本
public testDirectAnimation(): void {
    // 直接播放动画，绕过状态机
    this.animation.play('girl_run');
    
    // 3秒后切换回站立
    this.scheduleOnce(() => {
        this.animation.play('girl_idle');
    }, 3);
}
```

## 🎮 两种解决方案对比

### 方案一：修复Animation Graph（推荐）
**优点**：
- 使用状态机，控制更精确
- 支持复杂的动画过渡
- 可视化配置

**操作步骤**：
1. 禁用所有转换的"Enable Exit Times"
2. 设置合理的Duration（0.1-0.3秒）
3. 测试转换效果

### 方案二：绕过Animation Graph
**优点**：
- 简单直接
- 立即见效
- 适合快速测试

**操作步骤**：
1. 暂时不使用Animation Graph
2. 直接在脚本中播放动画剪辑
3. 确认动画剪辑本身没问题

## 📋 完整的Animation Graph配置

### 状态机结构：
```
Idle状态（girl_idle.anim）
  ↓ 转换条件：isMoving == true
Run状态（girl_run.anim）
  ↓ 转换条件：isMoving == false
```

### 参数配置：
```
isMoving（布尔类型）
- 默认值：false
- 控制站立/奔跑状态切换
```

### 转换配置：
```
所有转换统一设置：
- Duration: 0.1
- Enable Exit Times: false
- Exit Times: 0
- Destination Start Time: 0
```

## 🐛 常见问题排查

### 问题1：动画仍然只播放一帧
**可能原因**：动画剪辑本身只有一帧
**解决**：检查动画剪辑的关键帧数量

### 问题2：转换不流畅
**可能原因**：Duration设置太短
**解决**：适当增加Duration到0.2-0.3

### 问题3：状态机不工作
**可能原因**：参数设置错误
**解决**：检查isMoving参数是否正确设置

## 🚀 立即操作建议

### 第一步：修复转换配置
1. **打开Animation Graph**
2. **选择所有转换箭头**
3. **取消勾选"Enable Exit Times"**
4. **设置Duration为0.1**

### 第二步：测试效果
1. **运行项目**
2. **移动角色测试动画转换**
3. **观察是否正常播放**

### 第三步：如果仍有问题
1. **直接测试动画剪辑**（绕过状态机）
2. **确认动画剪辑本身没问题**
3. **再回到状态机配置**

## 📖 关键配置要点

### 必须修改的设置：
- ✅ **Enable Exit Times: false**（取消勾选）
- ✅ **Duration: 0.1**（快速过渡）
- ✅ **转换条件正确**（isMoving == true/false）

### 动画剪辑要求：
- ✅ **Wrap Mode: Loop**（循环播放）
- ✅ **多个关键帧**（不是只有一帧）
- ✅ **正确的精灵帧序列**

---

**修复指南版本**：v1.0  
**最后更新**：2026年3月1日  

通过修复Exit Times配置，你的动画应该能够正常循环播放了！