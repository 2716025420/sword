# 剑之游戏 - 项目基础架构说明

## 项目概述

本项目是基于 Cocos Creator 3.8.8 版本开发的 2D 游戏，采用 TypeScript 编写。

## 场景结构

### 1. 开始场景 (StartScene)
- **路径**: `db://assets/scenes/StartScene.scene`
- **功能**: 游戏主菜单界面
- **UI 元素**:
  - Title 文本 "剑之游戏" - 位于屏幕顶部居中
  - "开始游戏" 按钮 - 点击进入游戏场景
  - "退出游戏" 按钮 - 点击退出游戏

### 2. 游戏场景 (GameScene)
- **路径**: `db://assets/scenes/GameScene.scene`
- **功能**: 游戏主玩法界面
- **UI 元素**:
  - 菜单栏 (MenuBar) - 位于屏幕顶部
  - "返回" 按钮 - 点击返回开始场景
  - "选项" 按钮 - 点击打开选项界面（预留）

### 3. 结束场景 (EndScene)
- **路径**: `db://assets/scenes/EndScene.scene`
- **功能**: 游戏结束界面（预留）

## 脚本说明

### SceneManager.ts
- **路径**: `db://assets/scripts/SceneManager.ts`
- **功能**: 管理场景切换和按钮事件
- **方法**:
  - `onStartGame()` - 加载游戏场景
  - `onQuitGame()` - 退出游戏
  - `onBackToTitle()` - 返回开始场景
  - `onOpenOptions()` - 打开选项界面（预留）

## 场景切换流程

```
开始场景 (StartScene)
    │
    ├─点击"开始游戏"──> 游戏场景 (GameScene)
    │                        │
    │                        ├─点击"返回"──> 开始场景
    │                        │
    │                        └─点击"选项"──> 选项界面(预留)
    │
    └─点击"退出游戏"──> 退出游戏
```

## 后续开发计划

1. **游戏核心玩法**: 实现剑相关的战斗或闯关玩法
2. **选项界面**: 添加音效、音量等设置功能
3. **结束场景**: 实现游戏结束/通关界面
4. **数据持久化**: 添加存档和读档功能

## 技术栈

- 引擎: Cocos Creator 3.8.8
- 语言: TypeScript
- 项目类型: 2D 游戏
