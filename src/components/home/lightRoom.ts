import { markBuilding } from "@/components/brand/Wordmark";
import { fullTriangle, painter } from "@/lib/liveCanvas";

/**
 * The light room: a small room with OSDO's mark cut through its wall, lit by
 * the sun outside. Everything is worked out per pixel from the geometry (where
 * a ray to the sun crosses the wall, and whether that is inside an opening),
 * so the light on the floor is the true projection of the mark, with a soft
 * edge that widens with distance, and it needs no 3D library or model.
 */

const N = 256; // the mark's distance field, texels across
const PAD = 0.18; // margin round the mark, as a share of its height

/** Signed distance (negative inside) to a filled path, in texels. */
function field(path: string, rows: number, k: number, ox: number, oy: number) {
  const c = document.createElement("canvas");
  c.width = N;
  c.height = rows;
  const x = c.getContext("2d", { willReadFrequently: true })!;
  x.setTransform(k, 0, 0, k, ox, oy);
  x.fill(new Path2D(path), "evenodd");
  const a = x.getImageData(0, 0, N, rows).data;
  const dist = (inside: boolean) => {
    const INF = 1e9;
    const g = new Float64Array(N * rows);
    for (let i = 0; i < g.length; i++) {
      const v = a[i * 4 + 3] / 255;
      const on = inside ? v : 1 - v;
      g[i] = on >= 0.99 ? 0 : on <= 0.01 ? INF : (0.5 - on) ** 2 * (on > 0.5 ? 0 : 1);
    }
    // exact distance transform, one axis at a time (Felzenszwalb & Huttenlocher)
    const pass = (n: number, get: (i: number) => number, set: (i: number, v: number) => void) => {
      const f = new Float64Array(n);
      const v = new Int32Array(n);
      const z = new Float64Array(n + 1);
      for (let i = 0; i < n; i++) f[i] = get(i);
      let j = 0;
      z[0] = -INF;
      z[1] = INF;
      for (let q = 1; q < n; q++) {
        let s = (f[q] + q * q - (f[v[j]] + v[j] * v[j])) / (2 * q - 2 * v[j]);
        while (s <= z[j]) {
          j--;
          s = (f[q] + q * q - (f[v[j]] + v[j] * v[j])) / (2 * q - 2 * v[j]);
        }
        v[++j] = q;
        z[j] = s;
        z[j + 1] = INF;
      }
      j = 0;
      for (let q = 0; q < n; q++) {
        while (z[j + 1] < q) j++;
        set(q, (q - v[j]) ** 2 + f[v[j]]);
      }
    };
    for (let i = 0; i < N; i++) pass(rows, (r) => g[r * N + i], (r, val) => (g[r * N + i] = val));
    for (let r = 0; r < rows; r++) pass(N, (i) => g[r * N + i], (i, val) => (g[r * N + i] = val));
    return g;
  };
  const out = dist(true);
  const inn = dist(false);
  return Float32Array.from(out, (v, i) => Math.sqrt(v) - Math.sqrt(inn[i]));
}

const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FRAG = `
precision highp float;
uniform vec2 R; uniform vec3 S; uniform sampler2D M; uniform vec4 B; uniform float W;
// S: sun (sideways, height, warmth). B: the field's rectangle on the wall (x, y, w, h). W: how many units its range spans
const float T=.42; const float X=5.6; const float H=4.7; const float Z=8.6;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return ns(p)*.5+ns(p*2.1+7.)*.28+ns(p*4.7+3.)*.22;}
vec2 sd2(vec2 p){vec2 u=(p-B.xy)/B.zw;vec2 c=clamp(u,.002,.998);vec2 d=(texture2D(M,vec2(c.x,1.-c.y)).xy-.5)*W;float o=length((u-c)*B.zw);return d+o;}
float sd(vec2 p){return sd2(p).x;}
float sun(vec3 P,vec3 L){
  float t=-P.z/L.z; if(t<0.)return 0.;
  vec3 a=P+L*t; vec3 b=a+L*(-T/L.z);
  float w=.008+.017*t;
  return smoothstep(w,-w,sd(a.xy))*smoothstep(w,-w,sd(b.xy));
}
vec3 gN; float box(vec3 o,vec3 d,vec3 c,vec3 r){
  vec3 m=1./d,n=m*(o-c),k=abs(m)*r,a=-n-k,b=-n+k;float tn=max(max(a.x,a.y),a.z),tf=min(min(b.x,b.y),b.z);
  if(tn>tf||tf<0.)return 1e5; gN=-sign(d)*step(a.yzx,a.xyz)*step(a.zxy,a.xyz); return tn;}
float bench(vec3 o,vec3 d){
  float t=box(o,d,vec3(-2.95,.45,2.35),vec3(.25,.032,1.2));vec3 n=gN;
  float u=box(o,d,vec3(-2.95,.21,1.4),vec3(.21,.21,.03));if(u<t){t=u;n=gN;}
  u=box(o,d,vec3(-2.95,.21,3.3),vec3(.21,.21,.03));if(u<t){t=u;n=gN;}
  gN=n;return t;}
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
void main(){
  vec2 q=(gl_FragCoord.xy-.5*R)/R.y;
  vec3 ro=vec3(-2.05,1.72,8.05),ta=vec3(.42,1.42,0.);
  float wide=clamp(R.x/R.y/1.78,.72,1.25);
  vec3 f=normalize(ta-ro),r=normalize(cross(f,vec3(0,1,0))),up=cross(r,f);
  vec3 rd=normalize(f*(1.18/ (wide<1.?1.:1.))+r*q.x+up*q.y);
  vec3 L=normalize(vec3(S.x,S.y,-1.));
  vec3 sunC=mix(vec3(1.,.93,.82),vec3(1.,.62,.32),S.z)*mix(7.2,6.4,S.z);
  vec3 sky=mix(lin(vec3(.80,.86,.88)),lin(vec3(.98,.80,.62)),S.z)*1.25;
  // where the sun's patch lies on the floor, for the light it throws back up
  vec3 pc=vec3(B.x+B.z*.5,B.y+B.w*.4,0.); pc-=L*(pc.y/L.y); pc.z=min(pc.z,Z-.6);

  float t=1e5;vec3 n=vec3(0);int id=0;
  float a=-ro.y/rd.y;if(a>0.&&a<t){t=a;n=vec3(0,1,0);id=1;}
  a=(H-ro.y)/rd.y;if(a>0.&&a<t){t=a;n=vec3(0,-1,0);id=2;}
  a=(-X*.62-ro.x)/rd.x;if(a>0.&&a<t){t=a;n=vec3(1,0,0);id=3;}
  a=(X-ro.x)/rd.x;if(a>0.&&a<t){t=a;n=vec3(-1,0,0);id=4;}
  a=-ro.z/rd.z;if(a>0.&&a<t){t=a;n=vec3(0,0,1);id=5;}
  a=bench(ro,rd);if(a<t){t=a;n=gN;id=6;}
  vec3 P=ro+rd*t; vec3 alb; float px=t/R.y*1.1; float gloss=0.;
  vec3 ivory=lin(vec3(.905,.88,.82)), olive=lin(vec3(.45,.495,.345));
  if(id==1){
    vec2 g=P.xz; float big=fb(g*1.4);
    alb=lin(vec3(.80,.76,.69))*(.9+.16*big);
    // terrazzo: chips of ivory, olive and terracotta set in a pale ground
    for(int k=0;k<2;k++){float s=k==0?9.:19.;vec2 c=floor(g*s),u=fract(g*s)-.5;float h=h1(c+float(k)*17.);vec2 o=(vec2(h1(c+3.1),h1(c+9.7))-.5)*.5;float e=length((u-o)*vec2(1.+h,1.6-h))-.1-.16*h1(c+5.);
      float m=smoothstep(px*s*1.2,-px*s*1.2,e)*step(.42,h);vec3 cc=h>.86?lin(vec3(.72,.42,.26)):h>.7?lin(vec3(.45,.47,.36)):h>.55?lin(vec3(.93,.90,.84)):lin(vec3(.62,.57,.5));alb=mix(alb,cc,m*.75*smoothstep(26.,5.,t*s*.18));}
    vec2 j=abs(fract(g/2.2+.25)-.5)*2.2;float jl=min(j.x,j.y);alb*=1.-.35*smoothstep(.008+px,.0,jl);
    gloss=1.;
  } else if(id==6){ float gr=ns(vec2(P.x*46.,P.z*2.2+P.y*2.2))*.5+ns(vec2(P.x*110.,P.z*4.))*.5; alb=lin(vec3(.80,.62,.43))*(.82+.3*gr); }
  else { vec2 u=id==5?P.xy:id==2?P.xz:P.zy; float pl=fb(u*1.7)*.5+fb(u*vec2(7.,5.)+3.)*.5; alb=(id==3?olive*.92:ivory)*(.93+.12*pl);
    if(id==5){vec2 d=sd2(P.xy);alb=mix(olive*(.84+.3*pl),ivory*(.95+.1*pl),smoothstep(px,-px,d.y));} }

  float ao=1.;
  if(id!=1)ao*=.62+.38*smoothstep(0.,1.1,P.y); if(id!=2)ao*=.7+.3*smoothstep(0.,1.4,H-P.y);
  if(id!=3)ao*=.68+.32*smoothstep(0.,1.2,P.x+X*.62); if(id!=5)ao*=.72+.28*smoothstep(0.,1.1,P.z);
  if(id==1){vec2 bd=max(abs(P.xz-vec2(-2.95,2.35))-vec2(.22,1.15),0.);ao*=.5+.5*smoothstep(0.,.5,length(bd));}
  float s=0.;float nl=dot(n,L);
  if(nl>0.&&id!=5){s=sun(P+n*.004,L)*nl; if(s>.001&&(id==1||id==6)&&bench(P+n*.012,L)<50.)s=0.;}
  // light from the openings, and light thrown back by the floor where the sun lands
  vec3 oc=vec3(B.x+B.z*.5,B.y+B.w*.45,.05)-P;float od=dot(oc,oc);
  float area=id==5?0.:max(dot(n,normalize(oc)),0.)/(1.6+od);
  vec3 bc=pc+vec3(0,.05,0)-P;float bd2=dot(bc,bc);float bn=max(dot(n,normalize(bc)),0.)*.8+.2;
  float power=smoothstep(.1,.6,S.y)*.5+.5;
  vec3 amb=sky*(.15+area*1.9+(id==5?.10:0.))+sunC*lin(vec3(.86,.78,.68))*(bn*power*.36/(2.2+bd2))+sunC*.011;
  vec3 col=alb*(amb*ao+sunC*s*.42);
  if(gloss>0.){vec3 rr=reflect(rd,n);float k=.03+.34*pow(1.-max(dot(-rd,n),0.),4.);float tt=-P.z/rr.z;if(tt>0.){vec3 h=P+rr*tt;float w=.05+.05*tt;float o=smoothstep(w,-w,sd(h.xy));col+=k*(sky*1.5*o+olive*.12*(1.-o))*step(h.y,H);}}

  if(id==5){ // through the wall
    float d0=sd(P.xy);
    if(d0<px*1.5){
      vec3 e=rd*(-T/rd.z); vec3 c2; float d1=sd((P+e).xy);
      // the reveal: walk through the thickness to where the ray meets its side
      float lo=0.,hi=1.;for(int k=0;k<9;k++){float m=(lo+hi)*.5;if(sd((P+e*m).xy)<0.)lo=m;else hi=m;}
      vec3 V=P+e*lo;vec2 eps=vec2(.03,0.);vec2 g=vec2(sd(V.xy+eps.xy)-sd(V.xy-eps.xy),sd(V.xy+eps.yx)-sd(V.xy-eps.yx));
      vec3 rn=vec3(-normalize(g+1e-5),0.);
      vec3 vb=V+rn.xyz*.01; float tb=(-T-vb.z)/L.z; float rs=max(dot(rn,L),0.)*smoothstep(.02,-.02,sd((vb+L*tb).xy));
      vec3 rev=ivory*(sky*(.32+.5*lo)+sunC*rs*.4);
      float gy=(P+rd*9.).y; vec3 out_=sky*mix(1.5,2.3,smoothstep(0.,5.,gy));
      c2=mix(rev,out_,smoothstep(px*1.4,-px*1.4,d1));
      col=mix(col,c2,smoothstep(px,-px,d0));
    }
  }
  // light in the air
  float acc=0.;float jit=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float tm=min(t,11.);
  for(int k=0;k<30;k++){vec3 A=ro+rd*(tm*(float(k)+jit)/30.);if(A.z>0.)acc+=sun(A,L);}
  col+=sunC*acc/30.*tm*.0115;
  col*=1.-.28*dot(q*vec2(.62,.8),q*vec2(.62,.8))*2.;
  col=col*1.12; col=(col*(2.51*col+.03))/(col*(2.43*col+.59)+.14);
  col=pow(clamp(col,0.,1.),vec3(1./2.2));
  col+=(h1(gl_FragCoord.xy+.17)-.5)*.018;
  gl_FragColor=vec4(col,1.);
}`;

export interface LightRoom {
  /** Draws with the sun at x (-1 left to 1 right) and y (0 low to 1 high). */
  draw(x: number, y: number): void;
  resize(w: number, h: number): void;
  destroy(): void;
}

export function createLightRoom(canvas: HTMLCanvasElement): LightRoom | null {
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "high-performance", preserveDrawingBuffer: false });
  if (!gl) return null;
  const prog = painter(gl, VERT, FRAG);
  if (!prog) return null;
  gl.useProgram(prog);
  fullTriangle(gl);

  // the mark, as distances to its openings and to its outline
  const { shape, openings, box } = markBuilding();
  const pad = box.h * PAD;
  const k = N / (box.w + pad * 2);
  const rows = Math.round((box.h + pad * 2) * k);
  const ox = (pad - box.x) * k;
  const oy = (pad - box.y) * k;
  const open = field(openings, rows, k, ox, oy);
  // the outline is filled in where its openings are, so the two never fight at an edge
  const solid = field(shape, rows, k, ox, oy).map((v, i) => Math.min(v, open[i]));
  const RANGE = 72; // texels
  const tex = new Uint8Array(N * rows * 4);
  for (let i = 0; i < N * rows; i++) {
    tex[i * 4] = Math.max(0, Math.min(255, (open[i] / RANGE + 0.5) * 255));
    tex[i * 4 + 1] = Math.max(0, Math.min(255, (solid[i] / RANGE + 0.5) * 255));
    tex[i * 4 + 3] = 255;
  }
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, N, rows, 0, gl.RGBA, gl.UNSIGNED_BYTE, tex);
  for (const [a, b] of [
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
    [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
  ])
    gl.texParameteri(gl.TEXTURE_2D, a, b);

  const TALL = 3.75; // the mark's height on the wall
  const unit = TALL / box.h; // room units per drawing unit
  const w = (box.w + pad * 2) * unit;
  const h = (box.h + pad * 2) * unit;
  const u = (n: string) => gl.getUniformLocation(prog, n);
  gl.uniform4f(u("B"), 0.95 - w / 2, -pad * unit, w, h);
  gl.uniform1f(u("W"), (RANGE / k) * unit);
  const uR = u("R");
  const uS = u("S");
  return {
    draw(x, y) {
      const high = 0.3 + y * 0.72;
      gl.uniform3f(uS, x * 0.85, high, Math.pow(1 - y, 1.6));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    resize(cw, ch) {
      canvas.width = cw;
      canvas.height = ch;
      gl.viewport(0, 0, cw, ch);
      gl.uniform2f(uR, cw, ch);
    },
    destroy() {
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
