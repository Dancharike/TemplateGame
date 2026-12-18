import {Component, component, Time, Vector3} from "@engine";

@component("EnemyComponent", "Enemy")
export class EnemyComponent extends Component
{
    private _rotationSpeed: Vector3 = Vector3.zero();

    protected override onCreate(): void
    {
        this._rotationSpeed = new Vector3(
            (Math.random() - 0.5) * 120,
            (Math.random() - 0.5) * 120,
            (Math.random() - 0.5) * 120
        );
    }

    protected override onUpdate(): void
    {
        this.owner.transform.eulerAngles.x += this._rotationSpeed.x * Time.delta;
        this.owner.transform.eulerAngles.y += this._rotationSpeed.y * Time.delta;
        this.owner.transform.eulerAngles.z += this._rotationSpeed.z * Time.delta;
    }
}
