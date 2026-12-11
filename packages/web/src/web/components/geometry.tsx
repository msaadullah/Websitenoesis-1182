import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Geometry({ active }: { active: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!active || !ref.current) return;
    const el = ref.current;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setClearColor(0, 0);
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(6, 5, 8);
    camera.lookAt(0, 0.1, 0);
    scene.add(new THREE.AmbientLight(0xc4efde, 2));
    const light = new THREE.DirectionalLight(0xffffff, 4);
    light.position.set(3, 6, 4);
    scene.add(light);
    const glow = new THREE.PointLight(0x38fa9e, 25);
    glow.position.set(-3, 2, 1);
    scene.add(glow);
    const group = new THREE.Group();
    scene.add(group);
    const geometry = new THREE.BoxGeometry(2.3, 0.38, 2.3);
    const material = new THREE.MeshPhysicalMaterial({
      color: 0x06855b,
      metalness: 0.18,
      roughness: 0.18,
      transparent: true,
      opacity: 0.83,
      clearcoat: 1,
    });
    const edges = new THREE.EdgesGeometry(geometry);
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x78ecc0,
      transparent: true,
      opacity: 0.65,
    });
    for (let i = 0; i < 5; i++) {
      const slab = new THREE.Mesh(geometry, material);
      slab.position.y = (i - 2) * 0.7;
      slab.rotation.y = i * 0.15;
      slab.add(new THREE.LineSegments(edges, lineMaterial));
      group.add(slab);
    }
    const ringGeo = new THREE.TorusGeometry(2.7, 0.007, 6, 100);
    const ring = new THREE.Mesh(ringGeo, lineMaterial);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -1.7;
    scene.add(ring);
    let frame = 0;
    let pointer = 0;
    let visible = true;
    const resize = () => {
      const w = el.clientWidth,
        h = el.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    resize();
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    intersection.observe(el);
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      pointer = ((e.clientX - r.left) / r.width - 0.5) * 0.3;
    };
    el.addEventListener("pointermove", move);
    const start = performance.now();
    const draw = () => {
      frame = requestAnimationFrame(draw);
      if (!visible || document.hidden) return;
      const t = (performance.now() - start) / 1000;
      group.rotation.y = Math.sin(t * 0.12) * 0.15 + pointer;
      group.position.y = Math.sin(t * 0.7) * 0.05;
      renderer.render(scene, camera);
    };
    draw();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      intersection.disconnect();
      el.removeEventListener("pointermove", move);
      geometry.dispose();
      edges.dispose();
      material.dispose();
      lineMaterial.dispose();
      ringGeo.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [active]);
  return <div className="webgl" ref={ref} aria-hidden="true" />;
}
