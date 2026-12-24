"use client";

import { useEffect, useRef } from "react";
import { Camera, Mesh, Plane, Program, Renderer, Texture, Transform } from "ogl";

export interface CircularGalleryItem {
  image: string;
  text?: string;
}

interface CircularGalleryProps {
  items: CircularGalleryItem[];
  bend?: number;
  borderRadius?: number;
  scrollSpeed?: number;
  scrollEase?: number;
  autoScrollSpeed?: number;
  className?: string;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

class MediaCard {
  extra = 0;
  geometry: Plane;
  gl: Renderer["gl"];
  image: string;
  index: number;
  length: number;
  plane!: Mesh;
  program!: Program;
  scene: Transform;
  screen: { width: number; height: number };
  viewport: { width: number; height: number };
  bend: number;
  borderRadius: number;
  width = 0;
  widthTotal = 0;
  x = 0;
  padding = 0;
  scale = 1;
  isBefore = false;
  isAfter = false;

  constructor(opts: {
    geometry: Plane;
    gl: Renderer["gl"];
    image: string;
    index: number;
    length: number;
    scene: Transform;
    screen: { width: number; height: number };
    viewport: { width: number; height: number };
    bend: number;
    borderRadius: number;
  }) {
    this.geometry = opts.geometry;
    this.gl = opts.gl;
    this.image = opts.image;
    this.index = opts.index;
    this.length = opts.length;
    this.scene = opts.scene;
    this.screen = opts.screen;
    this.viewport = opts.viewport;
    this.bend = opts.bend;
    this.borderRadius = opts.borderRadius;
    this.createShader();
    this.createMesh();
    this.onResize();
  }

  createShader() {
    const texture = new Texture(this.gl, { generateMipmaps: true });
    this.program = new Program(this.gl, {
      depthTest: false,
      depthWrite: false,
      vertex: `
        precision highp float;
        attribute vec3 position;
        attribute vec2 uv;
        uniform mat4 modelViewMatrix;
        uniform mat4 projectionMatrix;
        uniform float uBend;
        uniform float uHalfViewport;
        uniform float uCardX;
        uniform float uCardWidth;
        varying vec2 vUv;

        void main() {
          vUv = uv;
          vec3 p = position;

          // World-space X of this vertex along the gallery strip
          float worldX = uCardX + p.x * uCardWidth;
          float normX = clamp(worldX / max(uHalfViewport, 0.001), -1.35, 1.35);

          // Concave cylindrical depth: edges curve forward toward camera (+z) so outer cards appear taller
          // while center cards sit further back, matching the reference perspective arc.
          float depthCurve = (normX * normX) * abs(uBend) * 2.15;
          p.z += depthCurve;

          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragment: `
        precision highp float;
        uniform vec2 uImageSizes;
        uniform vec2 uPlaneSizes;
        uniform sampler2D tMap;
        uniform float uBorderRadius;
        varying vec2 vUv;

        float roundedBoxSDF(vec2 p, vec2 b, float r) {
          vec2 d = abs(p) - b;
          return length(max(d, vec2(0.0))) + min(max(d.x, d.y), 0.0) - r;
        }

        void main() {
          vec2 ratio = vec2(
            min((uPlaneSizes.x / uPlaneSizes.y) / (uImageSizes.x / uImageSizes.y), 1.0),
            min((uPlaneSizes.y / uPlaneSizes.x) / (uImageSizes.y / uImageSizes.x), 1.0)
          );
          vec2 uv = vec2(
            vUv.x * ratio.x + (1.0 - ratio.x) * 0.5,
            vUv.y * ratio.y + (1.0 - ratio.y) * 0.5
          );
          vec4 color = texture2D(tMap, uv);
          float d = roundedBoxSDF(vUv - 0.5, vec2(0.5 - uBorderRadius), uBorderRadius);
          float edgeSmooth = 0.003;
          float alpha = 1.0 - smoothstep(-edgeSmooth, edgeSmooth, d);
          gl_FragColor = vec4(color.rgb, alpha);
        }
      `,
      uniforms: {
        tMap: { value: texture },
        uPlaneSizes: { value: [0, 0] },
        uImageSizes: { value: [1, 1] },
        uBend: { value: this.bend },
        uHalfViewport: { value: this.viewport.width / 2 },
        uCardX: { value: 0 },
        uCardWidth: { value: 1 },
        uBorderRadius: { value: this.borderRadius },
      },
      transparent: true,
    });

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = this.image;
    img.onload = () => {
      texture.image = img;
      this.program.uniforms.uImageSizes.value = [
        img.naturalWidth || 1,
        img.naturalHeight || 1,
      ];
    };
  }

  createMesh() {
    this.plane = new Mesh(this.gl, {
      geometry: this.geometry,
      program: this.program,
    });
    this.plane.setParent(this.scene);
  }

  update(scroll: { current: number; last: number }) {
    const posX = this.x - scroll.current - this.extra;
    this.plane.position.x = posX;
    this.plane.position.y = 0;
    this.plane.rotation.z = 0;

    this.program.uniforms.uCardX.value = posX;

    const planeOffset = this.plane.scale.x / 2;
    const viewportOffset = this.viewport.width / 2 + 2;
    this.isBefore = posX + planeOffset < -viewportOffset;
    this.isAfter = posX - planeOffset > viewportOffset;

    if (this.isBefore) {
      this.extra -= this.widthTotal;
      this.isBefore = this.isAfter = false;
    } else if (this.isAfter) {
      this.extra += this.widthTotal;
      this.isBefore = this.isAfter = false;
    }
  }

  onResize(opts?: {
    screen?: { width: number; height: number };
    viewport?: { width: number; height: number };
  }) {
    if (opts?.screen) this.screen = opts.screen;
    if (opts?.viewport) this.viewport = opts.viewport;

    this.scale = this.screen.height / 1000;
    const isMobile = this.screen.width < 640;
    const cardW = isMobile ? 520 : 410;
    const cardH = isMobile ? 640 : 560;
    this.plane.scale.y =
      (this.viewport.height * (cardH * this.scale)) / this.screen.height;
    this.plane.scale.x =
      (this.viewport.width * (cardW * this.scale)) / this.screen.width;
    this.program.uniforms.uPlaneSizes.value = [
      this.plane.scale.x,
      this.plane.scale.y,
    ];
    this.program.uniforms.uHalfViewport.value = this.viewport.width / 2;
    this.program.uniforms.uCardWidth.value = this.plane.scale.x;

    this.padding = this.plane.scale.x * 0.1;
    this.width = this.plane.scale.x + this.padding;
    this.widthTotal = this.width * this.length;
    this.x = this.width * (this.index - Math.floor(this.length / 2));
  }
}

export function CircularGallery({
  items,
  bend = -2.8,
  borderRadius = 0.08,
  scrollSpeed = 2,
  scrollEase = 0.06,
  autoScrollSpeed = 0.018,
  className = "",
}: CircularGalleryProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || items.length === 0) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const renderer = new Renderer({
      alpha: true,
      antialias: true,
      dpr: Math.min(window.devicePixelRatio || 1, 2),
    });
    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 0);
    container.appendChild(gl.canvas);

    const camera = new Camera(gl);
    camera.fov = 45;
    camera.position.z = 20;

    const scene = new Transform();
    const planeGeometry = new Plane(gl, {
      heightSegments: 20,
      widthSegments: 24,
    });

    const screen = {
      width: container.clientWidth || 1,
      height: container.clientHeight || 1,
    };
    let viewport = { width: 1, height: 1 };

    const updateSize = () => {
      screen.width = container.clientWidth || 1;
      screen.height = container.clientHeight || 1;
      renderer.setSize(screen.width, screen.height);
      camera.perspective({ aspect: screen.width / screen.height });
      const fov = (camera.fov * Math.PI) / 180;
      const height = 2 * Math.tan(fov / 2) * camera.position.z;
      const width = height * camera.aspect;
      viewport = { width, height };
    };
    updateSize();

    // Triple items so wide screens never show gaps on the left or right edge
    const galleryItems = [...items, ...items, ...items];
    const medias = galleryItems.map(
      (item, index) =>
        new MediaCard({
          geometry: planeGeometry,
          gl,
          image: item.image,
          index,
          length: galleryItems.length,
          scene,
          screen,
          viewport,
          bend,
          borderRadius,
        })
    );

    const scroll = {
      ease: scrollEase,
      current: 0,
      target: 0,
      last: 0,
      position: 0,
    };

    let isDown = false;
    let startX = 0;
    let raf = 0;

    const onResize = () => {
      updateSize();
      medias.forEach((m) => m.onResize({ screen, viewport }));
    };

    const onTouchDown = (e: MouseEvent | TouchEvent) => {
      isDown = true;
      scroll.position = scroll.current;
      startX = "touches" in e ? e.touches[0].clientX : e.clientX;
    };

    const onTouchMove = (e: MouseEvent | TouchEvent) => {
      if (!isDown) return;
      const x = "touches" in e ? e.touches[0].clientX : e.clientX;
      const distance = (startX - x) * (scrollSpeed * 0.025);
      scroll.target = scroll.position + distance;
    };

    const onTouchUp = () => {
      isDown = false;
    };

    const onWheel = (e: WheelEvent) => {
      const delta = e.deltaY || e.deltaX;
      scroll.target += (delta > 0 ? 1 : -1) * scrollSpeed * 0.25;
    };

    window.addEventListener("resize", onResize);
    container.addEventListener("mousedown", onTouchDown);
    window.addEventListener("mousemove", onTouchMove);
    window.addEventListener("mouseup", onTouchUp);
    container.addEventListener("touchstart", onTouchDown, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchUp);
    container.addEventListener("wheel", onWheel, { passive: true });

    const tick = () => {
      if (!isDown && !prefersReducedMotion) {
        scroll.target += autoScrollSpeed;
      }
      scroll.current = lerp(scroll.current, scroll.target, scroll.ease);
      medias.forEach((m) => m.update(scroll));
      renderer.render({ scene, camera });
      scroll.last = scroll.current;
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      container.removeEventListener("mousedown", onTouchDown);
      window.removeEventListener("mousemove", onTouchMove);
      window.removeEventListener("mouseup", onTouchUp);
      container.removeEventListener("touchstart", onTouchDown);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchUp);
      container.removeEventListener("wheel", onWheel);
      if (gl.canvas.parentNode === container) {
        container.removeChild(gl.canvas);
      }
    };
  }, [items, bend, borderRadius, scrollSpeed, scrollEase, autoScrollSpeed]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full cursor-grab select-none overflow-hidden active:cursor-grabbing ${className}`}
      aria-label="Virelance campaign showcase gallery"
    />
  );
}
