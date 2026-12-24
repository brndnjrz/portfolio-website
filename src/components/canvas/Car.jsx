import { Suspense, useLayoutEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Environment,
  Lightformer,
  MeshReflectorMaterial,
  useGLTF,
} from "@react-three/drei";
import { MathUtils } from "three";
import { easing } from "maath";

const MODEL_URL = "./2021_czinger_21c/scene.glb";
// The model is authored at roughly 1/100 scale; x100 makes it ~4.7 units (meters) long
// with its wheels resting on y = 0. Its nose points toward +z.
const MODEL_SCALE = 100;
// Repaint the body so the car is the single crimson subject against the mist.
// Set to null to keep the model's original graphite paint.
const PAINT_COLOR = "#8f1d22";
// Must match the horizon band of .mist-stage in index.css so the floor fades into it
const HORIZON = "#f3f3f5";

// Camera framing: a low camera aimed at the car's base puts the horizon ~40% down the
// screen with the car breaking it. Height scales with distance, so the angles (and the
// horizon position) stay the same on every screen size.
const FOV = 28;
const BASE_DISTANCE = 10.9; // desktop distance from the car
const CAMERA_HEIGHT_RATIO = 0.049;
const LOOK_AT_Y = 0;
const FIT_WIDTH = 6.4; // world units that must fit horizontally on wide screens
const FIT_WIDTH_NARROW = 5.6; // fill more of the width on phones

// Scroll choreography (progress is 0..1 across the pinned hero)
const ROT_START = -0.6; // nose toward the front-left
const ROT_SIDE = -Math.PI / 2; // side profile
const ROT_END = -2.7; // rear three-quarter
const START_X = 0.8; // sit right of center, clear of the name (wide screens only)
const PARK_X = 1.15; // slide right to make room for the statement (wide screens only)

const smooth = (p, a, b) => MathUtils.smoothstep(p, a, b);

const poseAt = (p, wide) => {
  const turn = smooth(p, 0, 0.3);
  const park = smooth(p, 0.3, 0.65);
  return {
    rotY: ROT_START + turn * (ROT_SIDE - ROT_START) + park * (ROT_END - ROT_SIDE),
    x: wide ? START_X + park * (PARK_X - START_X) : 0,
    dolly: 1 - 0.02 * smooth(p, 0, 0.65),
  };
};

const Car = ({ progress, reducedMotion }) => {
  const { scene } = useGLTF(MODEL_URL);
  const ref = useRef();
  const size = useThree((state) => state.size);

  useLayoutEffect(() => {
    scene.traverse((obj) => {
      if (!obj.isMesh) return;
      // The window and tail-light glass use KHR_materials_transmission, which makes three.js
      // render the whole scene an extra time every frame. At 25% opacity, plain alpha
      // blending looks the same.
      if (obj.material?.transmission > 0) {
        obj.material.transmission = 0;
        obj.material.needsUpdate = true;
      }
      if (obj.material?.name?.includes("Paint_Material")) {
        if (PAINT_COLOR) obj.material.color.set(PAINT_COLOR);
        // At the authored roughness (0.14) the paint's highlight overflows in the floor's
        // mirror render and leaves a hard black speck in the reflection. 0.24 still reads glossy.
        obj.material.roughness = Math.max(obj.material.roughness, 0.24);
      }
    });
  }, [scene]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    const p = reducedMotion ? 0 : progress.get();
    const pose = poseAt(p, size.width / size.height > 1);
    easing.damp(ref.current.rotation, "y", pose.rotY, 0.25, delta);
    easing.damp(ref.current.position, "x", pose.x, 0.3, delta);
  });

  return (
    <primitive
      ref={ref}
      object={scene}
      scale={MODEL_SCALE}
      rotation={[0, ROT_START, 0]}
    />
  );
};

const CameraRig = ({ progress, reducedMotion }) => {
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);
  const scene = useThree((state) => state.scene);

  useFrame((_, delta) => {
    const aspect = size.width / size.height;
    const halfFov = MathUtils.degToRad(camera.fov / 2);
    // Pull back on narrow screens so the whole car stays in frame
    const fitWidth = aspect > 1 ? FIT_WIDTH : FIT_WIDTH_NARROW;
    const fitDistance = fitWidth / (2 * Math.tan(halfFov) * aspect);
    const base = Math.max(BASE_DISTANCE, fitDistance);
    const p = reducedMotion ? 0 : progress.get();
    const distance = base * poseAt(p, aspect > 1).dolly;

    easing.damp3(
      camera.position,
      [0, distance * CAMERA_HEIGHT_RATIO, distance],
      0.35,
      delta
    );
    camera.lookAt(0, LOOK_AT_Y, 0);

    // Fog starts just past the car, so the floor melts into the mist at any distance
    if (scene.fog) {
      scene.fog.near = distance * 1.15;
      scene.fog.far = distance * 2.9;
    }
  });

  return null;
};

const Studio = () => (
  // Built from Lightformers, so no HDR files are fetched from a CDN
  <Environment resolution={256} frames={1}>
    <color attach="background" args={["#8e8e96"]} />
    <Lightformer form="rect" intensity={2.2} position={[0, 6, 0]} rotation-x={Math.PI / 2} scale={[12, 6, 1]} />
    <Lightformer form="rect" intensity={1.4} position={[-6, 2, 0]} rotation-y={Math.PI / 2} scale={[14, 2, 1]} />
    <Lightformer form="rect" intensity={1.4} position={[6, 2, 0]} rotation-y={-Math.PI / 2} scale={[14, 2, 1]} />
    <Lightformer form="rect" intensity={0.8} position={[0, 2, 9]} scale={[12, 3, 1]} />
    <Lightformer form="rect" intensity={0.8} position={[0, 2, -9]} rotation-y={Math.PI} scale={[12, 3, 1]} />
  </Environment>
);

const Floor = ({ lowPower }) => (
  <mesh rotation-x={-Math.PI / 2} position-y={0}>
    <planeGeometry args={[200, 200]} />
    <MeshReflectorMaterial
      color="#b9b9c0"
      envMapIntensity={0.35}
      blur={[300, 80]}
      resolution={lowPower ? 512 : 1024}
      mixBlur={0.8}
      mixStrength={3}
      mixContrast={1}
      roughness={0.8}
      metalness={0.2}
      mirror={0}
      depthScale={1.1}
      minDepthThreshold={0.4}
      maxDepthThreshold={1.3}
    />
  </mesh>
);

const CarCanvas = ({ progress, reducedMotion = false, active = true }) => {
  const lowPower =
    typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;

  return (
    <Canvas
      flat // no tone mapping, so the fog matches the CSS horizon band exactly
      gl={{ alpha: true, antialias: true }}
      frameloop={active ? "always" : "never"}
      dpr={lowPower ? [1, 1.5] : [1, 1.75]}
      camera={{ fov: FOV, near: 0.1, far: 120, position: [0, 1.5, BASE_DISTANCE] }}
      aria-hidden="true"
    >
      {/* No scene background: the transparent canvas shows the .mist-stage gradient */}
      <fog attach="fog" args={[HORIZON, 12, 32]} />
      <hemisphereLight intensity={0.55} color="#ffffff" groundColor="#bdbdc4" />
      <directionalLight position={[4, 8, 5]} intensity={0.9} />

      <Suspense fallback={null}>
        <Studio />
        <Car progress={progress} reducedMotion={reducedMotion} />
      </Suspense>

      <Floor lowPower={lowPower} />
      <CameraRig progress={progress} reducedMotion={reducedMotion} />
    </Canvas>
  );
};

useGLTF.preload(MODEL_URL);

export default CarCanvas;
