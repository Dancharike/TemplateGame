// Auto-generated — do not edit
import {Color} from "@engine";
import {MacrosMap} from "@engine/runtime";

export const GameMap = new MacrosMap("Game")
    .addMacros("SENSITIVITY", 0.1);

export const PlayerMap = new MacrosMap("Player")
    .addMacros("MOVE_SPEED", 5)
    .addMacros("PLAYER_RADIUS", 0.25);

export const Maps: MacrosMap[] = [GameMap, PlayerMap];

declare module "@engine/names"
{
    interface RegisteredMacros
    {
        readonly "SENSITIVITY": number;
        readonly "MOVE_SPEED": number;
        readonly "PLAYER_RADIUS": number;
    }
}