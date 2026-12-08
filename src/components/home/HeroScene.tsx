import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei/core/Float";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

import type { BrandPalette } from "@/lib/brand-colors";

import { DentalObjects } from "./HeroSceneObjects";

/** S-shaped path echoing the "H" ribbon of the logo. */
const PATH = new THREE.CatmullRomCurve3([
  new THREE.Vector3(-3.6, 1.5, -0.4),
  new THREE.Vector3(-1.9, 1.35, 0.2),
  new THREE.Vector3(-0.55, 0.7, 0),
  new THREE.Vector3(0.55, -0.35, -0.2),
  new THREE.Vector3(1.9, -1.05, 0.15),
  new THREE.Vector3(3.6, -1.25, -0.3),
]);
const SEGMENTS = 220;
const WIDTH = 1.05;

function Ribbon({ palette }: { palette: BrandPalette }) {
  const mesh = useRef<THREE.Mesh>(null);
  const { geometry, frames } = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array((SEGMENTS + 1) * 2 * 3);
    const colors = new Float32Array((SEGMENTS + 1) * 2 * 3);
    const indices: number[] = [];
    const stops = [new THREE.Color(palette.accent), new THREE.Color(palette.secondary), new THREE.Color(palette.primary)];
    const pts = PATH.getSpacedPoints(SEGMENTS);
    const tangents = pts.map((_, i) => PATH.getTangentAt(i / SEGMENTS));
    for (let i = 0; i <= SEGMENTS; i++) {
      const u = i / SEGMENTS;
      const c =
        u < 0.5 ? stops[0]!.clone().lerp(stops[1]!, u * 2) : stops[1]!.clone().lerp(stops[2]!, (u - 0.5) * 2);
      colors.set([c.r, c.g, c.b, c.r, c.g, c.b], i * 6);
      if (i < SEGMENTS) {
        const a = i * 2;
        indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
    }
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    geo.setIndex(indices);
    return { geometry: geo, frames: { pts, tangents } };
  }, [palette]);

  const side = useMemo(() => new THREE.Vector3(), []);
  const perp = useMemo(() => new THREE.Vector3(), []);
  const z = useMemo(() => new THREE.Vector3(0, 0, 1), []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const pos = geometry.getAttribute("position") as THREE.BufferAttribute;
    for (let i = 0; i <= SEGMENTS; i++) {
      const u = i / SEGMENTS;
      const p = frames.pts[i]!;
      const tan = frames.tangents[i]!;
      perp.crossVectors(tan, z).normalize();
      const twist = 0.55 * Math.sin(u * Math.PI * 1.6 + t * 0.6);
      side.copy(perp).multiplyScalar(Math.cos(twist)).addScaledVector(z, Math.sin(twist));
      const wave = 0.12 * Math.sin(u * 6 + t * 0.9);
      const w = WIDTH * (0.75 + 0.25 * Math.sin(u * Math.PI));
      pos.setXYZ(i * 2, p.x + side.x * w * 0.5, p.y + side.y * w * 0.5 + wave, p.z + side.z * w * 0.5);
      pos.setXYZ(i * 2 + 1, p.x - side.x * w * 0.5, p.y - side.y * w * 0.5 + wave, p.z - side.z * w * 0.5);
    }
    pos.needsUpdate = true;
    geometry.computeVertexNormals();
    if (mesh.current) mesh.current.rotation.z = Math.sin(t * 0.25) * 0.04;
  });

  return (
    <mesh ref={mesh} geometry={geometry}>
      <meshPhysicalMaterial
        vertexColors
        side={THREE.DoubleSide}
        roughness={0.18}
        metalness={0.05}
        clearcoat={1}
        clearcoatRoughness={0.08}
        transmission={0.08}
        thickness={0.4}
        ior={1.4}
      />
    </mesh>
  );
}

/** Soft studio lighting from three's procedural RoomEnvironment (no external HDR file). */
function StudioEnvironment() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const env = pmrem.fromScene(room, 0.04).texture;
    scene.environment = env;
    scene.environmentIntensity = 0.9;
    return () => {
      scene.environment = null;
      env.dispose();
      room.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  return null;
}

function CameraRig() {
  useFrame(({ camera, pointer }) => {
    camera.position.x += (pointer.x * 0.45 - camera.position.x) * 0.04;
    camera.position.y += (pointer.y * 0.3 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

/** Hero WebGL scene. Default export: loaded with React.lazy, client only. */
export default function HeroScene({ palette, active }: { palette: BrandPalette; active: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 6.2], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 4, 5]} intensity={1.1} />
      <Float speed={1.1} rotationIntensity={0.15} floatIntensity={0.35}>
        <Ribbon palette={palette} />
      </Float>
      <DentalObjects palette={palette} />
      <StudioEnvironment />
      <CameraRig />
    </Canvas>
  );
}
