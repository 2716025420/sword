import { _decorator, Component, Node, Label } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('UIManager')
export class UIManager extends Component {
    @property(Label)
    private scoreLabel: Label | null = null;

    @property(Label)
    private livesLabel: Label | null = null;

    @property(Label)
    private levelLabel: Label | null = null;

    @property(Node)
    private gameOverPanel: Node | null = null;

    @property(Node)
    private pausePanel: Node | null = null;

    private _gameManager: any = null;

    protected onLoad(): void {
        this._gameManager = this.node.scene.getComponentInChildren('GameManager');
        if (this._gameManager) {
            this._gameManager.node.on('score-changed', this.updateScore, this);
            this._gameManager.node.on('lives-changed', this.updateLives, this);
            this._gameManager.node.on('level-changed', this.updateLevel, this);
        }

        this.updateScore(0);
        this.updateLives(3);
        this.updateLevel(1);
    }

    protected onDestroy(): void {
        if (this._gameManager) {
            this._gameManager.node.off('score-changed', this.updateScore, this);
            this._gameManager.node.off('lives-changed', this.updateLives, this);
            this._gameManager.node.off('level-changed', this.updateLevel, this);
        }
    }

    private updateScore(score: number): void {
        if (this.scoreLabel) {
            this.scoreLabel.string = `Score: ${score}`;
        }
    }

    private updateLives(lives: number): void {
        if (this.livesLabel) {
            this.livesLabel.string = `Lives: ${lives}`;
        }
    }

    private updateLevel(level: number): void {
        if (this.levelLabel) {
            this.levelLabel.string = `Level: ${level}`;
        }
    }

    public showGameOver(): void {
        if (this.gameOverPanel) {
            this.gameOverPanel.active = true;
        }
    }

    public hideGameOver(): void {
        if (this.gameOverPanel) {
            this.gameOverPanel.active = false;
        }
    }

    public showPauseMenu(): void {
        if (this.pausePanel) {
            this.pausePanel.active = true;
        }
    }

    public hidePauseMenu(): void {
        if (this.pausePanel) {
            this.pausePanel.active = false;
        }
    }
}