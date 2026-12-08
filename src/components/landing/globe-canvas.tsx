import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import earthAsset from "@/assets/earth-atmosphere.jpg.asset.json";

interface RouteDefinition {
  from: [number, number];
  to: [number, number];
  color: number;
  offset: number;
}

const ROUTES: RouteDefinition[] = [
  { from: [51.95, 4.14], to: [1.35, 103.82], color: 0x62f5a5, offset: 0.1 },
  { from: [31.23, 121.47], to: [53.55, 9.99], color: 0x62f5a5, offset: 0.5 },
  { from: [40.71, -74.0], to: [51.95, 4.14], color: 0xffc45e, offset: 0.8 },
  { from: [25.2, 55.27], to: [53.55, 9.99], color: 0x62f5a5, offset: 0.3 },
  { from: [35.68, 139.69], to: [1.35, 103.82], color: 0x62f5a5, offset: 0.65 },
  { from: [-23.96, -46.33], to: [51.95, 4.14], color: 0x62f5a5, offset: 0.9 },
];

function toPoint(latitude: number, longitude: number, radius = 1.37): THREE.Vector3 {
  const phi = (90 - latitude) * Math.PI / 180;
  const theta = (longitude + 180) * Math.PI / 180;
  return new THREE.Vector3(-radius * Math.sin(phi) * Math.cos(theta), radius * Math.cos(phi), radius * Math.sin(phi) * Math.sin(theta));
}

export default function GlobeCanvas(): React.JSX.Element {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0.25, 4.5);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);
    renderer.domElement.setAttribute("aria-label", "Interactive 3D Earth with animated cargo routes between countries");
    renderer.domElement.setAttribute("role", "img");

    const globe = new THREE.Group();
    globe.rotation.y = -1.4;
    globe.rotation.z = -0.16;
    scene.add(globe);

    const texture = new THREE.TextureLoader().load(earthAsset.url);
    texture.colorSpace = THREE.SRGBColorSpace;
    const sphereGeometry = new THREE.SphereGeometry(1.35, 96, 96);
    const sphereMaterial = new THREE.MeshPhongMaterial({ map: texture, shininess: 7, specular: new THREE.Color(0x254b40) });
    globe.add(new THREE.Mesh(sphereGeometry, sphereMaterial));

    const atmosphereGeometry = new THREE.SphereGeometry(1.49, 64, 64);
    const atmosphereMaterial = new THREE.ShaderMaterial({
      vertexShader: "varying vec3 vNormal; void main(){ vNormal = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: "varying vec3 vNormal; void main(){ float intensity = pow(0.72 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.0); gl_FragColor = vec4(0.18, 0.95, 0.58, 1.0) * intensity; }",
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true,
    });
    scene.add(new THREE.Mesh(atmosphereGeometry, atmosphereMaterial));

    scene.add(new THREE.AmbientLight(0xb8d8cc, 1.2));
    const sunlight = new THREE.DirectionalLight(0xffffff, 2.4);
    sunlight.position.set(3, 2, 4);
    scene.add(sunlight);
    const rim = new THREE.DirectionalLight(0x38e394, 1.8);
    rim.position.set(-4, 0, -2);
    scene.add(rim);

    const pulses: { object: THREE.Group; curve: THREE.QuadraticBezierCurve3; offset: number }[] = [];
    const markerGeometry = new THREE.SphereGeometry(0.013, 12, 12);
    ROUTES.forEach((route) => {
      const start = toPoint(...route.from);
      const end = toPoint(...route.to);
      const middle = start.clone().lerp(end, 0.5).normalize().multiplyScalar(1.35 + start.distanceTo(end) * 0.24);
      const curve = new THREE.QuadraticBezierCurve3(start, middle, end);
      const geometry = new THREE.BufferGeometry().setFromPoints(curve.getPoints(160));
      const material = new THREE.LineBasicMaterial({ color: route.color, transparent: true, opacity: 0.52, blending: THREE.AdditiveBlending, depthWrite: false });
      globe.add(new THREE.Line(geometry, material));
      const markerMaterial = new THREE.MeshBasicMaterial({ color: route.color });
      const origin = new THREE.Mesh(markerGeometry, markerMaterial);
      origin.position.copy(start);
      globe.add(origin);
      const destination = new THREE.Mesh(markerGeometry, markerMaterial);
      destination.position.copy(end);
      globe.add(destination);
      const pulse = new THREE.Group();
      pulse.add(new THREE.Mesh(new THREE.SphereGeometry(0.018, 12, 12), markerMaterial));
      const haloMaterial = new THREE.MeshBasicMaterial({ color: route.color, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false });
      pulse.add(new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 16), haloMaterial));
      globe.add(pulse);
      pulses.push({ object: pulse, curve, offset: route.offset });
    });

    const starPositions = new Float32Array(900 * 3);
    for (let i = 0; i < 900; i += 1) {
      const point = new THREE.Vector3().randomDirection().multiplyScalar(7 + Math.random() * 7);
      starPositions.set([point.x, point.y, point.z], i * 3);
    }
    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const starMaterial = new THREE.PointsMaterial({ color: 0xc8ffe1, size: 0.014, transparent: true, opacity: 0.35 });
    scene.add(new THREE.Points(starGeometry, starMaterial));

    const controls = new OrbitControls(camera, renderer.domElement);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    controls.enableDamping = true;
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.autoRotate = !reduceMotion;
    controls.autoRotateSpeed = 0.55;
    renderer.domElement.style.touchAction = "pan-y";

    const resize = (): void => {
      const width = mount.clientWidth;
      const height = mount.clientHeight;
      renderer.setSize(width, height);
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(mount);
    resize();

    let isVisible = true;
    const visibilityObserver = new IntersectionObserver(([entry]) => { isVisible = entry?.isIntersecting ?? true; });
    visibilityObserver.observe(mount);
    const clock = new THREE.Clock();
    let frame = 0;
    const animate = (): void => {
      frame = requestAnimationFrame(animate);
      if (!isVisible || document.hidden) return;
      const time = clock.getElapsedTime();
      pulses.forEach((pulse) => pulse.object.position.copy(pulse.curve.getPoint(reduceMotion ? pulse.offset : (time * 0.09 + pulse.offset) % 1)));
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      visibilityObserver.disconnect();
      controls.dispose();
      texture.dispose();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points || object instanceof THREE.Line) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={mountRef} className="h-[420px] w-full cursor-grab active:cursor-grabbing sm:h-[540px]" />;
}
