{
    "schemaVersion": 4,
    "properties": [
        {
            "name": "color",
            "displayName": "Color",
            "type": "color",
            "binding": 3,
            "defaultValue": {
                "r": 1,
                "g": 1,
                "b": 1,
                "a": 1
            },
            "previewRole": "tint"
        },
        {
            "name": "opacity",
            "displayName": "Opacity",
            "type": "float",
            "binding": 3,
            "defaultValue": 1,
            "previewRole": "opacity"
        },
        {
            "name": "t_diffuse",
            "displayName": "Texture",
            "type": "texture",
            "binding": 4,
            "defaultValue": null,
            "previewRole": "mainTexture"
        },
        {
            "name": "s_diffuse",
            "displayName": "Sampler",
            "type": "sampler",
            "binding": 5,
            "defaultValue": null,
            "previewRole": "none"
        }
    ],
    "cullMode": "none",
    "depthWrite": false,
    "blendMode": "alpha",
    "geometry": "sprite"
}
