"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Component, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { cameraFrame, paletteAt } from "@/lib/cameraPath";
import { sceneState } from "@/lib/sceneState";

type Detail = "high" | "low";

function markReady() {
  if (sceneState.ready) return;
  sceneState.ready = true;
  window.dispatchEvent(new Event("iu-ready"));
}

class WebglBoundary extends Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    markReady();
  }
  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

function Sky() {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uTop: { value: new THREE.Color("#07060f") },
      uHorizon: { value: new THREE.Color("#2a1860") },
      uBottom: { value: new THREE.Color("#100818") },
    }),
    [],
  );
  useFrame(() => {
    const p = paletteAt(sceneState.follow ? sceneState.target : 0.16);
    uniforms.uTop.value.set(p.top);
    uniforms.uHorizon.value.set(p.horizon);
    uniforms.uBottom.value.set(p.bottom);
  });
  return (
    <mesh scale={[-1, 1, 1]}>
      <sphereGeometry args={[42, 32, 24]} />
      <shaderMaterial
        ref={mat}
        side={THREE.BackSide}
        uniforms={uniforms}
        vertexShader={`varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`}
        fragmentShader={`varying vec3 vP; uniform vec3 uTop; uniform vec3 uHorizon; uniform vec3 uBottom;
          void main(){ float h = normalize(vP).y * 0.5 + 0.5;
            vec3 c = mix(uBottom, uHorizon, smoothstep(0.0, 0.5, h));
            c = mix(c, uTop, smoothstep(0.45, 1.0, h));
            gl_FragColor = vec4(c, 1.0); }`}
      />
    </mesh>
  );
}

function Lights() {
  const key = useRef<THREE.PointLight>(null);
  const fill = useRef<THREE.PointLight>(null);
  const gold = useRef<THREE.DirectionalLight>(null);
  useFrame(({ scene }) => {
    const p = paletteAt(sceneState.follow ? sceneState.target : 0.16);
    key.current?.color.set(p.key);
    fill.current?.color.set(p.fill);
    gold.current?.color.set(p.gold);
    const fog = scene.fog as THREE.FogExp2 | undefined;
    if (fog) {
      fog.color.set(p.fog);
      const t = sceneState.follow ? sceneState.target : 0.16;
      fog.density = 0.04 + t * 0.03;
    }
  });
  return (
    <>
      <ambientLight intensity={0.18} />
      <pointLight ref={key} position={[1.4, 2.4, 1.6]} intensity={18} distance={12} />
      <pointLight ref={fill} position={[-2.2, 1.2, -1.4]} intensity={10} distance={14} />
      <directionalLight ref={gold} position={[4, 6, 2]} intensity={0.7} />
    </>
  );
}

function gownPoints() {
  const pairs: [number, number][] = [
    [0.02, 0],
    [0.5, 0.02],
    [0.7, 0.22],
    [0.42, 0.62],
    [0.24, 0.98],
    [0.3, 1.24],
    [0.22, 1.46],
    [0.1, 1.58],
    [0.07, 1.66],
  ];
  return pairs.map(([x, y]) => new THREE.Vector2(x, y));
}

function GlassSculpture({ detail }: { detail: Detail }) {
  const gown = useRef<THREE.Mesh>(null);
  const glass = useMemo(
    () => ({
      transmission: detail === "high" ? 0.92 : 0,
      thickness: detail === "high" ? 1.15 : 0.2,
      roughness: 0.07,
      ior: 1.46,
      dispersion: detail === "high" ? 0.18 : 0,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      transparent: true,
      opacity: detail === "high" ? 1 : 0.42,
      attenuationColor: "#c8fff6",
      attenuationDistance: 0.9,
      envMapIntensity: 1,
    }),
    [detail],
  );
  const gownGeo = useMemo(() => new THREE.LatheGeometry(gownPoints(), detail === "high" ? 64 : 32), [detail]);
  useFrame(({ clock }) => {
    const breath = 1 + Math.sin(clock.elapsedTime * 0.85) * 0.012;
    if (gown.current) gown.current.scale.y = breath;
  });
  return (
    <group>
      <mesh ref={gown} geometry={gownGeo} castShadow>
        <meshPhysicalMaterial {...glass} />
      </mesh>
      <mesh position={[0, 1.86, 0.02]} scale={[0.16, 0.2, 0.17]}>
        <sphereGeometry args={[1, 32, 24]} />
        <meshPhysicalMaterial {...glass} />
      </mesh>
      <mesh position={[0, 1.68, 0]}>
        <cylinderGeometry args={[0.055, 0.07, 0.22, 16]} />
        <meshPhysicalMaterial {...glass} />
      </mesh>
      <mesh position={[0, 1.84, -0.08]} scale={[0.17, 0.22, 0.1]}>
        <sphereGeometry args={[1, 24, 16]} />
        <meshPhysicalMaterial {...glass} />
      </mesh>
      <mesh position={[0.045, 1.88, 0.14]} rotation={[0.35, 0.15, 0.25]}>
        <torusGeometry args={[0.028, 0.004, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#1a1030" roughness={0.4} />
      </mesh>
      <mesh position={[-0.045, 1.88, 0.14]} rotation={[0.35, -0.15, -0.25]}>
        <torusGeometry args={[0.028, 0.004, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#1a1030" roughness={0.4} />
      </mesh>
      <mesh position={[0, 1.82, 0.16]} scale={[0.018, 0.028, 0.02]}>
        <sphereGeometry args={[1, 10, 10]} />
        <meshPhysicalMaterial {...glass} />
      </mesh>
      <mesh position={[-0.18, 1.18, 0.04]} rotation={[0.12, 0, 0.16]}>
        <capsuleGeometry args={[0.028, 0.52, 4, 8]} />
        <meshPhysicalMaterial {...glass} />
      </mesh>
      <mesh position={[0.18, 1.18, 0.04]} rotation={[0.12, 0, -0.16]}>
        <capsuleGeometry args={[0.028, 0.52, 4, 8]} />
        <meshPhysicalMaterial {...glass} />
      </mesh>
      <Roots />
      <Garden detail={detail} />
    </group>
  );
}

function Roots() {
  const stems: [number, number, number][] = [
    [0.04, 0.35, 0.7],
    [-0.07, -0.45, 0.9],
    [0.09, 0.2, 0.55],
    [-0.02, 0.7, 1.15],
  ];
  return (
    <group>
      {stems.map(([x, tilt, height], index) => (
        <mesh key={index} position={[x, height * 0.42, 0.03]} rotation={[0.1, 0, tilt]}>
          <cylinderGeometry args={[0.01, 0.018, height, 5]} />
          <meshStandardMaterial color="#145444" emissive="#65f5e3" emissiveIntensity={0.45} />
        </mesh>
      ))}
    </group>
  );
}

function Garden({ detail }: { detail: Detail }) {
  const group = useRef<THREE.Group>(null);
  const count = detail === "high" ? 8 : 4;
  const spots = useMemo(
    () => [
      [0.0, 1.2, 0.1, "#e8a8c5"],
      [-0.08, 1.02, 0.08, "#dcc59a"],
      [0.07, 1.36, 0.08, "#c9b6ff"],
      [-0.04, 0.84, 0.08, "#65f5e3"],
      [0.09, 1.12, 0.07, "#f2c1d4"],
      [-0.07, 1.28, 0.08, "#f0d7b0"],
      [0.02, 0.68, 0.08, "#b7a4ff"],
      [0.06, 0.92, 0.08, "#9cf3e4"],
    ].slice(0, count),
    [count],
  );
  useFrame(({ clock }) => {
    if (!group.current) return;
    const open = sceneState.reduced ? 1 : 0.86 + Math.sin(clock.elapsedTime * 0.35) * 0.06 + sceneState.target * 0.16;
    group.current.children.forEach((child) => child.scale.setScalar(open));
  });
  return (
    <group ref={group}>
      {spots.map(([x, y, z, color], i) => (
        <group key={i} position={[Number(x), Number(y), Number(z)]}>
          <mesh position={[0, -0.08, 0]}>
            <cylinderGeometry args={[0.004, 0.007, 0.16, 5]} />
            <meshStandardMaterial color="#145444" emissive="#65f5e3" emissiveIntensity={0.35} />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.09, 12, 10]} />
            <meshStandardMaterial color={String(color)} emissive={String(color)} emissiveIntensity={2.4} />
          </mesh>
          {[0, 1, 2, 3, 4].map((p) => (
            <mesh key={p} position={[Math.cos((p / 5) * Math.PI * 2) * 0.11, 0.012, Math.sin((p / 5) * Math.PI * 2) * 0.11]} scale={[0.12, 0.04, 0.16]}>
              <sphereGeometry args={[1, 8, 6]} />
              <meshStandardMaterial color={String(color)} emissive={String(color)} emissiveIntensity={1.4} transparent opacity={0.95} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

function Fireflies({ detail }: { detail: Detail }) {
  const ref = useRef<THREE.Points>(null);
  const count = detail === "high" ? 280 : 90;
  const geo = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * 0.42;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = 0.25 + Math.random() * 1.45;
      pos[i * 3 + 2] = Math.sin(a) * r;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, [count]);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.elapsedTime * 0.05;
  });
  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial color="#f7ffe8" size={0.025} transparent opacity={0.85} depthWrite={false} />
    </points>
  );
}

function Grove({ detail }: { detail: Detail }) {
  const canopy = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#176b58", emissive: new THREE.Color("#65f5e3"), emissiveIntensity: 0.25, roughness: 0.6 }),
    [],
  );
  const count = detail === "high" ? 9 : 5;
  const spots = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2 + 0.35;
        const radius = 4.6 + (i % 3) * 0.85;
        return [Math.cos(angle) * radius, Math.sin(angle) * radius, 1.05 + (i % 2) * 0.4] as const;
      }),
    [count],
  );
  useFrame(() => {
    const t = sceneState.follow ? sceneState.target : 0.16;
    canopy.emissiveIntensity = sceneState.reduced ? 0.2 : 0.12 + t * 1.05;
  });
  return (
    <group>
      {spots.map(([x, z, height], index) => (
        <group key={index} position={[x, 0, z]}>
          <mesh position={[0, height * 0.42, 0]}>
            <cylinderGeometry args={[0.035, 0.07, height, 5]} />
            <meshStandardMaterial color="#101c16" />
          </mesh>
          <mesh position={[0, height, 0]} material={canopy} scale={[1.2, 0.7, 1.05]}>
            <sphereGeometry args={[0.46 + (index % 3) * 0.08, detail === "high" ? 18 : 10, 12]} />
          </mesh>
          <mesh position={[0.2, height + 0.16, 0.06]} scale={[0.75, 0.55, 0.7]}>
            <sphereGeometry args={[0.28, detail === "high" ? 14 : 8, 10]} />
            <meshStandardMaterial color="#214e44" emissive="#e8a8c5" emissiveIntensity={0.22} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Streams({ detail }: { detail: Detail }) {
  const ref = useRef<THREE.Points>(null);
  const count = detail === "high" ? 220 : 70;
  const geo = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const angle = (i / count) * Math.PI * 2 * 3;
      const radius = 1.05 + (i % 6) * 0.07;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = (i % 36) * 0.09;
      pos[i * 3 + 2] = Math.sin(angle) * radius;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return geometry;
  }, [count]);
  useFrame((_, delta) => {
    if (!ref.current || sceneState.reduced) return;
    const attr = ref.current.geometry.getAttribute("position") as THREE.BufferAttribute;
    const rise = 0.28 + (sceneState.follow ? sceneState.target : 0.16) * 0.9;
    for (let i = 0; i < attr.count; i += 1) {
      let y = attr.getY(i) + delta * rise;
      if (y > 3.1) y = 0.04;
      attr.setY(i, y);
    }
    attr.needsUpdate = true;
  });
  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial color="#b8fff4" size={detail === "high" ? 0.028 : 0.04} transparent opacity={0.7} depthWrite={false} />
    </points>
  );
}

function GroundBlooms({ detail }: { detail: Detail }) {
  const count = detail === "high" ? 10 : 5;
  const spots = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2 + 0.2;
        const radius = 1.55 + (i % 3) * 0.38;
        return {
          x: Math.cos(angle) * radius,
          z: Math.sin(angle) * radius,
          color: i % 2 === 0 ? "#e8a8c5" : "#65f5e3",
        };
      }),
    [count],
  );
  return (
    <group>
      {spots.map((spot, index) => (
        <group key={index} position={[spot.x, 0.05, spot.z]}>
          <mesh>
            <sphereGeometry args={[0.035, 8, 8]} />
            <meshStandardMaterial color={spot.color} emissive={spot.color} emissiveIntensity={0.55} />
          </mesh>
          {[0, 1, 2, 3, 4].map((petal) => (
            <mesh key={petal} position={[Math.cos((petal / 5) * Math.PI * 2) * 0.07, 0.01, Math.sin((petal / 5) * Math.PI * 2) * 0.07]} rotation={[-Math.PI / 2.4, 0, 0]}>
              <circleGeometry args={[0.04, 6]} />
              <meshBasicMaterial color={spot.color} side={THREE.DoubleSide} transparent opacity={0.72} depthWrite={false} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

function World({ detail }: { detail: Detail }) {
  const motes = useRef<THREE.Points>(null);
  const field = useMemo(() => {
    const n = detail === "high" ? 160 : 50;
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const r = 2.2 + Math.random() * 7;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = Math.random() * 4.2;
      pos[i * 3 + 2] = Math.sin(a) * r;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, [detail]);
  useFrame(({ clock }) => {
    if (motes.current && !sceneState.reduced) motes.current.rotation.y = clock.elapsedTime * 0.02;
  });
  return (
    <group>
      <Water />
      <Mountains />
      <Celestial />
      <Islands />
      <Grove detail={detail} />
      <Streams detail={detail} />
      <GroundBlooms detail={detail} />
      <points ref={motes} geometry={field}>
        <pointsMaterial color="#dcc59a" size={0.03} transparent opacity={0.55} depthWrite={false} />
      </points>
      <Fireflies detail={detail} />
      <Butterflies detail={detail} />
      <Waterfall detail={detail} />
      <Rays />
    </group>
  );
}

function Water() {
  const mat = useRef<THREE.ShaderMaterial>(null);
  useFrame(({ clock }) => {
    if (mat.current) mat.current.uniforms.uTime.value = sceneState.reduced ? 0 : clock.elapsedTime;
  });
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
      <circleGeometry args={[18, 64]} />
      <shaderMaterial
        ref={mat}
        uniforms={{ uTime: { value: 0 } }}
        vertexShader={`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`}
        fragmentShader={`varying vec2 vUv; uniform float uTime;
          void main(){
            vec2 p = vUv - 0.5;
            float r = length(p);
            float wave = sin(r * 48.0 - uTime * 1.4) * 0.5 + 0.5;
            vec3 deep = vec3(0.03, 0.05, 0.08);
            vec3 sheen = vec3(0.40, 0.96, 0.89);
            vec3 c = mix(deep, sheen, wave * 0.18 * (1.0 - smoothstep(0.15, 0.5, r)));
            gl_FragColor = vec4(c, 1.0);
          }`}
      />
    </mesh>
  );
}

function Mountains() {
  const peaks = [
    [-9, 1.2, -7, 2.4],
    [8, 1.6, -8, 2.8],
    [-7, 0.9, 8, 2.1],
    [10, 1.1, 6, 2.2],
  ];
  return (
    <group>
      {peaks.map(([x, y, z, s], index) => (
        <mesh key={index} position={[x, y, z]}>
          <coneGeometry args={[s, s * 1.8, 5]} />
          <meshStandardMaterial color="#17112e" emissive="#65f5e3" emissiveIntensity={0.04} />
        </mesh>
      ))}
    </group>
  );
}

function Celestial() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(() => {
    if (!ref.current) return;
    const t = sceneState.follow ? sceneState.target : 0.16;
    const angle = -0.6 + t * 1.6;
    ref.current.position.set(Math.cos(angle) * 14, 5.5 + t * 3.2, Math.sin(angle) * 14);
    const mat = ref.current.material as THREE.MeshStandardMaterial;
    mat.emissive.set(t > 0.72 ? "#dcc59a" : "#c9d4ea");
    mat.emissiveIntensity = 0.35 + t * 0.8;
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.62, 24, 24]} />
      <meshStandardMaterial color="#f2f7ff" emissive="#c9d4ea" emissiveIntensity={0.5} />
    </mesh>
  );
}

const ISLANDS: [number, number, number][] = [
  [2.4, 3.1, -1.6],
  [-3.1, 3.6, 1.2],
  [0.6, 4.1, 3.3],
];

function Islands() {
  const group = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!group.current || sceneState.reduced) return;
    const time = clock.elapsedTime;
    group.current.children.forEach((child, index) => {
      const home = ISLANDS[index];
      child.position.set(
        home[0] + Math.sin(time * 0.22 + index) * 0.28,
        home[1] + Math.cos(time * 0.16 + index) * 0.14,
        home[2] + Math.sin(time * 0.18 + index * 1.3) * 0.18,
      );
    });
  });
  return (
    <group ref={group}>
      {ISLANDS.map((home, index) => (
        <mesh key={index} position={home} scale={[1.3, 0.18, 0.9]}>
          <icosahedronGeometry args={[0.7, 0]} />
          <meshStandardMaterial color="#1c2438" emissive="#65f5e3" emissiveIntensity={0.12} />
        </mesh>
      ))}
    </group>
  );
}

function Butterflies({ detail }: { detail: Detail }) {
  const group = useRef<THREE.Group>(null);
  const n = detail === "high" ? 14 : 5;
  const seeds = useMemo(
    () =>
      Array.from({ length: n }, (_, i) => ({
        radius: 1.5 + (i % 5) * 0.62,
        height: 0.7 + (i % 4) * 0.48,
        speed: 0.12 + (i % 3) * 0.05,
        phase: i * 0.73,
        color: i % 2 === 0 ? "#f2f7ff" : "#e8a8c5",
      })),
    [n],
  );
  useFrame(({ clock }) => {
    if (!group.current || sceneState.reduced) return;
    const time = clock.elapsedTime;
    group.current.children.forEach((child, i) => {
      const seed = seeds[i];
      const angle = time * seed.speed + seed.phase;
      child.position.set(Math.cos(angle) * seed.radius, seed.height + Math.sin(angle * 2) * 0.2, Math.sin(angle) * seed.radius);
      child.rotation.y = -angle;
      const flap = 0.45 + Math.sin(time * 8 + seed.phase) * 0.4;
      const left = child.children[0];
      const right = child.children[1];
      if (left) left.rotation.z = flap;
      if (right) right.rotation.z = -flap;
    });
  });
  return (
    <group ref={group}>
      {seeds.map((seed) => (
        <group key={seed.phase}>
          <mesh position={[-0.06, 0, 0]}>
            <planeGeometry args={[0.14, 0.07]} />
            <meshBasicMaterial color={seed.color} side={THREE.DoubleSide} transparent opacity={0.72} depthWrite={false} />
          </mesh>
          <mesh position={[0.06, 0, 0]}>
            <planeGeometry args={[0.14, 0.07]} />
            <meshBasicMaterial color={seed.color} side={THREE.DoubleSide} transparent opacity={0.72} depthWrite={false} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Waterfall({ detail }: { detail: Detail }) {
  const ref = useRef<THREE.Points>(null);
  const count = detail === "high" ? 420 : 120;
  const geo = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      pos[i * 3] = (Math.random() - 0.5) * 0.42;
      pos[i * 3 + 1] = Math.random() * 2.6;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 0.22;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return geometry;
  }, [count]);
  useFrame((_, delta) => {
    if (!ref.current || sceneState.reduced) return;
    const attr = ref.current.geometry.getAttribute("position") as THREE.BufferAttribute;
    for (let i = 0; i < attr.count; i += 1) {
      let y = attr.getY(i) - delta * 0.75;
      if (y < 0.02) y = 2.6;
      attr.setY(i, y);
    }
    attr.needsUpdate = true;
  });
  return (
    <points ref={ref} geometry={geo} position={[1.2, 0.05, -0.4]}>
      <pointsMaterial color="#9cf3e4" size={detail === "high" ? 0.03 : 0.045} transparent opacity={0.72} depthWrite={false} />
    </points>
  );
}

function Rays() {
  const mat = useRef<THREE.MeshBasicMaterial>(null);
  useFrame(({ clock }) => {
    if (mat.current && !sceneState.reduced) mat.current.opacity = 0.045 + Math.sin(clock.elapsedTime * 0.35) * 0.018;
  });
  return (
    <mesh position={[0.35, 3.4, 0.15]} rotation={[0.12, 0.35, 0.08]}>
      <coneGeometry args={[1.7, 6.8, 6, 1, true]} />
      <meshBasicMaterial ref={mat} color="#dcc59a" transparent opacity={0.06} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
    </mesh>
  );
}

function Rig() {
  const smoothed = useRef(0);
  useFrame(({ camera }, delta) => {
    const goal = sceneState.follow ? sceneState.target : 0.12;
    const lambda = sceneState.reduced ? 8 : 3.2;
    smoothed.current = THREE.MathUtils.damp(smoothed.current, goal, lambda, delta);
    const pose = sceneState.reduced ? Math.round(smoothed.current * 5) / 5 : smoothed.current;
    const frame = cameraFrame(pose);
    if (!sceneState.follow && !sceneState.reduced) {
      const idle = performance.now() * 0.00015;
      frame.position[0] += Math.sin(idle) * 0.04;
    }
    camera.position.set(frame.position[0], frame.position[1], frame.position[2]);
    camera.lookAt(frame.look[0], frame.look[1], frame.look[2]);
  });
  return null;
}

function Scene({ detail }: { detail: Detail }) {
  return (
    <>
      <Sky />
      <Lights />
      <World detail={detail} />
      <GlassSculpture detail={detail} />
      <Rig />
    </>
  );
}

export function Universe() {
  const [detail, setDetail] = useState<Detail>("low");
  useEffect(() => {
    const apply = () => {
      const next: Detail = window.innerWidth < 760 ? "low" : "high";
      setDetail((prev) => (prev === next ? prev : next));
    };
    apply();
    window.addEventListener("resize", apply);
    return () => window.removeEventListener("resize", apply);
  }, []);
  return (
    <div className="universe" aria-hidden="true">
      <WebglBoundary>
        <Canvas
          dpr={detail === "high" ? [1, 1.5] : [1, 1]}
          camera={{ fov: 38, near: 0.1, far: 80, position: [0, 2.28, 2.55] }}
          gl={{ antialias: detail === "high", alpha: false, powerPreference: "high-performance" }}
          onCreated={({ gl, scene, camera }) => {
            gl.toneMapping = THREE.ACESFilmicToneMapping;
            gl.toneMappingExposure = 1.08;
            gl.outputColorSpace = THREE.SRGBColorSpace;
            scene.fog = new THREE.FogExp2("#140c28", 0.055);
            const pmrem = new THREE.PMREMGenerator(gl);
            scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
            pmrem.dispose();
            gl.compile(scene, camera);
            requestAnimationFrame(() => markReady());
          }}
        >
          <Scene detail={detail} />
        </Canvas>
      </WebglBoundary>
    </div>
  );
}
