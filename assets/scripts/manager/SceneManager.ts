import { _decorator, Component, director, Node, Button, Label, ProgressBar, find } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('SceneManager')
export class SceneManager extends Component {
    private static _instance: SceneManager | null = null;

    public static get instance(): SceneManager | null {
        return SceneManager._instance;
    }

    @property
    private startSceneName: string = 'TitleScene';

    @property
    private gameSceneName: string = 'GameScene';

    @property
    private loadSceneName: string = 'LoadScene';

    @property(Node)
    private loadScreen: Node | null = null;

    @property(ProgressBar)
    private loadProgressBar: ProgressBar | null = null;

    @property(Label)
    private loadPercentageLabel: Label | null = null;

    protected onLoad(): void {
        if (SceneManager._instance && SceneManager._instance !== this) {
            this.destroy();
            return;
        }
        SceneManager._instance = this;
        director.addPersistRootNode(this.node);
    }

    public loadStartScene(): void {
        this.loadScene(this.startSceneName);
    }

    public loadGameScene(): void {
        this.loadScene(this.gameSceneName);
    }

    public loadGameSceneWithLoading(): void {
        if (this.loadScreen) {
            this.loadScreen.active = true;
        }

        this.loadSceneAsync(this.gameSceneName, 
            (progress: number) => {
                if (this.loadProgressBar) {
                    this.loadProgressBar.progress = progress;
                }
                if (this.loadPercentageLabel) {
                    this.loadPercentageLabel.string = `${Math.floor(progress * 100)}%`;
                }
            },
            () => {
                if (this.loadScreen) {
                    this.loadScreen.active = false;
                }
            }
        );
    }

    public loadScene(sceneName: string): void {
        director.loadScene(sceneName);
    }

    public loadSceneAsync(sceneName: string, onProgress?: (progress: number) => void, onComplete?: () => void): void {
        director.preloadScene(sceneName, (completedCount, totalCount, item) => {
            if (onProgress) {
                onProgress(completedCount / totalCount);
            }
        }, () => {
            director.loadScene(sceneName, onComplete);
        });
    }

    public reloadCurrentScene(): void {
        const currentScene = director.getScene();
        if (currentScene) {
            director.loadScene(currentScene.name);
        }
    }

    public goToTitleScreen(): void {
        this.loadStartScene();
    }

    public getCurrentSceneName(): string | null {
        const scene = director.getScene();
        return scene ? scene.name : null;
    }

    public isInGameScene(): boolean {
        const currentScene = this.getCurrentSceneName();
        return currentScene === this.gameSceneName;
    }

    public isInTitleScene(): boolean {
        const currentScene = this.getCurrentSceneName();
        return currentScene === this.startSceneName;
    }
}