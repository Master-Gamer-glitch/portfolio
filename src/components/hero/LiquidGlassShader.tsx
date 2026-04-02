'use client';

import { useEffect, useRef } from 'react';
import { useScroll, useSpring } from 'framer-motion';

const vertexShader = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const fragmentShader = `
  precision mediump float;
  varying vec2 v_uv;
  uniform float u_time;
  uniform float u_scroll;
  uniform vec2 u_resolution;
  uniform vec2 u_mouse;

  // Simplex noise helper
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                       -0.577350269189626, 0.024390243902439);
    vec2 i = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1;
    i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  void main() {
    vec2 uv = v_uv;
    vec2 centered = uv - 0.5;
    float aspect = u_resolution.x / u_resolution.y;
    centered.x *= aspect;
    
    // Distance from center
    float dist = length(centered);
    
    // Refraction distortion
    float scroll = u_scroll;
    float distortion = snoise(uv * 3.0 + u_time * 0.15) * 0.02 * scroll;
    distortion += snoise(uv * 6.0 - u_time * 0.1) * 0.01 * scroll;
    
    vec2 distortedUV = uv + vec2(distortion);
    
    // Chromatic aberration
    float chromatic = 0.003 * scroll;
    float r_offset = snoise(distortedUV * 4.0 + u_time * 0.2) * chromatic;
    float b_offset = snoise(distortedUV * 4.0 - u_time * 0.2) * chromatic;
    
    // Light bending based on scroll
    float lightBend = snoise(vec2(uv.x * 2.0 + u_time * 0.1, uv.y * 2.0)) * 0.15 * scroll;
    
    // Color composition
    float noise1 = snoise(distortedUV * 2.0 + u_time * 0.08) * 0.5 + 0.5;
    float noise2 = snoise(distortedUV * 3.5 - u_time * 0.12) * 0.5 + 0.5;
    
    // Teal channel
    float teal = noise1 * 0.04 * scroll;
    teal += lightBend * 0.03;
    
    // Amber channel
    float amber = noise2 * 0.03 * scroll;
    
    // Cyan accent
    float cyan = snoise(distortedUV * 5.0 + u_time * 0.15) * 0.02 * scroll;
    
    // Mouse ripple effect
    vec2 mousePos = u_mouse;
    float mouseDist = length(centered - (mousePos - 0.5) * vec2(aspect, 1.0));
    float ripple = sin(mouseDist * 30.0 - u_time * 3.0) * exp(-mouseDist * 4.0) * 0.03 * scroll;
    
    // Vignette
    float vignette = 1.0 - smoothstep(0.3, 1.2, dist);
    
    // Final color
    vec3 color = vec3(0.0);
    color.r = teal * 0.3 + amber * 0.8 + r_offset * 10.0 + ripple;
    color.g = teal * 0.8 + amber * 0.5 + ripple * 0.5;
    color.b = teal * 0.6 + cyan + b_offset * 10.0 + ripple * 0.8;
    
    color *= vignette;
    color = clamp(color, 0.0, 1.0);
    
    // Alpha based on total color intensity
    float alpha = (color.r + color.g + color.b) * 0.8;
    alpha = clamp(alpha, 0.0, 0.4);
    
    gl_FragColor = vec4(color, alpha);
  }
`;

function createShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error('Shader compile failed:', gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function LiquidGlassShader() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const animRef = useRef<number>(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 50,
    damping: 30,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: true,
      premultipliedAlpha: false,
      antialias: false,
    });
    if (!gl) return;

    // Create shaders
    const vs = createShader(gl, gl.VERTEX_SHADER, vertexShader);
    const fs = createShader(gl, gl.FRAGMENT_SHADER, fragmentShader);
    if (!vs || !fs) return;

    // Create program
    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('Program link failed:', gl.getProgramInfoLog(program));
      return;
    }

    gl.useProgram(program);

    // Set up geometry (fullscreen quad)
    const positions = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);

    const posLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    // Get uniform locations
    const uTime = gl.getUniformLocation(program, 'u_time');
    const uScroll = gl.getUniformLocation(program, 'u_scroll');
    const uResolution = gl.getUniformLocation(program, 'u_resolution');
    const uMouse = gl.getUniformLocation(program, 'u_mouse');

    // Enable blending
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5); // Cap for perf
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener('resize', resize);

    const handleMouse = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX / rect.width,
        y: 1.0 - e.clientY / rect.height,
      };
    };
    window.addEventListener('mousemove', handleMouse);

    const startTime = performance.now();

    const render = () => {
      const time = (performance.now() - startTime) / 1000;
      const scroll = smoothScroll.get();
      const rect = canvas.getBoundingClientRect();

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.uniform1f(uTime, time);
      gl.uniform1f(uScroll, scroll);
      gl.uniform2f(uResolution, rect.width, rect.height);
      gl.uniform2f(uMouse, mouseRef.current.x, mouseRef.current.y);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      animRef.current = requestAnimationFrame(render);
    };

    animRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouse);
      cancelAnimationFrame(animRef.current);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [smoothScroll]);

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full pointer-events-none">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0.8 }}
      />
    </div>
  );
}
