// eye.vert
// 这个 shader 不处理任何复杂的位置，只是把传入的位置原样输出：
attribute vec3 aPosition;

void main() {
  gl_Position = vec4(aPosition, 1.0);
}
