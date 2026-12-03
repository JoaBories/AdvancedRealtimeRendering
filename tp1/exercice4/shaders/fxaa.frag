#version 430 core
in vec2 vUv;
uniform sampler2D uColor;
uniform vec2 uInvResolution;
out vec4 fragColor;

float luma(vec3 c) {
  return dot(c, vec3(0.299, 0.587, 0.114));
}

float computeL(vec2 p, vec2 offset) {
  return luma(texture(uColor, p + offset * uInvResolution).rgb);
}

float contrastThreshold = 0.01f;
float halfSampleLength = 8.0f;

void main() {
  float l =  computeL(vUv, vec2( 0.0f, 0.0f));
  float lN = computeL(vUv, vec2( 0.0f, 1.0f));
  float lS = computeL(vUv, vec2( 0.0f,-1.0f));
  float lW = computeL(vUv, vec2( 1.0f, 0.0f));
  float lE = computeL(vUv, vec2(-1.0f, 0.0f));
  
  float lmin = min(l, min(lN, min(lS, min(lW, lE))));
  float lmax = max(l, max(lN, max(lS, max(lW, lE))));
  
  float lRange = lmax - lmin;
  
  if (lRange > contrastThreshold)
  {
    vec2 dir = vec2(lW-lE, lS-lN);
    vec2 perp = vec2(-dir.y, dir.x) * uInvResolution;
    
    vec3 accumulation = vec3(0.0f);
    
    for (float i = -halfSampleLength; i <= halfSampleLength; i += 1.0f)
    {
      if (abs(i) < 0.1f) continue;
      
      vec2 pos = vUv + perp*i;
      accumulation += texture(uColor, pos).rgb;
    }
    
    accumulation = accumulation / (halfSampleLength*2);
    fragColor = vec4(accumulation, 1.0f);
    return;
  }
  
  fragColor = texture(uColor, vUv);
}
