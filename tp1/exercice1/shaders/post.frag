#version 430 core
in vec2 vUv;
uniform sampler2D uColor;
out vec4 fragColor;

void main() {
  mat3 sepia = mat3(
    0.393, 0.769, 0.189,
    0.349, 0.686, 0.168,
    0.272, 0.534, 0.131
  );
  
  vec4 color = texture(uColor, vUv);
  vec3 fileteredColor = color.xyz * sepia;
  fragColor = vec4(fileteredColor, color.w);
}
