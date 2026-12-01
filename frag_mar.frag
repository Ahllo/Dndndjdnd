#pragma header

uniform float uTime;

void main()
{
    vec2 uv = openfl_TextureCoordv;

    float wave1 = sin(uv.y * 18.0 + uTime * 2.5);
    float wave2 = sin(uv.y * 32.0 - uTime * 1.8);

    float wave3 = sin(uv.x * 0.1 + uTime * 2.0);
    float wave4 = cos(uv.x * 2.0 - uTime * 2.2);

    uv.x += wave1 * 0.03 + wave2 * 0.005;
    uv.y += wave3 * 0.040 + wave4 * 0.004;

    uv.x += sin((uv.x + uv.y) * 20.0 + uTime * 2.0) * 0.004;
    uv.y += cos((uv.x - uv.y) * 18.0 + uTime * 2.5) * 0.004;

    gl_FragColor = flixel_texture2D(bitmap, uv);
}