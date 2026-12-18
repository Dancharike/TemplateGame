// Auto-generated — do not edit
import {InputAction, InputActionMap} from "@engine";

export const GameMap = new InputActionMap("Game")
    .addAction(new InputAction("toggle_console").addBinding("Backquote"));

export const PlayerMap = new InputActionMap("Player")
    .addAction(new InputAction("jump").addBinding("Space"))
    .addAction(new InputAction("crouch").addBinding("Ctrl"))
    .addAction(new InputAction("move_horizontal").addAxis("A", "D"))
    .addAction(new InputAction("move_vertical").addAxis("S", "W"))
    .addAction(new InputAction("look_horizontal").addBinding("MouseDeltaX"))
    .addAction(new InputAction("look_vertical").addBinding("MouseDeltaY"));

export const Maps: InputActionMap[] = [GameMap, PlayerMap];

declare module "@engine/names"
{
    interface RegisteredInputMaps
    {
        readonly "Game": true;
        readonly "Player": true;
    }
    interface RegisteredButtonActions
    {
        readonly "toggle_console": true;
        readonly "jump": true;
        readonly "crouch": true;
    }
    interface RegisteredAxisActions
    {
        readonly "move_horizontal": true;
        readonly "move_vertical": true;
        readonly "look_horizontal": true;
        readonly "look_vertical": true;
    }
}