import "./generated/ScriptRegistration";
import "./generated/ComponentRegistration";
import {Engine} from "@engine/runtime";
import {Game} from "./Game";

window.onload = async () =>
{
    const canvas = document.getElementById("viewport") as HTMLCanvasElement;
    const gameArea = document.getElementById("gameArea") as HTMLDivElement;
    if(!canvas || !gameArea) {console.error("Missing canvas or gameArea"); return;}

    const game = new Game();
    const engine = await Engine.create(canvas, gameArea, game);
    await engine.start();
};
