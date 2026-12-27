import { fullTriangle, painters } from "@/lib/liveCanvas";
import { plainTexture, QUAD, ripples, STEP } from "@/lib/ripples";

/**
 * Water over a tiled floor: the floor is seen bent through the moving surface
 * (lib/ripples.ts), with light gathered on the tiles.
 */
const FRAG = `#version 300 es
precision highp float;
uniform sampler2D S,T; uniform vec2 R,G; uniform float t; out vec4 o;
vec2 h2(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return -1.+2.*fract(sin(p)*43758.5453);}
float gn(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);return mix(mix(dot(h2(i),f),dot(h2(i+vec2(1,0)),f-vec2(1,0)),u.x),mix(dot(h2(i+vec2(0,1)),f-vec2(0,1)),dot(h2(i+vec2(1,1)),f-vec2(1,1)),u.x),u.y);}
float web(vec2 p){vec2 w=vec2(gn(p*.7+t*.11),gn(p*.7+9.-t*.09))*.9;float a=1.-abs(gn(p+w+t*.05))*2.4,b=1.-abs(gn(p*1.7-w+4.-t*.07))*2.4;return pow(max(a,0.),7.)*.75+pow(max(b,0.),8.)*.4+pow(max(a*b,0.),4.)*.5;}
float H(vec2 u){return texture(S,u).x;}
void main(){
  vec2 u=gl_FragCoord.xy/R,e=1./G;float A=R.x/R.y;
  vec2 g=vec2(H(u+vec2(e.x,0))-H(u-vec2(e.x,0)),H(u+vec2(0,e.y))-H(u-vec2(0,e.y)));
  float lap=H(u+vec2(e.x,0))+H(u-vec2(e.x,0))+H(u+vec2(0,e.y))+H(u-vec2(0,e.y))-4.*H(u);
  vec2 q=u*vec2(A,1.);
  vec2 slow=vec2(gn(q*2.4+t*.13),gn(q*2.4+7.-t*.11))*.055+vec2(gn(q*6.+t*.3),gn(q*6.+3.-t*.27))*.018;
  vec2 n=g*3.4+slow; vec2 bend=n*vec2(1./A,1.)*.085;
  vec2 f=u+bend; f.y=1.-f.y;
  vec3 c=vec3(texture(T,f+bend*.05).r,texture(T,f).g,texture(T,f-bend*.05).b);c*=c;
  float w=web(q*3.1+n*1.6);
  float depth=smoothstep(1.05,.2,u.y);
  c*=mix(vec3(.62,.82,1.),vec3(.44,.68,.97),depth);
  c=c*(.80+.60*w+clamp(-lap*14.,-.3,1.3))+vec3(.02,.06,.13)*(1.-w*.5);
  // the shade of the pool's side, and daylight glancing off the surface
  c*=mix(vec3(.38,.52,.86),vec3(1.),smoothstep(0.,.15,1.-u.y+bend.y))*mix(.86,1.,smoothstep(0.,.05,min(u.x,1.-u.x)*A));
  vec3 N=normalize(vec3(-n*vec2(2.6),1.));float sp=pow(max(dot(N,normalize(vec3(-.30,.42,1.))),0.),190.);
  c+=vec3(1.,.97,.92)*sp*.85+vec3(.55,.72,1.)*pow(1.-N.z,1.4)*.55;
  o=vec4(sqrt(clamp(c,0.,1.)),1.);
}`;

export interface Pool {
  resize(w: number, h: number): void;
  /** Moves the hand (shares of the pool, y up). */
  touch(x0: number, y0: number, x1: number, y1: number, force: number, size?: number): void;
  draw(dt: number, now: number): void;
  destroy(): void;
}

export async function createPool(canvas: HTMLCanvasElement, floor: (w: number, h: number) => HTMLCanvasElement): Promise<Pool | null> {
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance" });
  const made = gl?.getExtension("EXT_color_buffer_float") ? await painters(gl, [[QUAD, STEP], [QUAD, FRAG]]) : null; // prettier-ignore
  if (!gl || !made) return null;
  const [step, show] = made;
  const water = ripples(gl, step);
  fullTriangle(gl);
  const b = (n: string) => gl.getUniformLocation(show, n);
  const vR = b("R"), vG = b("G"), vt = b("t"); // prettier-ignore
  gl.useProgram(show);
  gl.uniform1i(b("T"), 1);
  let GX = 300;
  let GY = 0;
  let tiles: WebGLTexture | null = null;
  let ratio = 0;
  let size: [number, number] = [1, 1];
  const build = (w: number, h: number) => {
    if (tiles) gl.deleteTexture(tiles);
    GX = w < 760 ? 180 : 300;
    GY = Math.round((GX * h) / w);
    water.build(GX, GY);
    gl.activeTexture(gl.TEXTURE1);
    tiles = plainTexture(gl, gl.LINEAR_MIPMAP_LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, floor(1536, Math.round((1536 * h) / w)));
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.activeTexture(gl.TEXTURE0);
  };
  return {
    resize(w, h) {
      canvas.width = w;
      canvas.height = h;
      size = [w, h];
      if (Math.abs(w / h - ratio) > 0.01) {
        ratio = w / h;
        build(w, h);
      }
    },
    touch: water.touch,
    draw(dt, now) {
      water.run(dt);
      gl.viewport(0, 0, size[0], size[1]);
      gl.useProgram(show);
      gl.uniform2f(vR, size[0], size[1]);
      gl.uniform2f(vG, GX, GY);
      gl.uniform1f(vt, now / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    destroy() {
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}

/** The floor: small square tiles on paper, with a word laid into them in ink tiles. */
export function tiledFloor(w: number, h: number, word: string, font: string): HTMLCanvasElement {
  const make = () => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    return [c, c.getContext("2d")!] as const;
  };
  const [floor, x] = make();
  const [ink, y] = make();
  const s = w / 97;
  const lay = (g: CanvasRenderingContext2D, grout: string, tones: string[], skip = 0) => {
    g.fillStyle = grout;
    g.fillRect(0, 0, w, h);
    for (let j = 0; j * s < h; j++)
      for (let i = 0; i * s < w; i++) {
        const k = Math.abs(Math.sin(i * 127.1 + j * 311.7 + skip) * 43758.5453) % 1;
        g.fillStyle = tones[Math.floor(k * tones.length)];
        g.fillRect(i * s + 0.8, j * s + 0.8, s - 1.6, s - 1.6);
      }
  };
  lay(x, "#c3cde4", ["#ffffff", "#fbf4ec", "#f7ece1", "#f7ece1", "#f1e4d6", "#e9eefa"]);
  lay(y, "#0f2080", ["#1d34b0", "#1d34b0", "#2440c4", "#192d9c", "#3274e2"], 5);
  y.globalCompositeOperation = "destination-in";
  y.textAlign = "center";
  y.textBaseline = "alphabetic";
  y.font = `400 200px ${font}`;
  const fit = Math.min((w * 0.74) / y.measureText(word).width, (h * 0.62) / 172) * 200;
  y.font = `400 ${fit}px ${font}`;
  const m = y.measureText(word);
  y.fillText(word, w / 2, h / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
  // the letters are cut tiles: a line of grout round each one
  x.textAlign = "center";
  x.textBaseline = "alphabetic";
  x.font = y.font;
  x.lineWidth = 5;
  x.strokeStyle = "#c3cde4";
  x.strokeText(word, w / 2, h / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
  x.drawImage(ink, 0, 0);
  return floor;
}
