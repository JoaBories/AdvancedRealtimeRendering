#version 430 core
in vec2 vUv;
uniform sampler2D uColor;
uniform int uMode; // 0 identity, 1 blur, 2 sobel, 3 laplace
out vec4 fragColor;

float luma(vec3 c) {
  return dot(c, vec3(0.299, 0.587, 0.114));
}

vec4 sampleTexel(ivec2 p, ivec2 offset, ivec2 size) {
  return texelFetch(uColor, clamp(p + offset, ivec2(0), size - 1), 0);
}

float computeL(ivec2 p, ivec2 offset, ivec2 size) {
  vec4 color = sampleTexel(p, offset, size);
  return 0.299f * color.r + 0.587f * color.g + 0.114f * color.b;
}

void main() {
  ivec2 size = textureSize(uColor, 0);
  ivec2 p = ivec2(vUv * vec2(size));
  if (uMode == 0) {
    fragColor = texelFetch(uColor, clamp(p, ivec2(0), size - 1), 0);
    return;
  }
  if (uMode == 1) {
    vec4 acc = vec4(0.0f);
    
    int boxSize = 5;
    
    for (int x = -boxSize; x <= boxSize; x++) {
      for (int y = -boxSize; y <= boxSize; y++) {
        acc += sampleTexel(p, ivec2(x,y), size);
      }
    }
    
    fragColor = acc / (float(boxSize * 2 + 1) * float(boxSize * 2 + 1));
    return;
  }
  
  if (uMode == 2) {
    float gX = 0.0f;
    float gY = 0.0f;

    for (int x = -1; x <= 1; x++) {
      for (int y = -1; y <= 1; y++) {
        float l = computeL(p, ivec2(x,y), size);
        gX += l * -x * (y == 0 ? 2 : 1);
        gY += l * -y * (x == 0 ? 2 : 1);
      }
    }

    float res = sqrt(gX*gX + gY*gY);
    fragColor = vec4(gX/0.5f + 0.5f, gY/0.5f + 0.5f, res, 1.0f);
    return;
  }
  
  if (uMode == 3) {
    float acc = 0.0f;
    acc += computeL(p, ivec2(-1, 0), size);
    acc += computeL(p, ivec2( 0,-1), size);
    acc += computeL(p, ivec2( 0, 0), size) * -4.0f;
    acc += computeL(p, ivec2( 0, 1), size);
    acc += computeL(p, ivec2( 1, 0), size);

    fragColor = vec4(acc, acc, acc, 1.0f);
    return;
  }
  
  fragColor = texelFetch(uColor, clamp(p, ivec2(0), size - 1), 0);
}
