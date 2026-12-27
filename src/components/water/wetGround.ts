import { fullTriangle, painters } from "@/lib/liveCanvas";
import { plainTexture, QUAD, ripples, STEP } from "@/lib/ripples";

/**
 * Ground after rain, seen from standing height: a thin sheet of water that
 * mirrors what stands behind it, broken by ripples (lib/ripples.ts) that run
 * away from the eye in true perspective, and by drier patches where the
 * ground shows through. `HZ` is how far above the strip the horizon lies.
 */
const HZ = 0.54;
const EYE = 3;
const FRAG = `#version 300 es
precision highp float;
uniform sampler2D S,T; uniform vec2 R,G,W; uniform float t,M,E,P; uniform vec3 B; out vec4 o;
float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),u.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),u.x),u.y);}
float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.28+vn(p*4.3+3.)*.15+vn(p*9.+1.)*.07;}
float H(vec2 u){return texture(S,u).x;}
void main(){
  vec2 u=gl_FragCoord.xy/R;float s=1.-u.y,A=R.x/R.y,y=${HZ.toFixed(2)}+s;
  vec2 g=vec2((u.x-.5)*A,${EYE.toFixed(1)})/y;                 // where on the ground
  vec2 q=vec2(g.x/W.x+.5,(${(EYE / HZ).toFixed(4)}-g.y)/W.y),fine=1.4/G,e=max(fine,fwidth(q));                 // no finer than a pixel, so far ripples never tear
  vec2 n=vec2(H(q+vec2(e.x,0))-H(q-vec2(e.x,0)),H(q-vec2(0,e.y))-H(q+vec2(0,e.y)))*fine/e;
  vec2 air=vec2(vn(g*3.+vec2(t*.5,t*.2))-.5,vn(g*vec2(4.,7.)-vec2(t*.3,t*.6)+9.)-.5);
  float dry=smoothstep(.5,.72,fb(g*vec2(1.5,1.1)+4.))*smoothstep(.12,.7,s)*P;
  n=n*1.5*(1.-dry*.6)+air*.018*smoothstep(0.,.3,s);
  vec2 b=n*vec2(.30/A,.62)/M*(.35+s);
  float v=s*M*1.12+b.y,lod=s*.9+dry*2.4;
  vec3 c=vec3(0.);
  for(int i=-2;i<=2;i++)c+=textureLod(T,vec2(u.x+b.x,abs(v+float(i)*(.0015+.005*s+.028*dry))),lod).rgb*(i==0?.32:.17);
  c*=c;
  float grit=vn(g*vec2(70.,40.))*.6+vn(g*vec2(160.,90.))*.4;
  vec3 floor_=B*.62*(.75+.5*grit)*(1.+dry*.5);
  float shine=mix(.9,.62,smoothstep(0.,1.,s))*(1.-dry*.62);
  c=c*shine+floor_*(1.-shine)*1.2;
  c+=vec3(.62,.70,.66)*pow(clamp(n.y*4.,0.,1.),1.4)*.42+vec3(1.,.93,.8)*pow(clamp(-n.y*3.+abs(n.x)*1.2,0.,1.),2.)*.3;
  c*=mix(1.,mix(.42,.86,E),smoothstep(.5,1.,s));
  c*=mix(.62,1.,smoothstep(0.,.035,s));                       // the line where wall meets water
  float a=1.-E*smoothstep(.4,.98,s);
  o=vec4(sqrt(clamp(c,0.,1.))*a,a);
}`;

export interface WetGround {
  resize(w: number, h: number): void;
  /** The wall's colour (0 to 255), whether the water fades out at its near edge, and how dry the ground is. */
  look(wall: [number, number, number], fade: boolean, dry: number): void;
  /** What stands behind the water, as a picture whose foot is the waterline; `m` is water height over picture height. */
  mirror(scene: HTMLCanvasElement, m: number): void;
  /** Moves the hand: shares of the strip, y down from the waterline. */
  touch(x0: number, y0: number, x1: number, y1: number, force: number, size?: number): void;
  draw(dt: number, now: number): void;
  destroy(): void;
}

export async function createWetGround(canvas: HTMLCanvasElement): Promise<WetGround | null> {
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: true, powerPreference: "high-performance" });
  const made = gl?.getExtension("EXT_color_buffer_float") ? await painters(gl, [[QUAD, STEP], [QUAD, FRAG]]) : null; // prettier-ignore
  if (!gl || !made) return null;
  const [step, show] = made;
  const water = ripples(gl, step);
  fullTriangle(gl);
  const b = (n: string) => gl.getUniformLocation(show, n);
  const vR = b("R"), vG = b("G"), vW = b("W"), vt = b("t"), vM = b("M"), vE = b("E"), vP = b("P"), vB = b("B"); // prettier-ignore
  gl.useProgram(show);
  gl.uniform1i(b("T"), 1);
  let size: [number, number] = [1, 1];
  let grid: [number, number] = [1, 1];
  let world: [number, number] = [1, 1];
  let ratio = 0;
  let M = 0.6;
  let scene: WebGLTexture | null = null;
  const deep = EYE / HZ - EYE / (HZ + 1);
  // a point on the strip, as a share of the ground the grid covers
  const on = (x: number, y: number): [number, number] => {
    const d = HZ + Math.min(1, Math.max(0, y));
    return [((x - 0.5) * ratio) / d / world[0] + 0.5, (EYE / HZ - EYE / d) / world[1]];
  };
  return {
    look(wall, fade, dry) {
      gl.useProgram(show);
      const [r, g, l] = wall.map((v) => (v / 255) ** 2);
      gl.uniform3f(vB, r, g, l);
      gl.uniform1f(vE, fade ? 1 : 0);
      gl.uniform1f(vP, dry);
    },
    resize(w, h) {
      canvas.width = w;
      canvas.height = h;
      size = [w, h];
      if (Math.abs(w / h - ratio) < 0.01) return;
      ratio = w / h;
      world = [ratio / HZ, deep];
      // a phone's strip is a third as wide: fewer points, the same size of ripple
      const n = w < 760 ? 230 : 460;
      grid = [n, Math.round((n * world[1]) / world[0])];
      water.build(grid[0], grid[1]);
    },
    mirror(c, m) {
      M = m;
      if (scene) gl.deleteTexture(scene);
      gl.activeTexture(gl.TEXTURE1);
      scene = plainTexture(gl, gl.LINEAR_MIPMAP_LINEAR);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.activeTexture(gl.TEXTURE0);
    },
    touch(x0, y0, x1, y1, force, r) {
      const [a, c] = on(x0, y0);
      const [d, e] = on(x1, y1);
      water.touch(a, c, d, e, force, grid[0] < 460 ? (r ?? 7) * 0.7 : r);
    },
    draw(dt, now) {
      water.run(dt);
      gl.viewport(0, 0, size[0], size[1]);
      gl.useProgram(show);
      gl.uniform2f(vR, size[0], size[1]);
      gl.uniform2f(vG, grid[0], grid[1]);
      gl.uniform2f(vW, world[0], world[1]);
      gl.uniform1f(vt, now / 1000);
      gl.uniform1f(vM, M);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    destroy() {
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
