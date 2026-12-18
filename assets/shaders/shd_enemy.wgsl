// shd_enemy.wgsl

struct MaterialData
{
    color:         vec4<f32>,
    glitch_color:  vec4<f32>,
    metallic:      f32,
    roughness:     f32,
    rim_power:     f32,
    rim_darken:    f32,
    flash_amount:  f32,
    glitch_speed:  f32,
    glitch_chance: f32,
    glitch_jitter: f32,
}

struct VertexInput
{
    @location(0) position: vec3<f32>,
    @location(1) normal:   vec3<f32>,
    @location(2) uv:       vec2<f32>,
}

struct VertexOutput
{
    @builtin(position) clip_position: vec4<f32>,
    @location(0) uv:        vec2<f32>,
    @location(1) world_pos: vec3<f32>,
    @location(2) normal:    vec3<f32>,
}

// Bindings 3-14 are filled by the engine, which finds them by name and type.
// They hold the fog, lights, shadows, sky and frame data read by engine_lighting_pbr and engine_fog.
@group(0) @binding(0)  var<uniform>       model:               mat4x4<f32>;
@group(0) @binding(1)  var<uniform>       viewProj:            mat4x4<f32>;
@group(0) @binding(2)  var<uniform>       material:            MaterialData;
@group(0) @binding(3)  var<uniform>       fog:                 FogData;
@group(0) @binding(4)  var<storage, read> lights:              array<LightData>;
@group(0) @binding(5)  var<uniform>       light_meta:          LightMeta;
@group(0) @binding(6)  var                shadow_map:          texture_depth_2d_array;
@group(0) @binding(7)  var                shadow_map_sampler:  sampler_comparison;
@group(0) @binding(8)  var<uniform>       shadow_cascades:     ShadowCascades;
@group(0) @binding(9)  var                environment_map:     texture_cube<f32>;
@group(0) @binding(10) var                environment_sampler: sampler;
@group(0) @binding(11) var                shadow_atlas:        texture_depth_2d;
@group(0) @binding(12) var<storage, read> shadow_lights:       array<ShadowTile>;
@group(0) @binding(13) var                light_probes:        texture_3d<f32>;
@group(0) @binding(14) var<uniform>       frame:               FrameData;

// Cheap pseudo-random number in 0..1 made from any input number.
fn hash11(value: f32) -> f32
{
    var p = fract(value * 0.1031);
    p     = p * (p + 33.33);
    p     = p * (p + p);
    return fract(p);
}

// Returns 1 while a glitch is happening, otherwise 0.
// Time is cut into glitch_speed steps per second, and each step
// glitches with the probability glitch_chance.
fn glitch_active(seed_offset: f32) -> f32
{
    let time_step = floor(frame.time * material.glitch_speed);
    let seed      = hash11(time_step + seed_offset);
    return step(1.0 - material.glitch_chance, seed);
}

@vertex
fn vs_main(in: VertexInput) -> VertexOutput
{
    // During a glitch, push every vertex along its normal by a random amount.
    let glitch = glitch_active(0.0);
    let jitter = (hash11(frame.time * material.glitch_speed * 7.13) - 0.5) * material.glitch_jitter * glitch;
    let local  = in.position + in.normal * jitter;

    var out: VertexOutput;
    let world         = model * vec4<f32>(local, 1.0);
    out.clip_position = viewProj * world;
    out.uv            = in.uv;
    out.world_pos     = world.xyz;
    out.normal        = engine_world_normal(model, in.normal);
    return out;
}

@fragment
fn fs_main(in: VertexOutput) -> @location(0) vec4<f32>
{
    let normal   = normalize(in.normal);
    let view_dir = normalize(frame.camera_pos - in.world_pos);
    // Rim: close to 1 on edges that face away from the camera.
    let facing   = 1.0 - max(dot(normal, view_dir), 0.0);
    let rim      = pow(facing, material.rim_power);
    let glow_rim = pow(facing, material.rim_power + 1.0);
    let glitch   = glitch_active(4.21);

    // Base color: swap to the glitch color, flash to white, darken the edges.
    var albedo = mix(material.color.rgb, material.glitch_color.rgb, glitch);
    albedo     = mix(albedo, vec3<f32>(1.0), material.flash_amount);
    albedo     = mix(albedo, vec3<f32>(0.0), rim * material.rim_darken);

    // Describe the surface and let the engine light it like the built-in Lit shader.
    var surface: EngineSurface;
    surface.albedo    = albedo;
    surface.metallic  = material.metallic;
    surface.roughness = material.roughness;
    surface.normal    = normal;
    surface.occlusion = 1.0;

    // Glowing edges, brighter during a flash or a glitch.
    let emission = material.color.rgb * glow_rim * mix(1.0, 3.0, material.flash_amount) * mix(1.0, 2.0, glitch);
    let color    = engine_lighting_pbr(in.world_pos, surface) + emission;
    return vec4<f32>(engine_fog(color, in.world_pos), material.color.a);
}
