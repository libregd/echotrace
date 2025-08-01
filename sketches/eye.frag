// eye.frag
precision mediump float;

void main() {
  vec3 baseColor = vec3(1.0); // 白色
  gl_FragColor = vec4(baseColor, 1.0); // 输出颜色
}
