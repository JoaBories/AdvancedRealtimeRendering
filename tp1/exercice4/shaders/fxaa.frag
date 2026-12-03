#version 430 core
in vec2 vUv;
uniform sampler2D uColor;
uniform vec2 uInvResolution;
out vec4 fragColor;

float luma(vec3 c) {
  return dot(c, vec3(0.299, 0.587, 0.114));
}

vec4 sampleTexel(ivec2 p, ivec2 offset, ivec2 size) {
  return texelFetch(uColor, clamp(p + offset, ivec2(0), size - 1), 0);
}

float computeL(ivec2 p, ivec2 offset, ivec2 size) {
  return luma(sampleTexel(p, offset, size).rgb);
}

float contrastThreshold = 0.01f;

void main() {
  ivec2 size = textureSize(uColor, 0);
  ivec2 p = ivec2(vUv * vec2(size));
  
  vec3 rgbM = texture(uColor, vUv).rgb;
  
  float l = computeL(p, ivec2(0,0), size);
  float lN = computeL(p, ivec2( 0, 1), size);
  float lS = computeL(p, ivec2( 0,-1), size);
  float lW = computeL(p, ivec2( 1, 0), size);
  float lE = computeL(p, ivec2(-1, 0), size);
  
  float lmin = min(l, min(lN, min(lS, min(lW, lE))));
  float lmax = max(l, max(lN, max(lS, max(lW, lE))));
  
  float lRange = lmax - lmin;
  
  if (lRange > contrastThreshold)
  {
    vec2 dir = vec2(lW-lE, lN-lS);
    fragColor = vec4((dir+1)/2, 0.0f, 1.0f);
    return;
  }
  
  fragColor = vec4(rgbM, 1.0);
}
