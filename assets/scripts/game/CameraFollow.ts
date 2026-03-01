import { _decorator, Component, Node, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('CameraFollow')
export class CameraFollow extends Component {
    @property(Node)
    private target: Node | null = null;

    @property
    private smoothSpeed: number = 5;

    @property
    private offset: Vec3 = new Vec3(0, 0, 10);

    @property
    private boundsEnabled: boolean = false;

    @property
    private minBounds: Vec3 = new Vec3(-1000, -1000, 0);

    @property
    private maxBounds: Vec3 = new Vec3(1000, 1000, 0);

    protected update(dt: number): void {
        if (!this.target) {
            return;
        }

        const targetPosition = this.target.position.clone();
        targetPosition.add(this.offset);

        if (this.boundsEnabled) {
            targetPosition.x = Math.max(this.minBounds.x, Math.min(this.maxBounds.x, targetPosition.x));
            targetPosition.y = Math.max(this.minBounds.y, Math.min(this.maxBounds.y, targetPosition.y));
            targetPosition.z = Math.max(this.minBounds.z, Math.min(this.maxBounds.z, targetPosition.z));
        }

        const currentPosition = this.node.position;
        const smoothedPosition = new Vec3(
            currentPosition.x + (targetPosition.x - currentPosition.x) * this.smoothSpeed * dt,
            currentPosition.y + (targetPosition.y - currentPosition.y) * this.smoothSpeed * dt,
            currentPosition.z + (targetPosition.z - currentPosition.z) * this.smoothSpeed * dt
        );

        this.node.setPosition(smoothedPosition);
    }

    public setTarget(target: Node): void {
        this.target = target;
    }

    public getTarget(): Node | null {
        return this.target;
    }
}