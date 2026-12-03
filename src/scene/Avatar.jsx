import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { Box3, MathUtils, Vector3 } from "three";
import { rig } from "./shots";

/*
  Optional avatar. Drop your own model at public/models/me.glb and it appears
  standing behind the desk; without the file the scene stays desk-only.

  - scaled to a ~1.75 m person in desk units (desk height 2.6 units ≈ 75 cm)
  - feet on the floor, centred behind the monitor, facing the camera (+z)
  - a bone or node named like "head" turns gently toward the cursor
*/

const URL = `${import.meta.env.BASE_URL}models/me.glb`;
const FLOOR_Y = -2.6;
const HEIGHT = 6.0;
const POSITION = [0, FLOOR_Y, -1.75];

function Model() {
  const { scene } = useGLTF(URL);
  const model = useMemo(() => {
    const root = scene.clone(true);
    const box = new Box3().setFromObject(root);
    const size = box.getSize(new Vector3());
    const s = HEIGHT / (size.y || 1);
    root.scale.setScalar(s);
    // re-measure after scaling, then stand it on the floor, centred in x/z
    const b = new Box3().setFromObject(root);
    const c = b.getCenter(new Vector3());
    root.position.set(-c.x, -b.min.y, -c.z);
    root.traverse((o) => {
      if (o.isMesh) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
    return root;
  }, [scene]);

  const headRef = useRef(null);
  const rest = useRef(null);

  useEffect(() => {
    let found = null;
    model.traverse((o) => {
      if (!found && /head/i.test(o.name) && !/top|end|neck/i.test(o.name)) found = o;
    });
    headRef.current = found;
    rest.current = found ? found.rotation.clone() : null;
    rig.avatar = true;
    return () => {
      rig.avatar = false;
    };
  }, [model]);

  useFrame(({ pointer }, dt) => {
    const head = headRef.current;
    if (!head || !rest.current) return;
    const d = Math.min(dt, 0.05);
    head.rotation.y = MathUtils.damp(head.rotation.y, rest.current.y + pointer.x * 0.35, 4, d);
    head.rotation.x = MathUtils.damp(head.rotation.x, rest.current.x - pointer.y * 0.2, 4, d);
  });

  return (
    <group position={POSITION}>
      <primitive object={model} />
    </group>
  );
}

export default function Avatar() {
  const [present, setPresent] = useState(false);
  useEffect(() => {
    let alive = true;
    // the dev server answers unknown paths with index.html, so check the type
    fetch(URL, { method: "HEAD" })
      .then((r) => {
        const type = r.headers.get("content-type") || "";
        if (alive && r.ok && !type.includes("text/html")) setPresent(true);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  if (!present) return null;
  return (
    <Suspense fallback={null}>
      <Model />
    </Suspense>
  );
}
