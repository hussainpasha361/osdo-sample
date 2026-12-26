/**
 * What every live canvas on the site shares: it is sized to its box, draws
 * only while in view and while something is changing, and on a slower machine
 * gives up a little sharpness instead of stuttering.
 */
export interface Live {
  /** Something changed: draw again. */
  wake(): void;
  destroy(): void;
}

export function liveCanvas(
  canvas: HTMLCanvasElement,
  box: HTMLElement,
  o: {
    resize(w: number, h: number): void;
    /** Draws one frame; returns whether to go on without being woken. */
    draw(dt: number, now: number): boolean;
    onSeen?(): void;
    /** Longest side of the drawing, in pixels. */
    max?: number;
    scale?: number;
  }
): Live {
  let scale = o.scale ?? 0.85;
  let seen = false;
  let raf = 0;
  let last = 0;
  let slow = 0;
  const size = () => {
    const w = box.clientWidth;
    const h = box.clientHeight;
    if (!w || !h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const k = Math.min(scale * dpr, (o.max ?? 1600) / w);
    o.resize(Math.round(w * k), Math.round(h * k));
  };
  const frame = (t: number) => {
    raf = 0;
    const dt = last ? t - last : 16;
    if (last && dt > 26) slow++;
    else slow = Math.max(0, slow - 0.25);
    if (slow > 8 && scale > 0.4) {
      scale *= 0.8;
      slow = 0;
      size();
    }
    const more = o.draw(Math.min(dt, 60), t);
    canvas.classList.add("is-on");
    if (more && seen) {
      last = t;
      raf = requestAnimationFrame(frame);
    } else last = 0;
  };
  const wake = () => {
    if (seen && !raf) raf = requestAnimationFrame(frame);
  };
  const io = new IntersectionObserver(([e]) => {
    seen = e.isIntersecting;
    if (!seen) return;
    o.onSeen?.();
    wake();
  });
  const ro = new ResizeObserver(() => {
    size();
    wake();
  });
  const lost = (e: Event) => {
    e.preventDefault();
    seen = false;
    io.disconnect();
    canvas.classList.remove("is-on");
  };
  size();
  io.observe(box);
  ro.observe(box);
  canvas.addEventListener("webglcontextlost", lost);
  return {
    wake,
    destroy() {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener("webglcontextlost", lost);
    },
  };
}

type GL = WebGLRenderingContext | WebGL2RenderingContext;

/** A program that paints the whole canvas with one fragment shader; null if it can't be made. */
export function painter(gl: GL, vert: string, frag: string): WebGLProgram | null {
  const prog = gl.createProgram();
  if (!prog) return null;
  for (const [type, src] of [
    [gl.VERTEX_SHADER, vert],
    [gl.FRAGMENT_SHADER, frag],
  ] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    gl.attachShader(prog, s);
  }
  gl.bindAttribLocation(prog, 0, "p");
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.getAttachedShaders(prog)?.forEach((s) => gl.getShaderInfoLog(s) && console.warn(gl.getShaderInfoLog(s)));
    return null;
  }
  return prog;
}

/** One triangle that covers the canvas, on attribute 0. */
export function fullTriangle(gl: GL) {
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
}
