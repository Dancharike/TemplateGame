// Auto-generated — do not edit
import {CollisionLayerMap} from "@engine/runtime";

export const Layers = new CollisionLayerMap("Game")
    .addLayer("Static", ["Dynamic"])
    .addLayer("Dynamic", ["Static"])
    .addLayer("Player", ["Static", "Dynamic"])
    .build();

declare module "@engine/names"
{
    interface RegisteredCollisionLayers
    {
        readonly "Static": true;
        readonly "Dynamic": true;
        readonly "Player": true;
    }
}