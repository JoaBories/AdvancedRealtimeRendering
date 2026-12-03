#version 430 core
in vec2 vUv;
uniform sampler2D uCurrent;

out vec4 fragColor;

void main() {
  vec3 current = texture(uCurrent, vUv).rgb;
  fragColor = vec4(current, 1.0);
}
