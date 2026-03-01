import { _decorator, Component, Node, Button, director, find } from 'cc';
const { ccclass, property } = _decorator;

import { SceneManager } from '../manager/SceneManager';

@ccclass('GameUI')
export class GameUI extends Component {
    @property(Button)
    private menuButton: Button | null = null;

    @property(Button)
    private pauseButton: Button | null = null;

    @property(Button)
    private backToTitleButton: Button | null = null;

    @property(Node)
    private pauseMenu: Node | null = null;

    @property(Node)
    private gameOverScreen: Node | null = null;

    @property(Node)
    private victoryScreen: Node | null = null;

    private isPaused: boolean = false;

    protected onLoad(): void {
        this.setupButtonEvents();
        this.hideAllScreens();
    }

    protected onDestroy(): void {
        this.cleanupButtonEvents();
    }

    private setupButtonEvents(): void {
        if (this.menuButton && this.menuButton.node && this.menuButton.node.isValid) {
            this.menuButton.node.on('click', this.onToggleMenu, this);
        }

        if (this.pauseButton && this.pauseButton.node && this.pauseButton.node.isValid) {
            this.pauseButton.node.on('click', this.onTogglePause, this);
        }

        if (this.backToTitleButton && this.backToTitleButton.node && this.backToTitleButton.node.isValid) {
            this.backToTitleButton.node.on('click', this.onBackToTitle, this);
        }
    }

    private cleanupButtonEvents(): void {
        if (this.menuButton && this.menuButton.node && this.menuButton.node.isValid) {
            this.menuButton.node.off('click', this.onToggleMenu, this);
        }

        if (this.pauseButton && this.pauseButton.node && this.pauseButton.node.isValid) {
            this.pauseButton.node.off('click', this.onTogglePause, this);
        }

        if (this.backToTitleButton && this.backToTitleButton.node && this.backToTitleButton.node.isValid) {
            this.backToTitleButton.node.off('click', this.onBackToTitle, this);
        }
    }

    private onToggleMenu(): void {
        console.log('Menu button clicked');
        
        if (this.pauseMenu) {
            const isActive = this.pauseMenu.active;
            this.pauseMenu.active = !isActive;
            
            if (!isActive) {
                this.pauseGame();
            } else {
                this.resumeGame();
            }
        }
    }

    private onTogglePause(): void {
        console.log('Pause button clicked');
        
        if (this.isPaused) {
            this.resumeGame();
        } else {
            this.pauseGame();
        }
    }

    private onBackToTitle(): void {
        console.log('Back to Title clicked');
        
        if (SceneManager.instance) {
            SceneManager.instance.loadStartScene();
        } else {
            director.loadScene('TitleScene');
        }
    }

    public pauseGame(): void {
        this.isPaused = true;
        director.pause();
        
        if (this.pauseMenu) {
            this.pauseMenu.active = true;
        }
    }

    public resumeGame(): void {
        this.isPaused = false;
        director.resume();
        
        if (this.pauseMenu) {
            this.pauseMenu.active = false;
        }
    }

    public showGameOver(): void {
        if (this.gameOverScreen) {
            this.gameOverScreen.active = true;
            this.pauseGame();
        }
    }

    public showVictory(): void {
        if (this.victoryScreen) {
            this.victoryScreen.active = true;
            this.pauseGame();
        }
    }

    public hideAllScreens(): void {
        if (this.pauseMenu) {
            this.pauseMenu.active = false;
        }
        
        if (this.gameOverScreen) {
            this.gameOverScreen.active = false;
        }
        
        if (this.victoryScreen) {
            this.victoryScreen.active = false;
        }
    }

    public isGamePaused(): boolean {
        return this.isPaused;
    }
}