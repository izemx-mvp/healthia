import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

/**
 * R3F hero: the Sinnova S-ribbon as a glossy tube drawing the outline of a tooth, cyan → navy,
 * slowly turning and leaning toward the pointer. dpr ≤ 1.5, rendering paused off-screen.
 * three + @react-three/fiber only (no drei) to keep the chunk small.
 */

const CYAN = new THREE.Color("#1AB6E8");
const BLUE = new THREE.Color("#177DC1");
const NAVY = new THREE.Color("#273482");

function ribbonCurve() {
  // An S that wraps the crown and the two roots of a tooth.
  const pts = [
    [-1.9, -2.2, 0.2],
    [-1.5, -0.6, -0.4],
    [-1.6, 0.9, 0.3],
    [-0.9, 1.8, 0.6],
    [0, 1.45, 0],
    [0.9, 1.8, -0.6],
    [1.6, 0.9, -0.3],
    [1.4, -0.4, 0.4],
    [0.6, -0.5, 0.6],
    [0, -1.2, 0],
    [-0.5, -0.4, -0.5],
    [-0.2, 0.4, -0.2],
    [0.9, 0.1, 0.4],
    [1.2, -1.6, 0.1],
    [1.9, -2.4, -0.3],
  ].map(([x, y, z]) => new THREE.Vector3(x, y, z));
  return new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.5);
}

function Ribbon({ onReady }: { onReady: () => void }) {
  const group = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  const geometry = useMemo(() => {
    const curve = ribbonCurve();
    const geo = new THREE.TubeGeometry(curve, 360, 0.2, 28, false);
    // Flatten the tube into a ribbon and paint a cyan → blue → navy gradient along it.
    geo.scale(1, 1, 0.55);
    const colors: number[] = [];
    const uv = geo.attributes["uv"] as THREE.BufferAttribute;
    const c = new THREE.Color();
    for (let i = 0; i < uv.count; i++) {
      const t = uv.getX(i);
      if (t < 0.45) c.lerpColors(CYAN, BLUE, t / 0.45);
      else c.lerpColors(BLUE, NAVY, (t - 0.45) / 0.55);
      colors.push(c.r, c.g, c.b);
    }
    geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    return geo;
  }, []);

  useEffect(() => {
    onReady();
    return () => geometry.dispose();
  }, [geometry, onReady]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    g.rotation.y += (pointer.x * 0.5 + Math.sin(t * 0.25) * 0.35 - g.rotation.y) * Math.min(1, delta * 2);
    g.rotation.x += (-pointer.y * 0.25 - g.rotation.x) * Math.min(1, delta * 2);
    g.position.y = Math.sin(t * 0.6) * 0.08;
  });

  return (
    <group ref={group} position-x={0.9} scale={0.92}>
      <mesh geometry={geometry}>
        <meshPhysicalMaterial vertexColors roughness={0.22} metalness={0.1} clearcoat={1} clearcoatRoughness={0.15} />
      </mesh>
      <mesh position={[2.05, 2.05, 0.2]}>
        <sphereGeometry args={[0.16, 32, 32]} />
        <meshStandardMaterial color={CYAN} emissive={CYAN} emissiveIntensity={0.9} />
      </mesh>
    </group>
  );
}

export default function HeroScene({ onReady }: { onReady: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(Boolean(e?.isIntersecting)));
    io.observe(el);
    const onVis = () => setVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div ref={wrap} className="size-full">
      <Canvas
        dpr={[1, 1.5]}
        frameloop={visible ? "always" : "never"}
        camera={{ position: [0, 0, 10.5], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ pointerEvents: "none" }}
        eventSource={document.body}
        eventPrefix="client"
      >
        <ambientLight intensity={0.55} />
        <directionalLight position={[4, 5, 6]} intensity={2.2} />
        <pointLight position={[-4, -2, 3]} intensity={18} color="#1AB6E8" />
        <Ribbon onReady={onReady} />
      </Canvas>
    </div>
  );
}
