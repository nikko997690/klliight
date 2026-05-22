import { useRef, useEffect } from 'react';
import * as THREE from 'three';

const vertexShader = `
  #define PI 3.141592653589793
  uniform float time;
  uniform float amplitude;
  uniform float frequency;
  uniform float speed;
  varying vec3 vNormal;

  void main() {
    float wave = amplitude * sin(position.x * frequency + time * speed) * cos(position.y * frequency + time * speed);
    vec3 modifiedPosition = position + normal * wave;
    vNormal = normal;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(modifiedPosition, 1.0);
  }
`;

const fragmentShader = `
  varying vec3 vNormal;

  void main() {
    float intensity = dot(normalize(vNormal), vec3(0.0, 0.0, 1.0));
    gl_FragColor = vec4(1.0, 1.0, 1.0, intensity * 0.8 + 0.2);
  }
`;

export default function WireframeWave() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const waveRef = useRef<THREE.LineSegments | null>(null);
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 30;
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Geometry
    const geometry = new THREE.PlaneGeometry(60, 60, 40, 40);

    // Material
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      wireframe: true,
      transparent: true,
      uniforms: {
        time: { value: 0 },
        amplitude: { value: 2.5 },
        frequency: { value: 0.15 },
        speed: { value: 0.5 },
        opacity: { value: 0.8 },
      },
    });
    materialRef.current = material;

    // Wave mesh
    const wave = new THREE.LineSegments(geometry, material);
    scene.add(wave);
    waveRef.current = wave;

    // Mouse tracking
    let mouseX = 0;
    let mouseY = 0;
    const windowHalfX = window.innerWidth / 2;
    const windowHalfY = window.innerHeight / 2;

    const onMouseMove = (event: MouseEvent) => {
      mouseX = event.clientX - windowHalfX;
      mouseY = event.clientY - windowHalfY;
    };
    document.addEventListener('mousemove', onMouseMove);

    // Animation loop
    const animate = (time: number) => {
      rafRef.current = requestAnimationFrame(animate);

      time *= 0.001;

      if (wave) {
        wave.rotation.y = time * 0.1;
        wave.rotation.x = time * 0.05;
      }

      if (material) {
        material.uniforms.time.value = time;
      }

      const parallaxX = (mouseX - windowHalfX) * 0.0001;
      const parallaxY = (mouseY - windowHalfY) * 0.0001;

      camera.position.x += (parallaxX - camera.position.x) * 0.05;
      camera.position.y += (-parallaxY - camera.position.y) * 0.05;

      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };

    rafRef.current = requestAnimationFrame(animate);

    // Resize handler
    const onResize = () => {
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };
    window.addEventListener('resize', onResize);

    // Cleanup
    return () => {
      cancelAnimationFrame(rafRef.current);
      document.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      title="3D Wireframe Wave Visualization"
      style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '60%',
        height: '100%',
        zIndex: 1,
      }}
    />
  );
}
