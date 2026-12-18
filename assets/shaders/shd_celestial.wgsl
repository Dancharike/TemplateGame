// shd_celestial.wgsl

struct MaterialData
{
    color:   vec4<f32>,
    opacity: f32,
}

struct VertexInput
{
    @location(0) position: vec3<f32>,
    @location(1) uv:       vec2<f32>,
}

struct VertexOutput
{
    @builtin(position) clip_position: vec4<f32>,
    @location(0) uv: vec2<f32>,
}

@group(0) @binding(0) var<uniform> model:     mat4x4<f32>;
@group(0) @binding(1) var<uniform> viewProj:  mat4x4<f32>;
@group(0) @binding(2) var<uniform> view:      mat4x4<f32>;
@group(0) @binding(3) var<uniform> material:  MaterialData;
@group(0) @binding(4) var          t_diffuse: texture_2d<f32>;
@group(0) @binding(5) var          s_diffuse: sampler;

@vertex
fn vs_main(in: VertexInput) -> VertexOutput
{
    let center  = vec3<f32>(model[3][0], model[3][1], model[3][2]);
    let scale_x = length(vec3<f32>(model[0][0], model[1][0], model[2][0]));
    let scale_y = length(vec3<f32>(model[0][1], model[1][1], model[2][1]));
    let right   = vec3<f32>(view[0][0], view[1][0], view[2][0]);
    let up      = vec3<f32>(view[0][1], view[1][1], view[2][1]);
    let world   = center + right * in.position.x * scale_x + up * in.position.y * scale_y;

    var out: VertexOutput;
    out.clip_position = viewProj * vec4<f32>(world, 1.0);
    out.uv = in.uv;
    return out;
}

@fragment
fn fs_main(in: VertexOutput) -> @location(0) vec4<f32>
{
    let texel = textureSample(t_diffuse, s_diffuse, in.uv);
    return vec4<f32>(texel.rgb * material.color.rgb, texel.a * material.color.a * material.opacity);
}
