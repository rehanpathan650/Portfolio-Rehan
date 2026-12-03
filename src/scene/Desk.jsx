import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { MathUtils, Vector2, Vector3 } from "three";
import { codeTexture, contribTexture } from "./textures";

/*
  A stylized developer desk built only from primitives.
  Desk top surface is at y = 0; +z faces the camera.
*/

const WOOD = "#b98a5e";
const reduceMotion =
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

function Clay({ color, rough = 0.6, ...rest }) {
  return <meshStandardMaterial color={color} roughness={rough} {...rest} />;
}

/* ---------- desk ---------- */
function Table() {
  const legs = [
    [-3.0, -1.2],
    [3.0, -1.2],
    [-3.0, 1.2],
    [3.0, 1.2],
  ];
  return (
    <group>
      <RoundedBox args={[6.6, 0.16, 2.8]} radius={0.05} position={[0, -0.08, 0]} receiveShadow castShadow>
        <Clay color={WOOD} rough={0.7} />
      </RoundedBox>
      {legs.map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, -1.45, z]} castShadow>
          <boxGeometry args={[0.13, 2.6, 0.13]} />
          <Clay color="#2c2b29" rough={0.5} />
        </mesh>
      ))}
      {/* desk mat */}
      <RoundedBox args={[2.6, 0.02, 1.05]} radius={0.01} position={[0.75, 0.01, 0.4]} receiveShadow>
        <Clay color="#3a4a40" rough={0.9} />
      </RoundedBox>
    </group>
  );
}

/* ---------- monitor ---------- */
function Monitor() {
  const tex = useMemo(() => codeTexture(), []);
  return (
    <group position={[0.2, 0, -0.75]}>
      <mesh position={[0, 0.02, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.4, 0.44, 0.04, 48]} />
        <Clay color="#dcd8d0" rough={0.35} />
      </mesh>
      <mesh position={[0, 0.3, -0.02]} castShadow>
        <boxGeometry args={[0.1, 0.56, 0.07]} />
        <Clay color="#cfcac1" rough={0.35} />
      </mesh>
      <RoundedBox args={[2.34, 1.4, 0.09]} radius={0.04} position={[0, 1.12, 0]} castShadow>
        <Clay color="#e9e5dc" rough={0.35} />
      </RoundedBox>
      <mesh position={[0, 1.13, 0.047]}>
        <planeGeometry args={[2.2, 1.27]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
    </group>
  );
}

/* ---------- keyboard ---------- */
function Keyboard() {
  const keys = useMemo(() => {
    const out = [];
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 14; c++) out.push([-0.65 + c * 0.1, 0.0, -0.15 + r * 0.1]);
    }
    return out;
  }, []);
  return (
    <group position={[0.3, 0.03, 0.4]}>
      <RoundedBox args={[1.5, 0.045, 0.46]} radius={0.02} castShadow receiveShadow>
        <Clay color="#efece5" rough={0.45} />
      </RoundedBox>
      {keys.map((p, i) => (
        <RoundedBox key={i} args={[0.082, 0.035, 0.082]} radius={0.012} smoothness={2} position={[p[0], 0.035, p[2]]}>
          <Clay color="#fbfaf6" rough={0.4} />
        </RoundedBox>
      ))}
      {/* space bar */}
      <RoundedBox args={[0.6, 0.035, 0.07]} radius={0.012} smoothness={2} position={[0, 0.035, 0.25 - 0.06]}>
        <Clay color="#fbfaf6" rough={0.4} />
      </RoundedBox>
    </group>
  );
}

/* ---------- laptop ---------- */
function Laptop() {
  const tex = useMemo(() => contribTexture(), []);
  return (
    <group position={[-1.75, 0, -0.1]} rotation={[0, 0.38, 0]}>
      <RoundedBox args={[1.3, 0.05, 0.88]} radius={0.02} position={[0, 0.025, 0]} castShadow receiveShadow>
        <Clay color="#c8c5bf" rough={0.3} metalness={0.3} />
      </RoundedBox>
      <mesh position={[0, 0.052, -0.06]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.12, 0.42]} />
        <Clay color="#3a3c40" rough={0.8} />
      </mesh>
      <mesh position={[0, 0.052, 0.29]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.42, 0.2]} />
        <Clay color="#b6b3ad" rough={0.5} />
      </mesh>
      {/* lid hinged at the back edge */}
      <group position={[0, 0.05, -0.43]} rotation={[-0.22, 0, 0]}>
        <RoundedBox args={[1.3, 0.86, 0.04]} radius={0.02} position={[0, 0.43, 0]} castShadow>
          <Clay color="#c8c5bf" rough={0.3} metalness={0.3} />
        </RoundedBox>
        <mesh position={[0, 0.44, 0.021]}>
          <planeGeometry args={[1.18, 0.74]} />
          <meshBasicMaterial map={tex} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

/* ---------- books + graduation cap ---------- */
function Books() {
  const tassel = useRef();
  useFrame((s) => {
    if (tassel.current && !reduceMotion) tassel.current.rotation.z = Math.sin(s.clock.elapsedTime * 1.6) * 0.08;
  });
  return (
    <group position={[-2.6, 0, -0.55]} rotation={[0, 0.25, 0]}>
      <RoundedBox args={[1.0, 0.2, 0.72]} radius={0.03} position={[0, 0.1, 0]} castShadow receiveShadow>
        <Clay color="#c8553d" />
      </RoundedBox>
      <RoundedBox args={[0.94, 0.18, 0.68]} radius={0.03} position={[0.03, 0.29, 0]} rotation={[0, -0.08, 0]} castShadow receiveShadow>
        <Clay color="#2f4b7c" />
      </RoundedBox>
      <RoundedBox args={[0.9, 0.18, 0.66]} radius={0.03} position={[-0.02, 0.47, 0.01]} rotation={[0, 0.06, 0]} castShadow receiveShadow>
        <Clay color="#e8c547" />
      </RoundedBox>
      {/* cap */}
      <group position={[0, 0.56, 0]}>
        <mesh position={[0, 0.08, 0]} castShadow>
          <cylinderGeometry args={[0.24, 0.26, 0.16, 32]} />
          <Clay color="#1f1f22" rough={0.7} />
        </mesh>
        <mesh position={[0, 0.17, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <boxGeometry args={[0.66, 0.03, 0.66]} />
          <Clay color="#232326" rough={0.7} />
        </mesh>
        <mesh position={[0, 0.195, 0]}>
          <sphereGeometry args={[0.03, 16, 16]} />
          <Clay color="#d4a537" metalness={0.6} rough={0.3} />
        </mesh>
        <group ref={tassel} position={[0.42, 0.18, 0]}>
          <mesh position={[0, -0.12, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.24, 8]} />
            <Clay color="#d4a537" metalness={0.5} rough={0.4} />
          </mesh>
          <mesh position={[0, -0.26, 0]}>
            <coneGeometry args={[0.04, 0.09, 12]} />
            <Clay color="#d4a537" metalness={0.5} rough={0.4} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

/* ---------- plant ---------- */
function Plant() {
  const leaves = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        const tilt = 0.55 + (i % 3) * 0.18;
        return { a, tilt, len: 0.42 + (i % 2) * 0.12 };
      }),
    [],
  );
  const plant = useRef();
  useFrame((s) => {
    if (plant.current && !reduceMotion) plant.current.rotation.z = Math.sin(s.clock.elapsedTime * 0.7) * 0.025;
  });
  return (
    <group position={[-2.75, 0, 0.55]}>
      <mesh position={[0, 0.19, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.24, 0.17, 0.38, 32]} />
        <Clay color="#c0683f" rough={0.85} />
      </mesh>
      <mesh position={[0, 0.38, 0]} castShadow>
        <torusGeometry args={[0.24, 0.035, 12, 32]} />
        <Clay color="#b25d37" rough={0.85} />
      </mesh>
      <mesh position={[0, 0.37, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.22, 24]} />
        <Clay color="#3d2b20" rough={1} />
      </mesh>
      <group ref={plant} position={[0, 0.38, 0]}>
        {leaves.map(({ a, tilt, len }, i) => (
          <group key={i} rotation={[0, a, 0]}>
            <mesh position={[0, len * 0.45, len * 0.32]} rotation={[tilt, 0, 0]} scale={[0.09, len / 2, 0.025]} castShadow>
              <sphereGeometry args={[1, 16, 12]} />
              <Clay color={i % 2 ? "#4f8a4b" : "#5f9c55"} rough={0.6} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

/* ---------- trophy ---------- */
function Trophy() {
  const cupProfile = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 16; i++) {
      const t = i / 16;
      pts.push(new Vector2(0.05 + Math.sin(t * Math.PI * 0.5) * 0.28, t * 0.42));
    }
    return pts;
  }, []);
  const gold = <meshStandardMaterial color="#d4a537" metalness={1} roughness={0.22} />;
  return (
    <group position={[2.15, 0, -0.6]}>
      <RoundedBox args={[0.52, 0.24, 0.42]} radius={0.02} position={[0, 0.12, 0]} castShadow receiveShadow>
        <Clay color="#2a2a2c" rough={0.5} />
      </RoundedBox>
      <mesh position={[0, 0.36, 0]} castShadow>
        <cylinderGeometry args={[0.04, 0.07, 0.24, 24]} />
        {gold}
      </mesh>
      <mesh position={[0, 0.47, 0]} castShadow>
        <latheGeometry args={[cupProfile, 48]} />
        <meshStandardMaterial color="#d4a537" metalness={1} roughness={0.22} side={2} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.33, 0.7, 0]} rotation={[0, 0, s * -Math.PI / 2]} castShadow>
          <torusGeometry args={[0.1, 0.022, 12, 24, Math.PI]} />
          {gold}
        </mesh>
      ))}
    </group>
  );
}

/* ---------- lamp ---------- */
function Lamp() {
  return (
    <group position={[2.8, 0, -0.85]}>
      <mesh position={[0, 0.03, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.24, 0.27, 0.06, 32]} />
        <Clay color="#3a3d41" rough={0.4} metalness={0.4} />
      </mesh>
      <mesh position={[-0.12, 0.55, 0]} rotation={[0, 0, 0.25]} castShadow>
        <cylinderGeometry args={[0.025, 0.025, 1.05, 12]} />
        <Clay color="#3a3d41" rough={0.4} metalness={0.4} />
      </mesh>
      <group position={[-0.28, 1.08, 0.05]} rotation={[0.2, 0, 0.9]}>
        <mesh castShadow>
          <coneGeometry args={[0.24, 0.4, 32, 1, true]} />
          <meshStandardMaterial color="#8a8d90" metalness={0.8} roughness={0.25} side={2} />
        </mesh>
        <mesh position={[0, -0.12, 0]}>
          <sphereGeometry args={[0.1, 24, 24]} />
          <meshStandardMaterial color="#fff2d6" emissive="#ffe2b0" emissiveIntensity={4} toneMapped={false} />
        </mesh>
        <pointLight position={[0, -0.3, 0]} intensity={2.2} distance={4} color="#ffd9a8" />
      </group>
    </group>
  );
}

/* ---------- mug ---------- */
function Mug() {
  return (
    <group position={[2.25, 0, 0.3]} rotation={[0, -0.6, 0]}>
      <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.17, 0.16, 0.36, 32]} />
        <Clay color="#f4f2ee" rough={0.3} />
      </mesh>
      <mesh position={[0, 0.34, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.15, 24]} />
        <Clay color="#4a2f22" rough={0.2} />
      </mesh>
      <mesh position={[0.19, 0.19, 0]} castShadow>
        <torusGeometry args={[0.08, 0.025, 12, 24]} />
        <Clay color="#f4f2ee" rough={0.3} />
      </mesh>
    </group>
  );
}

/* ---------- rubber duck (eyes follow the cursor) ---------- */
function Duck() {
  const pupils = [useRef(), useRef()];
  const eyes = [useRef(), useRef()];
  const tmp = useMemo(() => ({ look: new Vector3(), eye: new Vector3(), dir: new Vector3() }), []);
  const bob = useRef();

  useFrame((state) => {
    const { camera, pointer, clock } = state;
    // a point in front of the camera, shifted by the cursor
    tmp.look.set(pointer.x * 2.2, pointer.y * 1.4, -1).applyMatrix4(camera.matrixWorld);
    eyes.forEach((eye, i) => {
      const p = pupils[i].current;
      if (!eye.current || !p) return;
      eye.current.getWorldPosition(tmp.eye);
      tmp.dir.subVectors(tmp.look, tmp.eye).normalize().multiplyScalar(0.05);
      // convert world offset into the eye's local space
      tmp.eye.add(tmp.dir);
      eye.current.worldToLocal(tmp.eye);
      p.position.x = MathUtils.lerp(p.position.x, tmp.eye.x, 0.2);
      p.position.y = MathUtils.lerp(p.position.y, tmp.eye.y, 0.2);
      p.position.z = MathUtils.lerp(p.position.z, tmp.eye.z, 0.2);
    });
    if (bob.current && !reduceMotion) bob.current.rotation.z = Math.sin(clock.elapsedTime * 1.1) * 0.04;
  });

  const yellow = <meshStandardMaterial color="#f5c63c" roughness={0.35} />;
  return (
    <group position={[1.45, 0.02, 0.35]} rotation={[0, -0.45, 0]}>
      <group ref={bob}>
        <mesh position={[0, 0.25, 0]} scale={[1, 0.78, 1.2]} castShadow>
          <sphereGeometry args={[0.3, 32, 24]} />
          {yellow}
        </mesh>
        <mesh position={[0, 0.36, -0.36]} rotation={[-1.0, 0, 0]} castShadow>
          <coneGeometry args={[0.1, 0.22, 20]} />
          {yellow}
        </mesh>
        <mesh position={[0, 0.6, 0.12]} castShadow>
          <sphereGeometry args={[0.2, 32, 24]} />
          {yellow}
        </mesh>
        <mesh position={[0, 0.56, 0.31]} scale={[1.1, 0.42, 1.15]} castShadow>
          <sphereGeometry args={[0.1, 24, 16]} />
          <meshStandardMaterial color="#ee8a3a" roughness={0.4} />
        </mesh>
        {[-1, 1].map((s, i) => (
          <group key={s} ref={eyes[i]} position={[s * 0.085, 0.66, 0.27]}>
            <mesh>
              <sphereGeometry args={[0.058, 24, 16]} />
              <meshStandardMaterial color="#ffffff" roughness={0.2} />
            </mesh>
            <mesh ref={pupils[i]} position={[0, 0, 0.05]}>
              <sphereGeometry args={[0.027, 16, 12]} />
              <meshStandardMaterial color="#141414" roughness={0.2} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

export default function Desk() {
  return (
    <group>
      <Table />
      <Monitor />
      <Keyboard />
      <Laptop />
      <Books />
      <Plant />
      <Trophy />
      <Lamp />
      <Mug />
      <Duck />
    </group>
  );
}
