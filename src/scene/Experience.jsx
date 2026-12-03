import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { Bloom, DepthOfField, EffectComposer, Vignette } from "@react-three/postprocessing";
import { MathUtils, Vector3 } from "three";
import Avatar from "./Avatar";
import Desk from "./Desk";
import { SHOTS, ease, rig } from "./shots";
import { skyTexture } from "./textures";

const MOBILE = 820;

// Working vectors for the single camera rig (module scope: mutated every frame)
const state = {
  pos: new Vector3(...SHOTS.hero.pos),
  target: new Vector3(...SHOTS.hero.target),
  focus: new Vector3(...SHOTS.hero.focus),
  goalPos: new Vector3(),
  goalTarget: new Vector3(),
  goalFocus: new Vector3(),
  a: { pos: new Vector3(), target: new Vector3(), focus: new Vector3() },
  b: { pos: new Vector3(), target: new Vector3(), focus: new Vector3() },
};

// resolve a named stop into vectors (phones: centred, camera pulled back)
function resolve(name, out, narrow) {
  const key = name === "hero" && rig.avatar ? "heroAvatar" : name;
  const shot = SHOTS[key] || SHOTS.hero;
  out.focus.set(...shot.focus);
  if (narrow) {
    out.target.copy(out.focus);
    out.pos.set(...shot.pos).sub(out.target).multiplyScalar(1.65).add(out.target);
  } else {
    out.target.set(...shot.target);
    out.pos.set(...shot.pos);
  }
}

function CameraRig({ dof }) {
  const { camera, size, pointer } = useThree();

  useFrame((_, dt) => {
    const narrow = size.width < MOBILE;
    resolve(rig.from, state.a, narrow);
    resolve(rig.to, state.b, narrow);

    // scroll-scrubbed path between the two stops, eased at both ends
    const e = ease(rig.t);
    state.goalPos.lerpVectors(state.a.pos, state.b.pos, e);
    state.goalTarget.lerpVectors(state.a.target, state.b.target, e);
    state.goalFocus.lerpVectors(state.a.focus, state.b.focus, e);
    // lift the camera slightly mid-glide so it arcs instead of cutting through
    state.goalPos.y += Math.sin(e * Math.PI) * 0.25;

    // light damping on top smooths out coarse mouse-wheel steps
    const d = Math.min(dt, 0.05);
    const k = 4.5;
    state.pos.x = MathUtils.damp(state.pos.x, state.goalPos.x, k, d);
    state.pos.y = MathUtils.damp(state.pos.y, state.goalPos.y, k, d);
    state.pos.z = MathUtils.damp(state.pos.z, state.goalPos.z, k, d);
    state.target.lerp(state.goalTarget, 1 - Math.exp(-k * d));
    state.focus.lerp(state.goalFocus, 1 - Math.exp(-k * d));

    // subtle mouse parallax
    camera.position.set(state.pos.x + pointer.x * 0.18, state.pos.y + pointer.y * 0.1, state.pos.z);
    camera.lookAt(state.target);

    if (dof.current?.target) dof.current.target.copy(state.focus);
  });
  return null;
}

function Effects() {
  const dof = useRef();
  return (
    <>
      <CameraRig dof={dof} />
      <EffectComposer multisampling={0}>
        <DepthOfField ref={dof} target={[0, 0, 0]} focusRange={1.6} bokehScale={5} resolutionScale={0.5} />
        <Bloom luminanceThreshold={0.85} luminanceSmoothing={0.2} intensity={0.6} mipmapBlur />
        <Vignette offset={0.25} darkness={0.55} />
      </EffectComposer>
    </>
  );
}

export default function Experience() {
  const sky = useMemo(() => skyTexture(), []);
  return (
    <Canvas
      className="scene-canvas"
      shadows
      dpr={[1, 1.75]}
      camera={{ position: SHOTS.hero.pos, fov: 35, near: 0.1, far: 60 }}
      gl={{ antialias: false, powerPreference: "high-performance" }}
      aria-hidden="true"
    >
      <primitive attach="background" object={sky} />
      <hemisphereLight args={["#eef3e6", "#b98a5e", 0.9]} />
      <directionalLight
        position={[3.5, 7, 4.5]}
        intensity={1.9}
        color="#fff1dc"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
        shadow-camera-near={1}
        shadow-camera-far={20}
      />
      <Environment resolution={128}>
        <Lightformer intensity={2} position={[0, 5, 3]} scale={[10, 3, 1]} color="#fff3e2" />
        <Lightformer intensity={1.1} position={[-6, 2, 2]} scale={[3, 6, 1]} color="#dfe8d4" />
        <Lightformer intensity={0.9} position={[6, 1, -2]} scale={[3, 5, 1]} color="#ffd9b3" />
      </Environment>
      <Desk />
      <Avatar />
      <Effects />
    </Canvas>
  );
}
