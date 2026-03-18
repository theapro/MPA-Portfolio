import React, { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  useGLTF,
  Float,
  ContactShadows,
  Sparkles,
  Environment,
} from "@react-three/drei";
import Frame from "../assets/framething.png";

const Hero = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  function Model(props) {
    const { scene } = useGLTF("../../src/assets/aynpro.glb");
    const modelRef = useRef();

    useFrame((state) => {
      if (modelRef.current) {
        modelRef.current.rotation.y =
          (modelRef.current.rotation.y + 0.005) % (2 * Math.PI);

        const s = props.scale + Math.sin(state.clock.getElapsedTime()) * 0.05;
        modelRef.current.scale.set(s, s, s);
      }
    });

    return (
      <primitive ref={modelRef} object={scene} position={props.position} />
    );
  }

  return (
    <section className="bg-navi text-white overflow-hidden relative min-h-screen">
      <div className="container grid grid-cols-1 md:grid-cols-3 h-screen pb-9 relative z-10">
        {/* LEFT TEXT */}
        <div
          className={`flex flex-col justify-end py-14 md:py-20 transform transition-all duration-1000 ${loaded ? "translate-x-0 opacity-100" : "-translate-x-full opacity-0"}`}
        >
          <div className="mb-[-95px] text-center md:text-left space-y-6 lg:max-w-[520px] z-10">
            <p className="text-sm tracking-[0.3em] text-codee/70 uppercase font-poppins">
              digital experience
            </p>

            <h1 className="text-5xl md:text-6xl font-verbatim leading-[1.1] tracking-tight drop-shadow-[0_0_25px_rgba(0,255,136,0.25)]">
              The <span className="text-codee">APRO</span> <br />
              Behind Vision
            </h1>

            <p className="text-white/60 text-[15px] leading-relaxed max-w-[420px]">
              Art is not just creation it is expression of emotion and depth
              where imagination meets precision and every detail tells a story
            </p>

            <div className="flex items-center gap-4 pt-4">
              <div className="w-12 h-[2px] bg-codee/60"></div>
              <p className="text-xs text-white/40 tracking-wide">
                crafted with passion and precision
              </p>
            </div>
          </div>
        </div>

        {/* 3D SECTION */}
        <div
          style={{ height: "600px", width: "900px" }}
          className="relative flex items-center justify-center"
        >
          {/* 🔥 CLEAN GLOW */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            {/* markaziy glow */}
            <div className="w-[120px] h-[120px] bg-[#00ff88]/30 rounded-full blur-[60px]" />

            {/* o‘rtacha glow */}
            <div className="absolute inset-0 w-[250px] h-[250px] m-auto bg-[#00ff88]/15 rounded-full blur-[90px]" />

            {/* soft outer aura */}
            <div className="absolute inset-0 w-[400px] h-[400px] m-auto bg-[#00ff88]/08 rounded-full blur-[120px]" />
          </div>

          <Canvas
            camera={{ position: [0, 0, 14], fov: 35 }}
            gl={{ antialias: true, toneMappingExposure: 2.5 }}
          >
            <group scale={1.15}>
              <ambientLight intensity={0.5} />
              <pointLight
                position={[10, 10, 10]}
                intensity={20}
                color="#00ff88"
              />
              <pointLight
                position={[-10, -10, 10]}
                intensity={15}
                color="#00ff88"
              />
              <spotLight
                position={[0, 10, 10]}
                angle={0.5}
                intensity={5}
                color="#00ff88"
              />

              <Sparkles
                count={50}
                scale={10}
                size={2}
                speed={0.4}
                color="#00ff88"
                opacity={0.6}
              />

              <Float speed={2} rotationIntensity={0.5} floatIntensity={0.8}>
                <Model scale={2} position={[-1, -5, -1]} />
              </Float>

              <ContactShadows
                position={[0, -5.5, 0]}
                opacity={0.5}
                scale={15}
                blur={3}
                far={10}
                color="#00ff88"
              />

              <Environment preset="night" />
            </group>
          </Canvas>
        </div>

        {/* RIGHT TEXT */}
        <div
          className={`ml-[280px] transform transition-all duration-1000 ${loaded ? "translate-x-0 opacity-100" : "translate-x-20 opacity-0"}`}
        >
          <div className="flex px-50 md:py-10 select-none">
            <p className="text-7xl font-aoboshi font-bold tracking-[15px] drop-shadow-[0_0_20px_rgba(0,255,136,0.4)]">
              芸術
            </p>
            <p className="text-7xl font-aoboshi font-bold tracking-[15px] drop-shadow-[0_0_20px_rgba(0,255,136,0.4)]">
              作品
            </p>
          </div>
        </div>

        {/* IMAGE */}
        <div
          className={`transform transition-all duration-1000 ${loaded ? "translate-y-0 opacity-100" : "translate-x-20 opacity-0 "}`}
        >
          <img
            src={Frame}
            alt=""
            className="max-w-80 ml-[1043px] mt-[-200px] filter drop-shadow-[0_0_20px_rgba(0,255,136,0.2)]"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
