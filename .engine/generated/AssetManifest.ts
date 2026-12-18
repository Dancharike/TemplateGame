// Auto-generated — do not edit
import type {IAssetData, ISceneData} from "@engine/runtime";
import scene0 from "../../assets/scenes/scn_enemy.scene";
import scene1 from "../../assets/scenes/scn_load.scene";
import scene2 from "../../assets/scenes/scn_main.scene";
import scene3 from "../../assets/scenes/scn_player.scene";

const assetManifest: IAssetData = {
    "textures": [
        {
            "uuid": "46ae30a6-4613-4494-adb7-e3865abd169f",
            "name": "sun",
            "path": "assets/textures/celestial/sun.png"
        },
        {
            "uuid": "8ac77fc1-f12f-4782-b8f0-910fb1c302bb",
            "name": "tex_sky_nx",
            "path": "assets/textures/skybox/tex_sky_nx.png"
        },
        {
            "uuid": "c109d292-181a-4e4e-8b06-4a574ba9c86b",
            "name": "tex_sky_ny",
            "path": "assets/textures/skybox/tex_sky_ny.png"
        },
        {
            "uuid": "893b0ae2-2d4b-47a3-bf51-00d293a34d78",
            "name": "tex_sky_nz",
            "path": "assets/textures/skybox/tex_sky_nz.png"
        },
        {
            "uuid": "4338571b-3267-4ebc-b3d9-ea4984387e7b",
            "name": "tex_sky_px",
            "path": "assets/textures/skybox/tex_sky_px.png"
        },
        {
            "uuid": "21999d61-d19e-414e-85d3-addd3ab1e47e",
            "name": "tex_sky_py",
            "path": "assets/textures/skybox/tex_sky_py.png"
        },
        {
            "uuid": "49ad3bdb-c679-4ab8-8eca-51226e9db45c",
            "name": "tex_sky_pz",
            "path": "assets/textures/skybox/tex_sky_pz.png"
        }
    ],
    "skyboxes": [
        {
            "uuid": "9a820ac9-02b2-40b4-ac53-5afde4583a91",
            "name": "sky_day",
            "path": "assets/skyboxes/sky_day.skybox"
        }
    ],
    "sprites": [
        {
            "uuid": "121171d4-5eec-4221-a6a8-4b786d081d59",
            "name": "spr_sun",
            "path": "assets/sprites/spr_sun.sprite"
        }
    ],
    "audio": [],
    "fonts": [],
    "models": [],
    "materials": [
        {
            "uuid": "319cd29e-a785-4438-8797-40ae9e153a3a",
            "name": "mat_celestial",
            "path": "assets/materials/mat_celestial.material"
        },
        {
            "uuid": "f56174f9-9228-4e95-ab9a-856b06a1a902",
            "name": "mat_enemy",
            "path": "assets/materials/mat_enemy.material"
        },
        {
            "uuid": "6dd9e089-8b42-4e81-9696-80733895ded9",
            "name": "mat_primitive",
            "path": "assets/materials/mat_primitive.material"
        },
        {
            "uuid": "7cf1ca52-beb9-47b7-9e6f-6fd99aeff835",
            "name": "mat_wire",
            "path": "assets/materials/mat_wire.material"
        }
    ],
    "shaders": [
        {
            "uuid": "21365714-8cd3-451a-b875-51b0254e00ba",
            "name": "shd_celestial",
            "path": "assets/shaders/shd_celestial.shader"
        },
        {
            "uuid": "e7312980-86ef-48fa-a443-345ca363f0a8",
            "name": "shd_enemy",
            "path": "assets/shaders/shd_enemy.shader"
        }
    ],
    "particles": [],
    "animations": [],
    "scenes": [
        {
            "uuid": "aa17600e-23a2-4603-be30-93ad2bd2c1ba",
            "name": "scn_enemy",
            "path": "assets/scenes/scn_enemy.scene"
        },
        {
            "uuid": "fb0bb674-0717-474e-8c3d-ad3b0c266e3c",
            "name": "scn_load",
            "path": "assets/scenes/scn_load.scene"
        },
        {
            "uuid": "a83e77fe-f797-449f-b365-bfad578f79a9",
            "name": "scn_main",
            "path": "assets/scenes/scn_main.scene"
        },
        {
            "uuid": "6ea1cb96-9ec1-431c-9a3a-40aa344e9a13",
            "name": "scn_player",
            "path": "assets/scenes/scn_player.scene"
        }
    ],
    "scripts": [
        {
            "uuid": "524e3b1f-f76a-4872-91bf-d3c8d64516c8",
            "name": "ConsoleComponent",
            "path": "assets/scripts/components/ConsoleComponent.ts"
        },
        {
            "uuid": "7b7cbff8-16e2-4979-8d7b-991e89c5995b",
            "name": "EnemyComponent",
            "path": "assets/scripts/components/EnemyComponent.ts"
        },
        {
            "uuid": "56999b81-fbad-4774-bd92-4ab14a8a604d",
            "name": "MoveComponent",
            "path": "assets/scripts/components/MoveComponent.ts"
        },
        {
            "uuid": "a31af155-d0a2-42e8-bacc-f44dd63adf99",
            "name": "PlayerObject",
            "path": "assets/scripts/objects/PlayerObject.ts"
        },
        {
            "uuid": "2dd179b3-7f71-4c57-9b50-933e607e1211",
            "name": "ConsoleSettings",
            "path": "assets/scripts/settings/ConsoleSettings.ts"
        }
    ]
};

export default assetManifest;

export const sceneData: Readonly<Record<string, ISceneData>> = {
    "aa17600e-23a2-4603-be30-93ad2bd2c1ba": scene0,
    "fb0bb674-0717-474e-8c3d-ad3b0c266e3c": scene1,
    "a83e77fe-f797-449f-b365-bfad578f79a9": scene2,
    "6ea1cb96-9ec1-431c-9a3a-40aa344e9a13": scene3,
};

declare module "@engine/names"
{
    interface RegisteredAssets
    {
    texture: {
        "sun": true;
        "tex_sky_nx": true;
        "tex_sky_ny": true;
        "tex_sky_nz": true;
        "tex_sky_px": true;
        "tex_sky_py": true;
        "tex_sky_pz": true;
    };
    skybox: {
        "sky_day": true;
    };
    sprite: {
        "spr_sun": true;
    };
    material: {
        "mat_celestial": true;
        "mat_enemy": true;
        "mat_primitive": true;
        "mat_wire": true;
    };
    scene: {
        "scn_enemy": true;
        "scn_load": true;
        "scn_main": true;
        "scn_player": true;
    };
    }
}
