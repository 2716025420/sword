import { _decorator, Component, Node, Button, director, find, sys, game } from 'cc';
const { ccclass, property } = _decorator;

import { SceneManager } from '../manager/SceneManager';

@ccclass('TitleUI')
export class TitleUI extends Component {
    @property(Button)
    private startButton: Button | null = null;

    @property(Button)
    private quitButton: Button | null = null;

    @property(Button)
    private settingsButton: Button | null = null;

    @property(Node)
    private settingsPanel: Node | null = null;

    protected onLoad(): void {
        this.setupButtonEvents();
    }

    protected onDestroy(): void {
        this.cleanupButtonEvents();
    }

    private setupButtonEvents(): void {
        if (this.startButton && this.startButton.node && this.startButton.node.isValid) {
            this.startButton.node.on('click', this.onStartGame, this);
        }

        if (this.quitButton && this.quitButton.node && this.quitButton.node.isValid) {
            this.quitButton.node.on('click', this.onQuitGame, this);
        }

        if (this.settingsButton && this.settingsButton.node && this.settingsButton.node.isValid) {
            this.settingsButton.node.on('click', this.onOpenSettings, this);
        }
    }

    private cleanupButtonEvents(): void {
        if (this.startButton && this.startButton.node && this.startButton.node.isValid) {
            this.startButton.node.off('click', this.onStartGame, this);
        }

        if (this.quitButton && this.quitButton.node && this.quitButton.node.isValid) {
            this.quitButton.node.off('click', this.onQuitGame, this);
        }

        if (this.settingsButton && this.settingsButton.node && this.settingsButton.node.isValid) {
            this.settingsButton.node.off('click', this.onOpenSettings, this);
        }
    }

    private onStartGame(): void {
        console.log('Start Game clicked');
        
        if (SceneManager.instance) {
            SceneManager.instance.loadGameScene();
        } else {
            director.loadScene('GameScene');
        }
    }

    private onQuitGame(): void {
        console.log('Quit Game clicked');
        
        if (sys.isBrowser) {
            alert('Thanks for playing! This game cannot be quit in browser mode.');
        } else if (sys.isNative) {
            game.end();
        }
    }

    private onOpenSettings(): void {
        console.log('Settings clicked');
        
        if (this.settingsPanel) {
            const isActive = this.settingsPanel.active;
            this.settingsPanel.active = !isActive;
        }
    }

    public showSettings(): void {
        if (this.settingsPanel) {
            this.settingsPanel.active = true;
        }
    }

    public hideSettings(): void {
        if (this.settingsPanel) {
            this.settingsPanel.active = false;
        }
    }
}