// Auto-generated — do not edit
import {ShaderRegistry, buildShaderDescriptor} from "@engine/runtime";
import shaderWgsl0 from "../../assets/shaders/shd_celestial.wgsl";
import shaderWgsl1 from "../../assets/shaders/shd_enemy.wgsl";

const shaderData0 = {"schemaVersion":4,"properties":[{"name":"color","displayName":"Color","type":"color","binding":3,"defaultValue":{"r":1,"g":1,"b":1,"a":1},"previewRole":"tint"},{"name":"opacity","displayName":"Opacity","type":"float","binding":3,"defaultValue":1,"previewRole":"opacity"},{"name":"t_diffuse","displayName":"Texture","type":"texture","binding":4,"defaultValue":null,"previewRole":"mainTexture"},{"name":"s_diffuse","displayName":"Sampler","type":"sampler","binding":5,"defaultValue":null,"previewRole":"none"}],"cullMode":"none","depthWrite":false,"blendMode":"alpha","geometry":"sprite"};
try {ShaderRegistry.register(buildShaderDescriptor("shd_celestial", shaderData0 as any, shaderWgsl0));}
catch(e) {console.error(e);}
ShaderRegistry.registerAlias("21365714-8cd3-451a-b875-51b0254e00ba", "shd_celestial");
const shaderData1 = {"schemaVersion":4,"properties":[{"name":"color","displayName":"Color","type":"color","binding":2,"defaultValue":{"r":1,"g":0,"b":0,"a":1},"previewRole":"tint"},{"name":"glitch_color","displayName":"Glitch Color","binding":2,"type":"color","defaultValue":{"r":1,"g":1,"b":1,"a":1},"previewRole":"none"},{"name":"metallic","displayName":"Metallic","type":"float","binding":2,"defaultValue":0,"previewRole":"none"},{"name":"roughness","displayName":"Roughness","type":"float","binding":2,"defaultValue":0.6,"previewRole":"none"},{"name":"rim_power","displayName":"Rim Power","binding":2,"type":"float","defaultValue":3.5,"previewRole":"none"},{"name":"rim_darken","displayName":"Rim Darken","binding":2,"type":"float","defaultValue":0.8,"previewRole":"none"},{"name":"flash_amount","displayName":"Flash Amount","binding":2,"type":"float","defaultValue":0,"previewRole":"none"},{"name":"glitch_speed","displayName":"Glitch Speed","binding":2,"type":"float","defaultValue":6,"previewRole":"none"},{"name":"glitch_chance","displayName":"Glitch Chance","binding":2,"type":"float","defaultValue":0.12,"previewRole":"none"},{"name":"glitch_jitter","displayName":"Glitch Jitter","binding":2,"type":"float","defaultValue":0.04,"previewRole":"none"}],"cullMode":"back","depthWrite":true,"blendMode":"opaque","geometry":"mesh"};
try {ShaderRegistry.register(buildShaderDescriptor("shd_enemy", shaderData1 as any, shaderWgsl1));}
catch(e) {console.error(e);}
ShaderRegistry.registerAlias("e7312980-86ef-48fa-a443-345ca363f0a8", "shd_enemy");

declare module "@engine/names"
{
    interface RegisteredShaders
    {
        readonly "shd_celestial": true;
        readonly "shd_enemy": true;
    }
}