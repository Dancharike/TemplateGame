import {Component, component, Collider, Collision, Cursor, Debug, GameMath, Input, Macros, Quaternion, Time, Vector3} from "@engine";

@component("MoveComponent", "Move")
export class MoveComponent extends Component
{
    // Where the camera looks, in degrees: yaw turns left and right, pitch up and down.
    private _yaw: number = 0;
    private _pitch: number = 0;
    // True while the mouse cursor is locked to the game window.
    private _locked: boolean = false;

    private _sensitivity: number = 0;
    private _moveSpeed: number = 0;
    private _radius: number = 0;

    // Unsubscribes from cursor lock changes; called in onDestroy.
    private _offLockChanged: (() => void) | null = null;
    private readonly _onClick = (): void => this.lockCursor();

    protected override onCreate(): void
    {
        // If the object has a collider, put it on the Player collision layer.
        const collider = this.owner.components.getByType(Collider);
        if(collider)
        {
            const layer = Collision.getLayer("Player");
            if(layer) {collider.applyLayer(layer);}
        }

        // A click locks the cursor; remember when it gets locked or freed.
        document.addEventListener("click", this._onClick);
        this._offLockChanged = Cursor.onLockChanged(locked => {this._locked = locked;});

        // Read the tuning values once instead of every frame.
        this._sensitivity = Macros.number("SENSITIVITY");
        this._moveSpeed = Macros.number("MOVE_SPEED");
        this._radius = Macros.number("PLAYER_RADIUS");

        // Start looking where the object is turned in the scene.
        const forward = this.owner.transform.forward;
        this._yaw = GameMath.radToDeg(Math.atan2(forward.x, forward.z));
        this._pitch = GameMath.radToDeg(Math.asin(GameMath.clamp(forward.y, -1, 1)));
    }

    protected override onUpdate(): void
    {
        // Control only while the cursor is locked and the console is closed.
        const canMove = this._locked && !Debug.isConsoleOpen;

        // The mouse turns the camera; pitch stops short of straight up and down.
        if(canMove)
        {
            this._yaw -= Input.getAxis("look_horizontal") * this._sensitivity;
            this._pitch -= Input.getAxis("look_vertical") * this._sensitivity;
            this._pitch = GameMath.clamp(this._pitch, -89, 89);
        }

        const yawRad = GameMath.degToRad(this._yaw);
        const pitchRad = GameMath.degToRad(this._pitch);

        // Direction the camera looks in.
        const lookDir = {
            x: Math.cos(pitchRad) * Math.sin(yawRad),
            y: Math.sin(pitchRad),
            z: Math.cos(pitchRad) * Math.cos(yawRad),
        };

        // Forward and right on the ground, so looking up or down doesn't change the speed.
        const forwardX = Math.sin(yawRad);
        const forwardZ = Math.cos(yawRad);
        const rightX = Math.cos(yawRad);
        const rightZ = -Math.sin(yawRad);

        // Keys give the move direction, scaled by the speed in units per second.
        const h = canMove ? -Input.getAxis("move_horizontal") : 0;
        const v = canMove ? Input.getAxis("move_vertical") : 0;

        const moveX = (forwardX * v + rightX * h) * this._moveSpeed;
        const moveZ = (forwardZ * v + rightZ * h) * this._moveSpeed;

        // Space flies up, Ctrl flies down.
        let moveY = 0;
        if(canMove && Input.isActionPressed("jump"))   {moveY += this._moveSpeed;}
        if(canMove && Input.isActionPressed("crouch")) {moveY -= this._moveSpeed;}

        // Move a sphere of the player's radius and slide it along colliders instead of passing through.
        const transform = this.owner.transform;
        const pos = transform.getWorldPosition();
        const resolved = Collision.moveAndSlide(
            new Vector3(pos.x, pos.y, pos.z),
            this._radius,
            new Vector3(moveX, moveY, moveZ),
            Time.delta,
            Collision.allLayers()
        );

        // Apply the new position and turn the camera.
        transform.setWorldPosition(resolved.x, resolved.y, resolved.z);
        transform.rotation = Quaternion.lookRotation(new Vector3(lookDir.x, lookDir.y, lookDir.z));
    }

    protected override onDestroy(): void
    {
        // Remove the listeners so nothing is left behind when the object goes away.
        document.removeEventListener("click", this._onClick);
        this._offLockChanged?.();
    }

    private lockCursor(): void
    {
        if(Debug.isConsoleOpen) {return;}

        Cursor.lock();
    }
}
