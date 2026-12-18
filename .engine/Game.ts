import {Graphics, GameEvent, DebugEvent, UI} from "@engine";
import {BaseGame, BaseGameSetup, GraphicsSettingsLoader, describeThrown, type IAssetData, type IAutoloadEntry, type IPipelineVariantData, type ISceneData} from "@engine/runtime";
import "./generated/ShaderRegistration";
import * as InputMaps  from "./generated/InputActions";
import * as MacrosMaps from "./generated/MacrosVariables";
import * as CollisionLayers from "./generated/CollisionLayers";
import manifest, {sceneData} from "./generated/AssetManifest";
import pipelineVariants from "./generated/PipelineVariants.json";

export class Game extends BaseGame
{
    protected override get assetManifest(): IAssetData {return manifest as IAssetData;}
    protected override get sceneData(): Readonly<Record<string, ISceneData>> {return sceneData;}
    protected override get startScene(): string {return "a83e77fe-f797-449f-b365-bfad578f79a9";}
    protected override get autoloads(): readonly IAutoloadEntry[] {return [{"name":"scn_load","scene":"fb0bb674-0717-474e-8c3d-ad3b0c266e3c"}];}
    public override get storageId(): string {return "2796ceaf-77b0-4209-bc5d-35a987e84118";}
    public override get pipelineVariants(): readonly IPipelineVariantData[] {return pipelineVariants as IPipelineVariantData[];}
    protected override get assetBaseUrl(): string
    {
        const base = new URL(".", document.baseURI).href;
        return base.endsWith("/") ? base.slice(0, -1) : base;
    }

    protected override async onInitialize(): Promise<void>
    {
        document.title = "TemplateGame";
        BaseGameSetup.registerInputMaps(...InputMaps.Maps);
        BaseGameSetup.registerMacrosMaps(...MacrosMaps.Maps);
        BaseGameSetup.registerCollisionLayers(CollisionLayers.Layers);
        BaseGameSetup.registerAudioBuses([{"name":"Master","parent":"","volume":1,"muted":false,"rememberVolume":true,"filter":"None","cutoff":1000},{"name":"Music","parent":"Master","volume":1,"muted":false,"rememberVolume":true,"filter":"None","cutoff":1000},{"name":"SFX","parent":"Master","volume":1,"muted":false,"rememberVolume":true,"filter":"None","cutoff":1000}]);

        Graphics.renderResolution = null;
        UI.scaleMode = "DPI";
        UI.referenceResolution = {width: 1920, height: 1080};
        UI.scale = 1;
        GraphicsSettingsLoader.apply({"antiAliasing":"None","shadows":{"bias":1,"normalBias":1,"fade":0.1,"maxShadowedLights":4,"lightShadowDistance":50,"cascades":{"near":6,"mid":16,"far":45}},"bloom":{"enabled":true,"threshold":0.85,"intensity":0.6,"scatter":0.7,"quality":"High"},"tonemapping":"None","exposure":1,"shadowQuality":"High","environmentQuality":"Medium"});

        const debugBridge = window.__engineDebugBridge;
        if(debugBridge)
        {
            GameEvent.on(DebugEvent, e => debugBridge.log(e.message, e.level, e.category), true);
            window.addEventListener("error", e => debugBridge.log(`Uncaught error: ${describeThrown(e.error ?? e.message)}`, "error", "Game"));
            window.addEventListener("unhandledrejection", e => debugBridge.log(`Unhandled promise rejection: ${describeThrown(e.reason)}`, "error", "Game"));
        }
    }
}
declare module "@engine/names"
{
    interface RegisteredAudioBuses
    {
        readonly "Master": true;
        readonly "Music": true;
        readonly "SFX": true;
    }
}
