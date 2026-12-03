#version 430 core
in vec2 vUv;
uniform sampler2D uCurrent;
uniform sampler2D uHistory;
uniform float uAlpha; // poids de l'image courante (1 = pas de flou)

layout(location = 0) out vec4 fragColor;
layout(location = 1) out vec4 history;

void main() {
  vec3 current = texture(uCurrent, vUv).rgb;
  vec3 hist = texture(uHistory, vUv).rgb;

  vec3 o = mix(hist, current, uAlpha);
  
  fragColor = vec4(o, 1.0f);
  history = vec4(o, 1.0f);
}
