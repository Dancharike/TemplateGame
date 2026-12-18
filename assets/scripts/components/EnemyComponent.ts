import {Component, component, field, Time, Vector3} from "@engine";

@component("EnemyComponent", "Enemy")
export class EnemyComponent extends Component
{
    // Highest spin speed, in degrees per second. Shown as a slider in the inspector.
    @field({type: "number", default: 60, min: 0, max: 360, slider: true, label: "Max Speed"})
    private _maxSpeed: number = 60;

    // How much each axis spins: 0 turns the axis off, 0.5 halves its speed.
    @field({type: "vector3", default: [1, 1, 1], step: 0.1, label: "Axes"})
    private _axes: Vector3 = new Vector3(1, 1, 1);

    private _rotationSpeed: Vector3 = Vector3.zero();

    protected override onCreate(): void
    {
        // A random speed for each axis, from -Max Speed to Max Speed, so copies don't spin in step.
        this._rotationSpeed = new Vector3(
            (Math.random() * 2 - 1) * this._maxSpeed * this._axes.x,
            (Math.random() * 2 - 1) * this._maxSpeed * this._axes.y,
            (Math.random() * 2 - 1) * this._maxSpeed * this._axes.z
        );
    }

    protected override onUpdate(): void
    {
        // Degrees per second times the frame time gives the turn for this frame.
        this.owner.transform.eulerAngles.x += this._rotationSpeed.x * Time.delta;
        this.owner.transform.eulerAngles.y += this._rotationSpeed.y * Time.delta;
        this.owner.transform.eulerAngles.z += this._rotationSpeed.z * Time.delta;
    }
}
