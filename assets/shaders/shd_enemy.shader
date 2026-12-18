{
    "schemaVersion": 4,
    "properties": [
        {
            "name": "color",
            "displayName": "Color",
            "type": "color",
            "binding": 2,
            "defaultValue": {
                "r": 1,
                "g": 0,
                "b": 0,
                "a": 1
            },
            "previewRole": "tint"
        },
        {
            "name": "glitch_color",
            "displayName": "Glitch Color",
            "binding": 2,
            "type": "color",
            "defaultValue": {
                "r": 1,
                "g": 1,
                "b": 1,
                "a": 1
            },
            "previewRole": "none"
        },
        {
            "name": "metallic",
            "displayName": "Metallic",
            "type": "float",
            "binding": 2,
            "defaultValue": 0,
            "previewRole": "none"
        },
        {
            "name": "roughness",
            "displayName": "Roughness",
            "type": "float",
            "binding": 2,
            "defaultValue": 0.6,
            "previewRole": "none"
        },
        {
            "name": "rim_power",
            "displayName": "Rim Power",
            "binding": 2,
            "type": "float",
            "defaultValue": 3.5,
            "previewRole": "none"
        },
        {
            "name": "rim_darken",
            "displayName": "Rim Darken",
            "binding": 2,
            "type": "float",
            "defaultValue": 0.8,
            "previewRole": "none"
        },
        {
            "name": "flash_amount",
            "displayName": "Flash Amount",
            "binding": 2,
            "type": "float",
            "defaultValue": 0,
            "previewRole": "none"
        },
        {
            "name": "glitch_speed",
            "displayName": "Glitch Speed",
            "binding": 2,
            "type": "float",
            "defaultValue": 6,
            "previewRole": "none"
        },
        {
            "name": "glitch_chance",
            "displayName": "Glitch Chance",
            "binding": 2,
            "type": "float",
            "defaultValue": 0.12,
            "previewRole": "none"
        },
        {
            "name": "glitch_jitter",
            "displayName": "Glitch Jitter",
            "binding": 2,
            "type": "float",
            "defaultValue": 0.04,
            "previewRole": "none"
        }
    ],
    "cullMode": "back",
    "depthWrite": true,
    "blendMode": "opaque",
    "geometry": "mesh"
}
