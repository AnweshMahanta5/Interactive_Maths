import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

type ShapeType = "cube" | "cuboid" | "sphere" | "cylinder" | "cone" | "pyramid";

export default function ThreeDPlayground() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const meshRef = useRef<THREE.Mesh | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const frameIdRef = useRef<number | null>(null);
  const currentGeometryRef = useRef<THREE.BufferGeometry | null>(null);

  const [shape, setShape] = useState<ShapeType>("cube");
  const [rotateX, setRotateX] = useState(20);
  const [rotateY, setRotateY] = useState(-20);

  // parameters in "math units" (1–6)
  const [cubeSide, setCubeSide] = useState(4);

  const [cuboidL, setCuboidL] = useState(5);
  const [cuboidW, setCuboidW] = useState(3);
  const [cuboidH, setCuboidH] = useState(2.5);

  const [sphereR, setSphereR] = useState(3);

  const [cylR, setCylR] = useState(2.5);
  const [cylH, setCylH] = useState(5);

  const [coneR, setConeR] = useState(2.5);
  const [coneH, setConeH] = useState(5);

  const [pyrB, setPyrB] = useState(4); // base side
  const [pyrH, setPyrH] = useState(4.5);

  // --- create scene once ---
  useEffect(() => {
    if (!mountRef.current) return;

    const width = mountRef.current.clientWidth || 480;
    const height = mountRef.current.clientHeight || 320;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf9fafb);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(14, 12, 20);
    camera.lookAt(0, 1, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    mountRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.9);
    dirLight.position.set(6, 10, 4);
    scene.add(dirLight);

    // placeholder mesh, geometry will be swapped later
    const geom = new THREE.BoxGeometry(1, 1, 1);
    currentGeometryRef.current = geom;

    const mat = new THREE.MeshStandardMaterial({
      color: 0x4f46e5,
      roughness: 0.25,
      metalness: 0.1,
      transparent: true,
      opacity: 0.9,
    });
    const mesh = new THREE.Mesh(geom, mat);
    mesh.position.set(0, 0, 0);
    meshRef.current = mesh;
    scene.add(mesh);

    // floor plane well below shapes so they never intersect
    const planeGeom = new THREE.PlaneGeometry(20, 20);
    const planeMat = new THREE.MeshStandardMaterial({
      color: 0xe5e7eb,
      side: THREE.DoubleSide,
    });
    const plane = new THREE.Mesh(planeGeom, planeMat);
    plane.rotation.x = -Math.PI / 2;
    plane.position.y = -10;
    scene.add(plane);

    const animate = () => {
      renderer.render(scene, camera);
      frameIdRef.current = window.requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      if (!mountRef.current) return;
      const newWidth = mountRef.current.clientWidth || width;
      const newHeight = mountRef.current.clientHeight || height;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (frameIdRef.current !== null) {
        window.cancelAnimationFrame(frameIdRef.current);
      }
      if (mountRef.current && renderer.domElement.parentNode === mountRef.current) {
        mountRef.current.removeChild(renderer.domElement);
      }
      if (currentGeometryRef.current) {
        currentGeometryRef.current.dispose();
      }
      geom.dispose();
      planeGeom.dispose();
      planeMat.dispose();
      mat.dispose();
      renderer.dispose();
    };
  }, []);

  // helper: map 1–6 units to a safe visual scale (0.6–3)
  const mapDim = (value: number) => 1.2 + (value - 1) * (6 / 5);

  // --- update geometry + scaling whenever shape or params change ---
  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;

    // dispose previous geometry
    if (currentGeometryRef.current) {
      currentGeometryRef.current.dispose();
    }

    let geometry: THREE.BufferGeometry;

    switch (shape) {
      case "cube":
        geometry = new THREE.BoxGeometry(1, 1, 1);
        {
          const s = mapDim(cubeSide);
          mesh.scale.set(s, s, s);
        }
        break;

      case "cuboid":
        geometry = new THREE.BoxGeometry(1, 1, 1);
        mesh.scale.set(mapDim(cuboidL), mapDim(cuboidH), mapDim(cuboidW));
        break;

      case "sphere":
        geometry = new THREE.SphereGeometry(1, 32, 32);
        {
          const s = mapDim(sphereR);
          mesh.scale.set(s, s, s);
        }
        break;

      case "cylinder":
        geometry = new THREE.CylinderGeometry(1, 1, 1, 40);
        mesh.scale.set(mapDim(cylR), mapDim(cylH), mapDim(cylR));
        break;

      case "cone":
        geometry = new THREE.ConeGeometry(1, 1, 40);
        mesh.scale.set(mapDim(coneR), mapDim(coneH), mapDim(coneR));
        break;

      case "pyramid":
        // square pyramid = cone with 4 sides
        geometry = new THREE.ConeGeometry(1, 1, 4);
        mesh.scale.set(mapDim(pyrB), mapDim(pyrH), mapDim(pyrB));
        break;

      default:
        geometry = new THREE.BoxGeometry(1, 1, 1);
        mesh.scale.set(1, 1, 1);
    }

    mesh.geometry = geometry;
    currentGeometryRef.current = geometry;

    // rotations
    mesh.rotation.x = (rotateX * Math.PI) / 180;
    mesh.rotation.y = (rotateY * Math.PI) / 180;
  }, [
    shape,
    cubeSide,
    cuboidL,
    cuboidW,
    cuboidH,
    sphereR,
    cylR,
    cylH,
    coneR,
    coneH,
    pyrB,
    pyrH,
    rotateX,
    rotateY,
  ]);

  // --- maths for surface area & volume ---

  let surfaceArea = 0;
  let volume = 0;
  let areaFormula = "";
  let volumeFormula = "";

  switch (shape) {
    case "cube": {
      const a = cubeSide;
      surfaceArea = 6 * a * a;
      volume = a * a * a;
      areaFormula = "A = 6 × a²";
      volumeFormula = "V = a³";
      break;
    }
    case "cuboid": {
      const l = cuboidL,
        w = cuboidW,
        h = cuboidH;
      surfaceArea = 2 * (l * w + l * h + w * h);
      volume = l * w * h;
      areaFormula = "A = 2(lw + lh + wh)";
      volumeFormula = "V = lwh";
      break;
    }
    case "sphere": {
      const r = sphereR;
      surfaceArea = 4 * Math.PI * r * r;
      volume = (4 / 3) * Math.PI * r * r * r;
      areaFormula = "A = 4πr²";
      volumeFormula = "V = 4/3 πr³";
      break;
    }
    case "cylinder": {
      const r = cylR,
        h = cylH;
      surfaceArea = 2 * Math.PI * r * (h + r);
      volume = Math.PI * r * r * h;
      areaFormula = "A = 2πr(h + r)";
      volumeFormula = "V = πr²h";
      break;
    }
    case "cone": {
      const r = coneR,
        h = coneH;
      const s = Math.sqrt(r * r + h * h); // slant height
      surfaceArea = Math.PI * r * (r + s);
      volume = (1 / 3) * Math.PI * r * r * h;
      areaFormula = "A = πr(r + s),  s = √(r² + h²)";
      volumeFormula = "V = 1/3 πr²h";
      break;
    }
    case "pyramid": {
      const b = pyrB,
        h = pyrH;
      const s = Math.sqrt((b / 2) * (b / 2) + h * h); // slant
      surfaceArea = b * b + 2 * b * s;
      volume = (1 / 3) * b * b * h;
      areaFormula = "A = b² + 2bs,  s = √((b/2)² + h²)";
      volumeFormula = "V = 1/3 b²h";
      break;
    }
  }

  const round = (x: number) => Number(x.toFixed(2));

  // --- UI ---

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">3D Figures Playground</h1>
        <p className="text-slate-700 text-sm">
          Explore different 3D solids drawn with WebGL (Three.js). Choose a shape,
          move the sliders to change its dimensions and orientation, and connect
          what you see to the formulas for surface area and volume.
        </p>
      </header>

      <section className="grid md:grid-cols-2 gap-6 items-start">
        {/* Canvas */}
        <div className="bg-white rounded-2xl shadow p-4 h-80 flex items-center justify-center">
          <div ref={mountRef} className="w-full h-full" />
        </div>

        {/* Controls + maths */}
        <div className="bg-white rounded-2xl shadow p-4 space-y-4 text-sm">
          <h2 className="font-semibold text-base">Shape controls &amp; maths</h2>

          {/* Shape select */}
          <div className="space-y-1">
            <label className="block font-medium">Shape</label>
            <select
              value={shape}
              onChange={(e) => setShape(e.target.value as ShapeType)}
              className="border rounded px-2 py-1 text-sm w-full"
            >
              <option value="cube">Cube</option>
              <option value="cuboid">Cuboid (Rectangular prism)</option>
              <option value="sphere">Sphere</option>
              <option value="cylinder">Right circular cylinder</option>
              <option value="cone">Right circular cone</option>
              <option value="pyramid">Square pyramid</option>
            </select>
          </div>

          {/* Rotation sliders */}
          <div className="space-y-1">
            <label className="block font-medium">
              Rotate around X-axis: {rotateX.toFixed(0)}°
            </label>
            <input
              type="range"
              min={-60}
              max={60}
              value={rotateX}
              onChange={(e) => setRotateX(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="space-y-1">
            <label className="block font-medium">
              Rotate around Y-axis: {rotateY.toFixed(0)}°
            </label>
            <input
              type="range"
              min={-60}
              max={60}
              value={rotateY}
              onChange={(e) => setRotateY(Number(e.target.value))}
              className="w-full"
            />
          </div>

          {/* Dimension sliders */}
          <div className="space-y-3 border-t pt-3">
            {shape === "cube" && (
              <div className="space-y-1">
                <label className="block font-medium">
                  Side length a (units): {cubeSide.toFixed(1)}
                </label>
                <input
                  type="range"
                  min={1}
                  max={6}
                  step={0.5}
                  value={cubeSide}
                  onChange={(e) => setCubeSide(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            )}

            {shape === "cuboid" && (
              <>
                <div className="space-y-1">
                  <label className="block font-medium">
                    Length l (units): {cuboidL.toFixed(1)}
                  </label>
                  <input
                    type="range"
                    min={1}
                    max={6}
                    step={0.5}
                    value={cuboidL}
                    onChange={(e) => setCuboidL(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block font-medium">
                    Width w (units): {cuboidW.toFixed(1)}
                  </label>
                  <input
                    type="range"
                    min={1}
                    max={6}
                    step={0.5}
                    value={cuboidW}
                    onChange={(e) => setCuboidW(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block font-medium">
                    Height h (units): {cuboidH.toFixed(1)}
                  </label>
                  <input
                    type="range"
                    min={1}
                    max={6}
                    step={0.5}
                    value={cuboidH}
                    onChange={(e) => setCuboidH(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
              </>
            )}

            {shape === "sphere" && (
              <div className="space-y-1">
                <label className="block font-medium">
                  Radius r (units): {sphereR.toFixed(1)}
                </label>
                <input
                  type="range"
                  min={1}
                  max={6}
                  step={0.5}
                  value={sphereR}
                  onChange={(e) => setSphereR(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            )}

            {shape === "cylinder" && (
              <>
                <div className="space-y-1">
                  <label className="block font-medium">
                    Radius r (units): {cylR.toFixed(1)}
                  </label>
                  <input
                    type="range"
                    min={1}
                    max={6}
                    step={0.5}
                    value={cylR}
                    onChange={(e) => setCylR(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block font-medium">
                    Height h (units): {cylH.toFixed(1)}
                  </label>
                  <input
                    type="range"
                    min={1}
                    max={6}
                    step={0.5}
                    value={cylH}
                    onChange={(e) => setCylH(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
              </>
            )}

            {shape === "cone" && (
              <>
                <div className="space-y-1">
                  <label className="block font-medium">
                    Radius r (units): {coneR.toFixed(1)}
                  </label>
                  <input
                    type="range"
                    min={1}
                    max={6}
                    step={0.5}
                    value={coneR}
                    onChange={(e) => setConeR(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block font-medium">
                    Height h (units): {coneH.toFixed(1)}
                  </label>
                  <input
                    type="range"
                    min={1}
                    max={6}
                    step={0.5}
                    value={coneH}
                    onChange={(e) => setConeH(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
              </>
            )}

            {shape === "pyramid" && (
              <>
                <div className="space-y-1">
                  <label className="block font-medium">
                    Base side b (units): {pyrB.toFixed(1)}
                  </label>
                  <input
                    type="range"
                    min={1}
                    max={6}
                    step={0.5}
                    value={pyrB}
                    onChange={(e) => setPyrB(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block font-medium">
                    Height h (units): {pyrH.toFixed(1)}
                  </label>
                  <input
                    type="range"
                    min={1}
                    max={6}
                    step={0.5}
                    value={pyrH}
                    onChange={(e) => setPyrH(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
              </>
            )}
          </div>

          {/* Maths text */}
          <div className="space-y-3 border-t pt-3 text-sm">
            <div className="space-y-1">
              <p>
                <span className="font-semibold">Surface area</span> of the{" "}
                {shape === "cuboid" ? "cuboid" : shape}:
              </p>
              <p className="text-slate-700">
                {areaFormula}
                {": "}
                A ≈ <span className="font-semibold">{round(surfaceArea)}</span>{" "}
                square units
              </p>
            </div>

            <div className="space-y-1">
              <p>
                <span className="font-semibold">Volume</span> of the{" "}
                {shape === "cuboid" ? "cuboid" : shape}:
              </p>
              <p className="text-slate-700">
                {volumeFormula}
                {": "}
                V ≈ <span className="font-semibold">{round(volume)}</span> cubic
                units
              </p>
            </div>

            <p className="text-slate-600 text-xs">
              Think of shrinking the shape until each unit in the formula is 1. The
              volume tells you how many 1×1×1 unit cubes would fit inside. The
              surface area tells you how much paper you would need to wrap the whole
              solid.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
