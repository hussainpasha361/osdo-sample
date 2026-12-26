import { painter } from "@/lib/liveCanvas";

/**
 * The surface of water, shared by BathLab's pool and OSDO's wet ground. It is
 * a real height field (each point is pulled towards its neighbours), so
 * ripples spread, meet and bounce off the sides. Heights are in the red
 * channel of `texture()`.
 */
export const QUAD = "#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const STEP = `#version 300 es
precision highp float;
uniform sampler2D S; uniform vec2 G; uniform vec4 D; uniform vec2 F; out vec4 o;
void main(){
  ivec2 c=ivec2(gl_FragCoord.xy),m=ivec2(G)-1;vec2 s=texelFetch(S,c,0).xy;
  float n=texelFetch(S,min(c+ivec2(1,0),m),0).x+texelFetch(S,max(c-ivec2(1,0),ivec2(0)),0).x+texelFetch(S,min(c+ivec2(0,1),m),0).x+texelFetch(S,max(c-ivec2(0,1),ivec2(0)),0).x;
  s.y+=(n*.25-s.x)*1.1; s.y*=.986; s.x=(s.x+s.y)*.9985;
  // the hand: a segment from where it was to where it is
  vec2 a=D.xy*G,b=D.zw*G,p=gl_FragCoord.xy,ba=b-a;float k=clamp(dot(p-a,ba)/max(dot(ba,ba),1e-4),0.,1.);float d=length(p-a-ba*k);
  s.x-=F.x*exp(-d*d/(F.y*F.y));
  o=vec4(s,0.,1.);
}`;

export function ripples(gl: WebGL2RenderingContext) {
  const step = gl.getExtension("EXT_color_buffer_float") ? painter(gl, QUAD, STEP) : null;
  if (!step) return null;
  gl.getExtension("OES_texture_float_linear");
  const a = (n: string) => gl.getUniformLocation(step, n);
  const sG = a("G"), sD = a("D"), sF = a("F"); // prettier-ignore
  let grid: [number, number] = [1, 1];
  let sides: { t: WebGLTexture; f: WebGLFramebuffer }[] = [];
  let hand = [0, 0, 0, 0, 0, 7];
  let owed = 0;
  return {
    /** Still water on a grid of this many points; uses texture unit 0. */
    build(w: number, h: number) {
      sides.forEach((s) => (gl.deleteTexture(s.t), gl.deleteFramebuffer(s.f)));
      grid = [w, h];
      gl.activeTexture(gl.TEXTURE0);
      sides = [0, 1].map(() => {
        const t = plainTexture(gl, gl.LINEAR);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
        const f = gl.createFramebuffer()!;
        gl.bindFramebuffer(gl.FRAMEBUFFER, f);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
        gl.clearColor(0, 0, 0, 1);
        gl.clear(gl.COLOR_BUFFER_BIT);
        return { t, f };
      });
    },
    /** Moves the hand, in shares of the grid, y up. */
    touch(x0: number, y0: number, x1: number, y1: number, force: number, r = 7) {
      hand = hand[4] ? [hand[0], hand[1], x1, y1, Math.max(hand[4], force), r] : [x0, y0, x1, y1, force, r];
    },
    /** Lets `dt` milliseconds pass and leaves the surface bound to unit 0. */
    run(dt: number) {
      gl.useProgram(step);
      gl.uniform2f(sG, grid[0], grid[1]);
      gl.viewport(0, 0, grid[0], grid[1]);
      owed = Math.min(owed + dt / 8.3, 6);
      for (; owed >= 1; owed--) {
        gl.uniform4f(sD, hand[0], hand[1], hand[2], hand[3]);
        gl.uniform2f(sF, hand[4], hand[5]);
        hand[4] = 0;
        gl.bindTexture(gl.TEXTURE_2D, sides[0].t);
        gl.bindFramebuffer(gl.FRAMEBUFFER, sides[1].f);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        sides.reverse();
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.bindTexture(gl.TEXTURE_2D, sides[0].t);
    },
  };
}

/** An empty texture that stops at its edges, bound to the active unit. */
export function plainTexture(gl: WebGL2RenderingContext, min: number): WebGLTexture {
  const t = gl.createTexture()!;
  gl.bindTexture(gl.TEXTURE_2D, t);
  for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, min);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  return t;
}
