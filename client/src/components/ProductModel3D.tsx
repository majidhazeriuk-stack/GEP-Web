import { useEffect, useRef, useState } from "react";
import { salesAssets } from "@/lib/salesAssets";
import { publicUrl } from "@/lib/publicUrl";
import type { OrbitControls as OrbitControlsImpl } from "three/examples/jsm/controls/OrbitControls.js";

const MODEL_URL = publicUrl("models/solar-kiosk.glb");

/** Gap left around the model when fitting it into the viewport. */
const FRAME_MARGIN = 1.04;
/** Resting three-quarter view, in degrees. */
const RESTING_YAW = -24;
/** How far outside the viewport the stage may sit before the model loads. */
const PRELOAD_MARGIN_PX = 300;

function isNearViewport(element: HTMLElement, margin: number): boolean {
  const { top, bottom } = element.getBoundingClientRect();
  return top < window.innerHeight + margin && bottom > -margin;
}

type SceneHandle = {
  dispose: () => void;
};

type ProductModel3DProps = {
  alt: string;
};

/**
 * Loads the kiosk GLB into a WebGL canvas, with the product cutout shown as a
 * fallback until the model is ready (or permanently if WebGL is unavailable).
 *
 * Three.js is imported dynamically so it stays out of the main bundle and is
 * only fetched once this component scrolls near the viewport.
 */
export default function ProductModel3D({ alt }: ProductModel3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isReady, setIsReady] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let scene: SceneHandle | null = null;
    let cancelled = false;
    let hasStarted = false;

    const start = async () => {
      if (hasStarted) return;
      hasStarted = true;

      try {
        const [THREE, { GLTFLoader }, { OrbitControls }] = await Promise.all([
          import("three"),
          import("three/examples/jsm/loaders/GLTFLoader.js"),
          import("three/examples/jsm/controls/OrbitControls.js"),
        ]);

        if (cancelled) return;

        const renderer = new THREE.WebGLRenderer({
          canvas,
          antialias: true,
          alpha: true,
          powerPreference: "low-power",
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.outputColorSpace = THREE.SRGBColorSpace;

        const view = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 200);

        const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
        keyLight.position.set(2.5, 4, 3.5);
        view.add(keyLight);

        const fillLight = new THREE.DirectionalLight(0xffffff, 0.9);
        fillLight.position.set(-3, 1.5, 2);
        view.add(fillLight);

        const rimLight = new THREE.DirectionalLight(0xdce8f1, 1.1);
        rimLight.position.set(-1.5, 2, -4);
        view.add(rimLight);

        view.add(new THREE.HemisphereLight(0xffffff, 0x8c8a80, 1.4));

        const controls = new OrbitControls(camera, canvas);
        // Page scrolling and the existing wheel wobble must keep working.
        controls.enableZoom = false;
        controls.enablePan = false;
        controls.enableDamping = true;
        controls.dampingFactor = 0.08;
        controls.minPolarAngle = Math.PI * 0.22;
        controls.maxPolarAngle = Math.PI * 0.72;
        controls.rotateSpeed = 0.6;
        // OrbitControls forces `touch-action: none` on the canvas, which would
        // trap vertical swipes on the hero. Let the page keep scrolling.
        canvas.style.touchAction = "pan-y";

        const resize = () => {
          const { clientWidth, clientHeight } = container;
          if (clientWidth === 0 || clientHeight === 0) return;
          renderer.setSize(clientWidth, clientHeight, false);
          camera.aspect = clientWidth / clientHeight;
          camera.updateProjectionMatrix();
        };

        // Size the camera before fitting, otherwise the fit is computed against
        // the default 1:1 aspect and the model ends up too small.
        resize();

        const resizeObserver = new ResizeObserver(() => {
          const previousAspect = camera.aspect;
          resize();
          if (camera.aspect !== previousAspect) refit();
        });
        resizeObserver.observe(container);

        let model: import("three").Object3D | null = null;
        let frameId = 0;

        /** Distance at which the current bounding box exactly fills the view. */
        const fitDistance = (size: import("three").Vector3) => {
          const halfVertical = THREE.MathUtils.degToRad(camera.fov / 2);
          const halfHorizontal = Math.atan(
            Math.tan(halfVertical) * camera.aspect
          );
          return (
            Math.max(
              size.y / 2 / Math.tan(halfVertical),
              size.x / 2 / Math.tan(halfHorizontal)
            ) * FRAME_MARGIN
          );
        };

        let boundingSize: import("three").Vector3 | null = null;
        let boundingCentre: import("three").Vector3 | null = null;

        const refit = () => {
          if (!boundingSize || !boundingCentre) return;
          const distance = fitDistance(boundingSize);
          controls.target.copy(boundingCentre);
          camera.position.set(
            boundingCentre.x,
            boundingCentre.y,
            boundingCentre.z + distance
          );
          controls.update();
        };

        const renderFrame = () => {
          frameId = requestAnimationFrame(renderFrame);
          controls.update();
          renderer.render(view, camera);
        };

        const loader = new GLTFLoader();
        const gltf = await loader.loadAsync(MODEL_URL);
        if (cancelled) {
          renderer.dispose();
          return;
        }

        model = gltf.scene;
        view.add(model);
        model.rotation.y = THREE.MathUtils.degToRad(RESTING_YAW);

        // Frame the model: fit both axes so tall objects do not overflow.
        const box = new THREE.Box3().setFromObject(model);
        boundingSize = box.getSize(new THREE.Vector3());
        boundingCentre = box.getCenter(new THREE.Vector3());
        refit();

        setIsReady(true);
        renderFrame();

        scene = {
          dispose: () => {
            cancelAnimationFrame(frameId);
            resizeObserver.disconnect();
            controls.dispose();
            renderer.dispose();
            view.traverse(object => {
              const mesh = object as import("three").Mesh;
              mesh.geometry?.dispose();
              const material = mesh.material;
              if (Array.isArray(material)) material.forEach(disposeMaterial);
              else disposeMaterial(material);
            });
          },
        };
      } catch (error) {
        if (cancelled) return;
        console.warn("[ProductModel3D] falling back to the product image", error);
        setHasFailed(true);
      }
    };

    // Only pay for the download once the stage approaches the viewport.
    function stopWatching() {
      window.removeEventListener("scroll", checkProximity);
      window.removeEventListener("resize", checkProximity);
    }

    function checkProximity() {
      if (!container || !isNearViewport(container, PRELOAD_MARGIN_PX)) return;
      stopWatching();
      void start();
    }

    window.addEventListener("scroll", checkProximity, { passive: true });
    window.addEventListener("resize", checkProximity);
    checkProximity();

    // WebGL context loss reverts to the static image instead of a blank stage.
    const handleContextLoss = () => setHasFailed(true);
    canvas.addEventListener("webglcontextlost", handleContextLoss);

    return () => {
      cancelled = true;
      stopWatching();
      canvas.removeEventListener("webglcontextlost", handleContextLoss);
      scene?.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`product-model3d${isReady ? " is-ready" : ""}${
        hasFailed ? " has-failed" : ""
      }`}
    >
      <img
        className="hero-unit-image product-showcase__image product-model3d__fallback"
        src={salesAssets.productCutout}
        alt={hasFailed ? alt : ""}
        aria-hidden={hasFailed ? undefined : true}
        draggable={false}
      />
      {!hasFailed && (
        <canvas
          ref={canvasRef}
          className="product-model3d__canvas"
          role="img"
          aria-label={alt}
        />
      )}
    </div>
  );
}

function disposeMaterial(
  material: import("three").Material | undefined | null
): void {
  material?.dispose();
}
