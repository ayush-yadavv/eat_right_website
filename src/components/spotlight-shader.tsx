'use client';

import React, { useEffect, useRef, useSyncExternalStore } from 'react';
import { useTheme } from '@/components/theme-provider';

const emptySubscribe = () => () => {};

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 v_uv;

  uniform float u_time;
  uniform vec2 u_resolution;
  uniform vec2 u_pointer;
  uniform vec3 u_colorA;
  uniform vec3 u_colorB;
  uniform vec3 u_colorC;
  uniform float u_intensity;

  float spotlightCone(vec2 uv, vec2 origin, vec2 dir, float spread, float softness, float len) {
    vec2 toFrag = uv - origin;
    float dist = length(toFrag);
    vec2 nDir = normalize(dir);
    float along = dot(toFrag, nDir);
    if (along <= 0.0) return 0.0;

    float perp = length(toFrag - nDir * along);
    float radius = spread * along + 0.05;
    float coneMask = 1.0 - smoothstep(radius * (1.0 - softness), radius, perp);
    float distFade = 1.0 - smoothstep(0.0, len, dist);
    float coreGlow = exp(-dist * 1.25);
    return coneMask * distFade * (0.65 + 0.35 * coreGlow);
  }

  void main() {
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 uv = vec2(v_uv.x * aspect, v_uv.y);

    float t = u_time * 0.4;
    float px = (u_pointer.x - 0.5) * 0.28 * min(aspect, 1.2);
    float dirScale = min(aspect, 1.25);

    // Beam 1: Top-left sweeping softly toward center
    vec2 origin1 = vec2(0.14 * aspect, 1.06);
    vec2 dir1 = normalize(vec2((0.46 + sin(t) * 0.14) * dirScale + px, -1.0));
    float beam1 = spotlightCone(uv, origin1, dir1, 0.44 * max(dirScale, 0.75), 0.78, 1.7);

    // Beam 2: Top-right counter-sweeping gently toward center
    vec2 origin2 = vec2(0.86 * aspect, 1.08);
    vec2 dir2 = normalize(vec2((-0.42 + cos(t * 0.85) * 0.12) * dirScale + px * 0.8, -1.0));
    float beam2 = spotlightCone(uv, origin2, dir2, 0.40 * max(dirScale, 0.75), 0.82, 1.6);

    // Beam 3: Soft center-top ambient halo
    vec2 origin3 = vec2(0.50 * aspect, 1.1);
    vec2 dir3 = normalize(vec2(sin(t * 0.5) * 0.08 + px * 0.6, -1.0));
    float beam3 = spotlightCone(uv, origin3, dir3, 0.56 * max(dirScale, 0.8), 0.88, 1.45);

    float total = clamp(beam1 + beam2 + beam3 * 0.6, 0.0, 1.0);
    vec3 weighted = u_colorA * beam1 + u_colorB * beam2 + u_colorC * beam3 * 0.6;
    float sumBeams = max(beam1 + beam2 + beam3 * 0.6, 0.0001);
    vec3 tint = weighted / sumBeams;

    // Keep text column readable while letting beams glow behind the phone & upper canvas
    float textSafeMask = mix(0.42, 1.0, smoothstep(0.15, 0.65, v_uv.x));
    float alpha = total * u_intensity * textSafeMask;
    gl_FragColor = vec4(tint * alpha, alpha);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function SpotlightShader({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  const isMounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const isDark = isMounted ? resolvedTheme === 'dark' : false;
  const isDarkRef = useRef(isDark);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: false,
      powerPreference: 'low-power',
    });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, 'u_time');
    const uRes = gl.getUniformLocation(program, 'u_resolution');
    const uPointer = gl.getUniformLocation(program, 'u_pointer');
    const uColorA = gl.getUniformLocation(program, 'u_colorA');
    const uColorB = gl.getUniformLocation(program, 'u_colorB');
    const uColorC = gl.getUniformLocation(program, 'u_colorC');
    const uIntensity = gl.getUniformLocation(program, 'u_intensity');

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
      gl.uniform2f(uRes, width, height);
    };

    resize();

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let isVisible = true;
    let rafId = 0;
    const start = performance.now();
    const targetPointer = { x: 0.5, y: 0.5 };
    const currentPointer = { x: 0.5, y: 0.5 };

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReduced) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      targetPointer.x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      targetPointer.y = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    };

    const drawFrame = (now: number) => {
      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.06;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.06;

      if (isDarkRef.current) {
        gl.uniform3f(uColorA, 0.557, 0.733, 0.624); // #8EBB9F
        gl.uniform3f(uColorB, 0.463, 0.612, 0.745); // #769CBE
        gl.uniform3f(uColorC, 0.620, 0.808, 0.686); // #9ECEAF
        gl.uniform1f(uIntensity, 0.22);
      } else {
        gl.uniform3f(uColorA, 0.620, 0.808, 0.686); // #9ECEAF Matcha Soft
        gl.uniform3f(uColorB, 0.478, 0.616, 0.549); // #7A9D8C Matcha Sage
        gl.uniform3f(uColorC, 0.463, 0.612, 0.745); // #769CBE Soft Slate
        gl.uniform1f(uIntensity, 0.16);
      }

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uTime, prefersReduced ? 0 : (now - start) / 1000);
      gl.uniform2f(uPointer, currentPointer.x, currentPointer.y);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const tick = (now: number) => {
      if (isVisible && !document.hidden) {
        drawFrame(now);
      }
      if (!prefersReduced) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(canvas);

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (prefersReduced) drawFrame(performance.now());
    });
    resizeObserver.observe(canvas);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    drawFrame(start);
    if (!prefersReduced) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
