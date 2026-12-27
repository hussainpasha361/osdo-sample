import { fullTriangle, painters } from "@/lib/liveCanvas";

/**
 * A steamed-up mirror. The steam is a mask (white: steamed over) that a hand
 * clears and that slowly closes again; the shader turns it into mist, with
 * beads of water gathered along the edges of each wipe.
 */
const VERT = "#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FRAG = `#version 300 es
precision highp float;
uniform sampler2D P,K; uniform vec2 R; uniform vec4 C; uniform float A; out vec4 o;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
vec3 pic(vec2 u,float l){return textureLod(P,C.xy+clamp(u,.001,.999)*C.zw,l).rgb;}
float mist(vec2 u){return texture(K,u).r;}
// beads of water: x,y where in the bead, z how much of a bead is here
vec3 bead(vec2 u,float n,float keep,float seed){vec2 g=u*vec2(A,1.)*n;vec2 c=floor(g),f=fract(g)-.5;float h=h1(c+seed);vec2 q=(vec2(h1(c+seed+3.),h1(c+seed+8.))-.5)*.55;float r=.12+.26*h1(c+seed+5.);vec2 d=(f-q)*vec2(1.08,.94);float l=length(d);return vec3(d/r,smoothstep(r,r*.72,l)*step(h,keep));}
void main(){
  vec2 u=gl_FragCoord.xy/R;u.y=1.-u.y;
  float m=mist(u); m=clamp(m+(ns(u*vec2(A,1.)*26.)-.5)*.16*smoothstep(.02,.3,m)*smoothstep(1.,.7,m),0.,1.);
  vec3 sharp=pic(u,0.);
  vec3 b=vec3(0);for(int i=0;i<12;i++){float a=float(i)*2.4,r=.006+.0045*float(i);b+=pic(u+vec2(cos(a)/A,sin(a))*r,3.6);}b/=12.;
  float cloud=ns(u*vec2(A,1.)*2.3)*.6+ns(u*vec2(A,1.)*6.)*.4;
  vec3 fog=mix(b,vec3(.90,.905,.90),.60+.16*cloud);
  fog+=(h1(gl_FragCoord.xy)-.5)*.022;
  float s=smoothstep(.10,.62,m);
  vec3 col=mix(sharp,fog,s);
  float edge=smoothstep(.02,.22,m)*smoothstep(.98,.55,m);
  for(int k=0;k<2;k++){
    vec3 d=bead(u,k==0?52.:104.,k==0?.55*edge:.5*edge+.10*s,float(k)*31.);
    if(d.z>0.){vec2 e=d.xy;vec3 w=pic(u-e*vec2(1./A,1.)*(k==0?.05:.03),1.5);
      w=mix(w,vec3(1.),.10+.18*smoothstep(-.2,1.,e.y));w*=1.-.32*smoothstep(.45,1.,length(e))*step(e.y,.2);
      w+=.75*smoothstep(.34,.0,length(e-vec2(-.34,-.42)));w=mix(w,fog*1.05,.62*s);col=mix(col,w,d.z*(k==0?.92:.72));}
  }
  o=vec4(col,1.);
}`;

export interface Steam {
  resize(w: number, h: number): void;
  /** Wipes from one point to another (shares of the mirror); `r` is a share of its height. */
  wipe(x0: number, y0: number, x1: number, y1: number, r?: number, firm?: number): void;
  /** Lets the steam gather a little. */
  gather(amount: number): void;
  clear(on: boolean): void;
  draw(): void;
  destroy(): void;
}

/** `crop` is the part of the photograph the mirror shows: x, y, width, height as shares. */
export async function createSteam(canvas: HTMLCanvasElement, photo: ImageBitmap, crop: [number, number, number, number]): Promise<Steam | null> {
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: false });
  if (!gl) return null;
  const prog = (await painters(gl, [[VERT, FRAG]]))?.[0];
  if (!prog) return null;
  gl.useProgram(prog);
  fullTriangle(gl);
  const u = (n: string) => gl.getUniformLocation(prog, n);
  const tex = (unit: number, min: number) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, min);
  };
  tex(0, gl.LINEAR_MIPMAP_LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, photo);
  gl.generateMipmap(gl.TEXTURE_2D);
  tex(1, gl.LINEAR);
  const mask = document.createElement("canvas");
  mask.width = 640;
  mask.height = 360;
  const x = mask.getContext("2d", { willReadFrequently: true })!;
  x.fillStyle = "#fff";
  x.fillRect(0, 0, mask.width, mask.height);
  gl.uniform1i(u("P"), 0);
  gl.uniform1i(u("K"), 1);
  gl.uniform4f(u("C"), ...crop);
  const uR = u("R");
  const uA = u("A");
  let ratio = 16 / 9;
  return {
    resize(w, h) {
      canvas.width = w;
      canvas.height = h;
      ratio = w / h;
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uR, w, h);
      gl.uniform1f(uA, ratio);
    },
    wipe(x0, y0, x1, y1, r = 0.075, firm = 0.5) {
      const W = mask.width;
      const H = mask.height;
      const ry = r * H;
      const sx = W / H / ratio; // keeps the hand round whatever the mirror's shape
      const len = Math.hypot(((x1 - x0) * W) / sx, (y1 - y0) * H);
      const n = Math.max(1, Math.ceil(len / (ry * 0.3)));
      for (let i = 1; i <= n; i++) {
        const k = i / n;
        x.setTransform(sx, 0, 0, 1, (x0 + (x1 - x0) * k) * W, (y0 + (y1 - y0) * k) * H);
        const g = x.createRadialGradient(0, 0, 0, 0, 0, ry);
        g.addColorStop(0, `rgba(0,0,0,${firm})`);
        g.addColorStop(0.6, `rgba(0,0,0,${firm * 0.7})`);
        g.addColorStop(1, "rgba(0,0,0,0)");
        x.fillStyle = g;
        x.fillRect(-ry, -ry, ry * 2, ry * 2);
      }
      x.setTransform(1, 0, 0, 1, 0, 0);
    },
    gather(a) {
      x.fillStyle = `rgba(255,255,255,${a})`;
      x.fillRect(0, 0, mask.width, mask.height);
    },
    clear(on) {
      x.fillStyle = on ? "rgba(0,0,0,.14)" : "rgba(255,255,255,.1)";
      x.fillRect(0, 0, mask.width, mask.height);
    },
    draw() {
      gl.activeTexture(gl.TEXTURE1);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, mask);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    destroy() {
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
