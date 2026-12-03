#version 430 core
in vec2 vUv;
uniform sampler2D uAlbedo;
uniform sampler2D uNormal;
uniform sampler2D uDepth;
uniform int uMode; // 0 albedo, 1 normal, 2 depth
uniform float uNear;
uniform float uFar;
out vec4 fragColor;

float linearize(float z) {
  float zndc = z * 2.0 - 1.0;
  return (2.0 * uNear * uFar) / (uFar + uNear - zndc * (uFar - uNear));
}

void main() {
  if (vUv.x > 0.5f)
  {
    if (vUv.y > 0.5f)
    {
      fragColor = vec4(texture(uAlbedo, vUv).rgb, 1.0);
    }
    else
    {
      vec3 n = texture(uNormal, vUv).xyz * 0.5 + 0.5;
      fragColor = vec4(n, 1.0);
    }
  }
  else
  {
    if (vUv.y > 0.5f)
    {
      float d = texture(uDepth, vUv).r;
      float lin = linearize(d) / uFar;
      fragColor = vec4(vec3(lin), 1.0);
    }
    else
    {
      vec3 color = texture(uAlbedo, vUv).rgb;
      vec3 n = texture(uNormal, vUv).xyz;
      vec3 L = normalize(vec3(0.4, 0.8, 0.3));
      fragColor = vec4(color * dot(n, L), 1.0f);
    }
  }
}
