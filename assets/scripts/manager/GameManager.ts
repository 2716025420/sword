import { _decorator, Component } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('GameManager')
export class GameManager extends Component {
    private static _instance: GameManager | null = null;

    public static get instance(): GameManager | null {
        return GameManager._instance;
    }

    @property
    private _score: number = 0;

    @property
    private _lives: number = 3;

    @property
    private _level: number = 1;

    protected onLoad(): void {
        if (GameManager._instance && GameManager._instance !== this) {
            this.destroy();
            return;
        }
        GameManager._instance = this;
    }

    public get score(): number {
        return this._score;
    }

    public addScore(points: number): void {
        this._score += points;
        this.emitScoreChanged();
    }

    public resetScore(): void {
        this._score = 0;
        this.emitScoreChanged();
    }

    public get lives(): number {
        return this._lives;
    }

    public loseLife(): void {
        this._lives--;
        this.emitLivesChanged();
        if (this._lives <= 0) {
            this.gameOver();
        }
    }

    public addLife(): void {
        this._lives++;
        this.emitLivesChanged();
    }

    public get level(): number {
        return this._level;
    }

    public nextLevel(): void {
        this._level++;
        this.emitLevelChanged();
    }

    public resetGame(): void {
        this._score = 0;
        this._lives = 3;
        this._level = 1;
        this.emitScoreChanged();
        this.emitLivesChanged();
        this.emitLevelChanged();
    }

    private gameOver(): void {
        console.log('Game Over! Final Score:', this._score);
    }

    private emitScoreChanged(): void {
        this.node.emit('score-changed', this._score);
    }

    private emitLivesChanged(): void {
        this.node.emit('lives-changed', this._lives);
    }

    private emitLevelChanged(): void {
        this.node.emit('level-changed', this._level);
    }
}