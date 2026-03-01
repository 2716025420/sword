import { _decorator, Component, Sprite, Animation, Vec3, input, Input, KeyCode, EventKeyboard } from 'cc';
const { ccclass, property } = _decorator;

/**
 * Girl角色专用控制器 - 简化版
 * 支持移动、两种攻击、JSON配置
 */
@ccclass('GirlPlayerController')
export class GirlPlayerController extends Component {
    
    // 组件引用
    @property(Animation)
    private animation: Animation = null!;
    
    @property(Sprite)
    private sprite: Sprite = null!;
    
    // 角色属性
    private maxHealth: number = 100;
    private currentHealth: number = 100;
    private attackPower: number = 20;
    private defense: number = 5;
    private moveSpeed: number = 200;
    
    // 技能冷却
    private attack1Cooldown: number = 0;
    private attack2Cooldown: number = 0;
    
    // 状态变量
    private Direction = {
        UP: 'up',
        DOWN: 'down', 
        LEFT: 'left',
        RIGHT: 'right'
    };
    
    private currentDirection: string = this.Direction.DOWN;
    private isMoving: boolean = false;
    private isAttacking: boolean = false;
    private currentAttack: string = '';
    private keyState: Map<KeyCode, boolean> = new Map();
    
    protected onLoad(): void {
        // 自动获取组件引用
        if (!this.animation) {
            this.animation = this.getComponent(Animation)!;
        }
        if (!this.sprite) {
            this.sprite = this.getComponent(Sprite)!;
        }
        
        // 注册键盘输入事件
        input.on(Input.EventType.KEY_DOWN, this.onKeyDown, this);
        input.on(Input.EventType.KEY_UP, this.onKeyUp, this);
        
        // 初始化键盘状态
        this.initializeKeyStates();
        
        // 播放初始站立动画
        this.playIdleAnimation();
        
        console.log('Girl角色控制器初始化完成');
    }
    
    protected onDestroy(): void {
        // 清理事件监听
        input.off(Input.EventType.KEY_DOWN, this.onKeyDown, this);
        input.off(Input.EventType.KEY_UP, this.onKeyUp, this);
    }
    
    protected update(dt: number): void {
        // 更新技能冷却
        this.updateCooldowns(dt);
        
        // 处理移动和攻击
        if (!this.isAttacking) {
            this.handleMovement(dt);
        }
        
        this.handleAnimation();
        this.handleAttackInput();
    }
    
    /**
     * 初始化键盘状态
     */
    private initializeKeyStates(): void {
        // 方向键
        this.keyState.set(KeyCode.ARROW_UP, false);
        this.keyState.set(KeyCode.ARROW_DOWN, false);
        this.keyState.set(KeyCode.ARROW_LEFT, false);
        this.keyState.set(KeyCode.ARROW_RIGHT, false);
        
        // WASD键
        this.keyState.set(KeyCode.KEY_W, false);
        this.keyState.set(KeyCode.KEY_S, false);
        this.keyState.set(KeyCode.KEY_A, false);
        this.keyState.set(KeyCode.KEY_D, false);
        
        // 攻击键 - 只有两种攻击
        this.keyState.set(KeyCode.KEY_J, false); // 攻击1
        this.keyState.set(KeyCode.KEY_K, false); // 攻击2
    }
    
    /**
     * 更新技能冷却
     */
    private updateCooldowns(dt: number): void {
        if (this.attack1Cooldown > 0) {
            this.attack1Cooldown = Math.max(0, this.attack1Cooldown - dt);
        }
        if (this.attack2Cooldown > 0) {
            this.attack2Cooldown = Math.max(0, this.attack2Cooldown - dt);
        }
    }
    
    /**
     * 处理移动逻辑
     */
    private handleMovement(dt: number): void {
        const moveVec = new Vec3();
        
        // 检测上下移动
        if (this.keyState.get(KeyCode.ARROW_UP) || this.keyState.get(KeyCode.KEY_W)) {
            moveVec.y += 1;
            this.currentDirection = this.Direction.UP;
        }
        if (this.keyState.get(KeyCode.ARROW_DOWN) || this.keyState.get(KeyCode.KEY_S)) {
            moveVec.y -= 1;
            this.currentDirection = this.Direction.DOWN;
        }
        
        // 检测左右移动
        if (this.keyState.get(KeyCode.ARROW_LEFT) || this.keyState.get(KeyCode.KEY_A)) {
            moveVec.x -= 1;
            this.currentDirection = this.Direction.LEFT;
        }
        if (this.keyState.get(KeyCode.ARROW_RIGHT) || this.keyState.get(KeyCode.KEY_D)) {
            moveVec.x += 1;
            this.currentDirection = this.Direction.RIGHT;
        }
        
        // 更新移动状态
        this.isMoving = moveVec.length() > 0;
        
        // 执行移动
        if (this.isMoving) {
            moveVec.normalize();
            const newPos = this.node.position.clone();
            newPos.x += moveVec.x * this.moveSpeed * dt;
            newPos.y += moveVec.y * this.moveSpeed * dt;
            this.node.setPosition(newPos);
        }
    }
    
    /**
     * 处理攻击输入
     */
    private handleAttackInput(): void {
        if (this.isAttacking) return;
        
        // 攻击1 - J键
        if (this.keyState.get(KeyCode.KEY_J) && this.attack1Cooldown === 0) {
            this.performAttack('attack1');
        }
        // 攻击2 - K键
        else if (this.keyState.get(KeyCode.KEY_K) && this.attack2Cooldown === 0) {
            this.performAttack('attack2');
        }
    }
    
    /**
     * 执行攻击
     */
    private performAttack(attackType: string): void {
        this.isAttacking = true;
        this.currentAttack = attackType;
        
        // 播放攻击动画
        if (attackType === 'attack1') {
            this.playAttack1Animation();
            this.attack1Cooldown = 0.92; // 与攻击1动画持续时间匹配
            console.log('执行攻击1');
        } else if (attackType === 'attack2') {
            this.playAttack2Animation();
            this.attack2Cooldown = 0.85; // 与攻击2动画持续时间匹配
            console.log('执行攻击2');
        }
    }
    
    /**
     * 处理动画逻辑
     */
    private handleAnimation(): void {
        if (!this.animation) return;
        
        // 处理精灵反转（向左移动时）
        this.handleSpriteFlip();
        
        // 根据状态播放动画
        if (this.isAttacking) {
            if (this.currentAttack === 'attack1') {
                this.playAttack1Animation();
            } else if (this.currentAttack === 'attack2') {
                this.playAttack2Animation();
            }
        } else if (this.isMoving) {
            this.playRunAnimation();
        } else {
            this.playIdleAnimation();
        }
    }
    
    /**
     * 处理精灵反转（向左移动时）
     */
    private handleSpriteFlip(): void {
        if (!this.sprite) return;
        
        // 向左移动时反转X轴，其他方向恢复正常
        if (this.currentDirection === this.Direction.LEFT) {
            this.node.setScale(-Math.abs(this.node.scale.x), this.node.scale.y, this.node.scale.z);
        } else {
            this.node.setScale(Math.abs(this.node.scale.x), this.node.scale.y, this.node.scale.z);
        }
    }
    
    /**
     * 播放站立动画
     */
    private playIdleAnimation(): void {
        if (!this.animation) return;
        
        const currentState = this.animation.getState('girl_idle');
        if (currentState && (!currentState.isPlaying || currentState.name !== 'girl_idle')) {
            this.animation.play('girl_idle');
        }
    }
    
    /**
     * 播放奔跑动画
     */
    private playRunAnimation(): void {
        if (!this.animation) return;
        
        const currentState = this.animation.getState('girl_run');
        if (currentState && (!currentState.isPlaying || currentState.name !== 'girl_run')) {
            this.animation.play('girl_run');
        }
    }
    
    /**
     * 播放攻击1动画
     */
    private playAttack1Animation(): void {
        if (!this.animation) return;
        
        const currentState = this.animation.getState('girl_attack1');
        if (currentState && (!currentState.isPlaying || currentState.name !== 'girl_attack1')) {
            this.animation.play('girl_attack1');
            
            // 监听动画完成事件
            this.animation.once(Animation.EventType.FINISHED, () => {
                if (this.currentAttack === 'attack1') {
                    this.isAttacking = false;
                    this.currentAttack = '';
                    this.playIdleAnimation();
                }
            }, this);
        }
    }
    
    /**
     * 播放攻击2动画
     */
    private playAttack2Animation(): void {
        if (!this.animation) return;
        
        const currentState = this.animation.getState('girl_attack2');
        if (currentState && (!currentState.isPlaying || currentState.name !== 'girl_attack2')) {
            this.animation.play('girl_attack2');
            
            // 监听动画完成事件
            this.animation.once(Animation.EventType.FINISHED, () => {
                if (this.currentAttack === 'attack2') {
                    this.isAttacking = false;
                    this.currentAttack = '';
                    this.playIdleAnimation();
                }
            }, this);
        }
    }
    
    /**
     * 键盘按下事件
     */
    private onKeyDown(event: EventKeyboard): void {
        this.keyState.set(event.keyCode, true);
    }
    
    /**
     * 键盘释放事件
     */
    private onKeyUp(event: EventKeyboard): void {
        this.keyState.set(event.keyCode, false);
    }
    
    // ========== 公共方法 ==========
    
    /**
     * 受到伤害
     */
    public takeDamage(damage: number): number {
        const actualDamage = Math.max(0, damage - this.defense);
        this.currentHealth = Math.max(0, this.currentHealth - actualDamage);
        
        if (actualDamage > 0) {
            this.playHurtAnimation();
            console.log(`角色受到伤害: ${actualDamage}, 剩余生命: ${this.currentHealth}`);
        }
        
        return actualDamage;
    }
    
    /**
     * 播放受伤动画
     */
    private playHurtAnimation(): void {
        if (!this.animation) return;
        
        const currentState = this.animation.getState('girl_hurt');
        if (currentState) {
            this.animation.play('girl_hurt');
            
            // 受伤动画后恢复站立
            this.scheduleOnce(() => {
                this.playIdleAnimation();
            }, 0.3);
        }
    }
    
    /**
     * 恢复生命值
     */
    public heal(amount: number): number {
        const healAmount = Math.min(amount, this.maxHealth - this.currentHealth);
        this.currentHealth += healAmount;
        return healAmount;
    }
    
    /**
     * 检查是否存活
     */
    public isAlive(): boolean {
        return this.currentHealth > 0;
    }
    
    /**
     * 强制播放指定动画
     */
    public playAnimation(animationName: string): void {
        if (this.animation && this.animation.getState(animationName)) {
            this.animation.play(animationName);
        }
    }
}