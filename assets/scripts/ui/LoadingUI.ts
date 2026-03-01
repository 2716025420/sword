import { _decorator, Component, Node, Label, ProgressBar, director, find } from 'cc';
const { ccclass, property } = _decorator;

import { SceneManager } from '../manager/SceneManager';

@ccclass('LoadingUI')
export class LoadingUI extends Component {
    @property(Label)
    private loadingText: Label | null = null;

    @property(ProgressBar)
    private progressBar: ProgressBar | null = null;

    @property(Label)
    private percentageLabel: Label | null = null;

    @property
    private loadingDotsInterval: number = 500;

    @property
    private autoTransitionDelay: number = 2000;

    private loadingDots: string = '';
    private loadingTimer: number = 0;
    private autoTransitionTimer: number = 0;
    private isAutoTransition: boolean = true;

    protected onLoad(): void {
        this.startLoadingAnimation();
    }

    protected update(dt: number): void {
        this.updateLoadingAnimation(dt);
        this.updateAutoTransition(dt);
    }

    protected onDestroy(): void {
        this.stopLoadingAnimation();
    }

    private startLoadingAnimation(): void {
        this.loadingDots = '';
        this.loadingTimer = 0;
        this.autoTransitionTimer = 0;
        
        if (this.loadingText) {
            this.loadingText.string = 'LOADING' + this.loadingDots;
        }

        if (this.progressBar) {
            this.progressBar.progress = 0;
        }

        if (this.percentageLabel) {
            this.percentageLabel.string = '0%';
        }
    }

    private updateLoadingAnimation(dt: number): void {
        this.loadingTimer += dt * 1000;
        
        if (this.loadingTimer >= this.loadingDotsInterval) {
            this.loadingTimer = 0;
            
            if (this.loadingDots.length >= 3) {
                this.loadingDots = '';
            } else {
                this.loadingDots += '.';
            }
            
            if (this.loadingText) {
                this.loadingText.string = 'LOADING' + this.loadingDots;
            }
        }

        const progress = this.calculateProgress();
        if (this.progressBar) {
            this.progressBar.progress = progress;
        }
        
        if (this.percentageLabel) {
            this.percentageLabel.string = `${Math.floor(progress * 100)}%`;
        }
    }

    private updateAutoTransition(dt: number): void {
        if (!this.isAutoTransition) {
            return;
        }

        this.autoTransitionTimer += dt * 1000;
        
        if (this.autoTransitionTimer >= this.autoTransitionDelay) {
            this.completeLoading();
        }
    }

    private calculateProgress(): number {
        const maxTime = this.autoTransitionDelay;
        return Math.min(this.autoTransitionTimer / maxTime, 1.0);
    }

    private stopLoadingAnimation(): void {
        this.loadingDots = '';
    }

    public setProgress(progress: number): void {
        if (this.progressBar) {
            this.progressBar.progress = progress;
        }
        
        if (this.percentageLabel) {
            this.percentageLabel.string = `${Math.floor(progress * 100)}%`;
        }

        if (progress >= 1.0) {
            this.completeLoading();
        }
    }

    public completeLoading(): void {
        console.log('Loading complete, transitioning to game...');
        
        if (SceneManager.instance) {
            SceneManager.instance.loadGameScene();
        } else {
            director.loadScene('GameScene');
        }
    }

    public setAutoTransition(enabled: boolean): void {
        this.isAutoTransition = enabled;
    }

    public setAutoTransitionDelay(delay: number): void {
        this.autoTransitionDelay = delay;
    }

    public getCurrentProgress(): number {
        return this.calculateProgress();
    }
}