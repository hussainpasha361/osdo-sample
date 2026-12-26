import { fullTriangle, painter } from "@/lib/liveCanvas";

/**
 * Water over a tiled floor. The surface is a real height field (each point is
 * pulled towards its neighbours), so ripples spread, meet and bounce off the
 * sides; the floor is seen bent through it, with light gathered on the tiles.
 */
const VERT = "#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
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

export function createPool(canvas: HTMLCanvasElement, floor: (w: number, h: number) => HTMLCanvasElement): Pool | null {
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance" });
  if (!gl || !gl.getExtension("EXT_color_buffer_float")) return null;
  gl.getExtension("OES_texture_float_linear");
  const step = painter(gl, VERT, STEP);
  const show = painter(gl, VERT, FRAG);
  if (!step || !show) return null;
  fullTriangle(gl);
  const a = (n: string) => gl.getUniformLocation(step, n);
  const b = (n: string) => gl.getUniformLocation(show, n);
  const sG = a("G"), sD = a("D"), sF = a("F"), vR = b("R"), vG = b("G"), vt = b("t"); // prettier-ignore
  gl.useProgram(show);
  gl.uniform1i(b("T"), 1);
  const texture = (filter: number) => {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    return t;
  };
  const GX = 300;
  let GY = 0;
  let sides: { t: WebGLTexture; f: WebGLFramebuffer }[] = [];
  let tiles: WebGLTexture | null = null;
  let ratio = 0;
  let size: [number, number] = [1, 1];
  let hand = [0, 0, 0, 0, 0, 7];
  let owed = 0;
  const build = (w: number, h: number) => {
    sides.forEach((s) => (gl.deleteTexture(s.t), gl.deleteFramebuffer(s.f)));
    if (tiles) gl.deleteTexture(tiles);
    GY = Math.round((GX * h) / w);
    gl.activeTexture(gl.TEXTURE0);
    sides = [0, 1].map(() => {
      const t = texture(gl.LINEAR)!;
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, GX, GY, 0, gl.RGBA, gl.HALF_FLOAT, null);
      const f = gl.createFramebuffer()!;
      gl.bindFramebuffer(gl.FRAMEBUFFER, f);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
      gl.clearColor(0, 0, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      return { t, f };
    });
    gl.activeTexture(gl.TEXTURE1);
    tiles = texture(gl.LINEAR_MIPMAP_LINEAR);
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
    touch(x0, y0, x1, y1, force, r = 7) {
      hand = hand[4] ? [hand[0], hand[1], x1, y1, Math.max(hand[4], force), r] : [x0, y0, x1, y1, force, r];
    },
    draw(dt, now) {
      gl.useProgram(step);
      gl.uniform2f(sG, GX, GY);
      gl.viewport(0, 0, GX, GY);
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
      gl.viewport(0, 0, size[0], size[1]);
      gl.useProgram(show);
      gl.bindTexture(gl.TEXTURE_2D, sides[0].t);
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
