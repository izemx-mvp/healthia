import { Float } from "@react-three/drei/core/Float";
import { RoundedBox } from "@react-three/drei/core/RoundedBox";
import type { ReactNode } from "react";

import type { BrandPalette } from "@/lib/brand-colors";

/** Stylised dental objects built from primitives (no model files). */

const white = { color: "white", roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.1 } as const;
const clear = { color: "white", roughness: 0.05, transmission: 0.9, thickness: 0.5, ior: 1.45 } as const;

function Item({ children, position, speed = 1.4 }: { children: ReactNode; position: [number, number, number]; speed?: number }) {
  return (
    <Float speed={speed} rotationIntensity={0.6} floatIntensity={0.9}>
      <group position={position}>{children}</group>
    </Float>
  );
}

function Syringe({ palette }: { palette: BrandPalette }) {
  return (
    <group rotation={[0.3, 0.2, -0.9]} scale={0.55}>
      <mesh>
        <cylinderGeometry args={[0.22, 0.22, 1.5, 32]} />
        <meshPhysicalMaterial {...clear} />
      </mesh>
      <mesh position={[0, -0.15, 0]}>
        <cylinderGeometry args={[0.17, 0.17, 1.1, 32]} />
        <meshPhysicalMaterial color={palette.secondary} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.95, 0]}>
        <coneGeometry args={[0.16, 0.45, 32]} />
        <meshPhysicalMaterial color={palette.primary} roughness={0.3} clearcoat={1} />
      </mesh>
      <mesh position={[0, -0.85, 0]}>
        <cylinderGeometry args={[0.38, 0.38, 0.06, 32]} />
        <meshPhysicalMaterial {...white} />
      </mesh>
      <mesh position={[0, -1.15, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 0.6, 16]} />
        <meshPhysicalMaterial {...white} />
      </mesh>
    </group>
  );
}

function Bottle({ palette }: { palette: BrandPalette }) {
  return (
    <group rotation={[0.2, 0, 0.25]} scale={0.6}>
      <mesh>
        <cylinderGeometry args={[0.42, 0.42, 0.9, 40]} />
        <meshPhysicalMaterial {...white} />
      </mesh>
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.425, 0.425, 0.32, 40]} />
        <meshPhysicalMaterial color={palette.accent} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.62, 0]}>
        <cylinderGeometry args={[0.2, 0.26, 0.34, 32]} />
        <meshPhysicalMaterial color={palette.primary} roughness={0.3} clearcoat={1} />
      </mesh>
      <mesh position={[0, 0.98, 0]}>
        <coneGeometry args={[0.12, 0.42, 32]} />
        <meshPhysicalMaterial {...white} />
      </mesh>
    </group>
  );
}

function Bur({ palette }: { palette: BrandPalette }) {
  return (
    <group rotation={[0.4, 0.3, 0.8]} scale={0.6}>
      <mesh>
        <cylinderGeometry args={[0.07, 0.07, 1.6, 20]} />
        <meshStandardMaterial color="gainsboro" metalness={1} roughness={0.22} />
      </mesh>
      <mesh position={[0, 0.95, 0]}>
        <capsuleGeometry args={[0.13, 0.35, 8, 20]} />
        <meshPhysicalMaterial color={palette.secondary} roughness={0.55} metalness={0.4} />
      </mesh>
      <mesh position={[0, -0.55, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.08, 20]} />
        <meshPhysicalMaterial color={palette.accent} roughness={0.3} />
      </mesh>
    </group>
  );
}

function ShadeTab({ palette }: { palette: BrandPalette }) {
  return (
    <group rotation={[0.1, -0.4, -0.3]} scale={0.6}>
      <RoundedBox args={[0.55, 0.85, 0.16]} radius={0.08} smoothness={4}>
        <meshPhysicalMaterial color="ivory" roughness={0.15} transmission={0.25} thickness={0.3} clearcoat={1} />
      </RoundedBox>
      <mesh position={[0, -0.72, 0]}>
        <boxGeometry args={[0.14, 0.6, 0.08]} />
        <meshPhysicalMaterial color={palette.primary} roughness={0.35} />
      </mesh>
    </group>
  );
}

export function DentalObjects({ palette }: { palette: BrandPalette }) {
  return (
    <>
      <Item position={[-2.3, -1.0, 0.8]}>
        <Syringe palette={palette} />
      </Item>
      <Item position={[2.4, 1.15, 0.4]} speed={1.2}>
        <Bottle palette={palette} />
      </Item>
      <Item position={[1.0, -1.7, 1.0]} speed={1.7}>
        <Bur palette={palette} />
      </Item>
      <Item position={[-0.9, 1.6, 0.6]} speed={1.3}>
        <ShadeTab palette={palette} />
      </Item>
    </>
  );
}
