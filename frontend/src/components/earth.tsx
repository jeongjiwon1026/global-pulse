import { useRef } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import { TextureLoader } from "three";
import { OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";

export function Earth() {
  const earthRef = useRef<THREE.Mesh>(null);
  
  // 텍스처 로드
  const [colorMap, cloudMap] = useLoader(TextureLoader, [
    "/textures/2k_earth_daymap.jpg",
    "/textures/2k_earth_clouds.jpg",
  ]);

  // 지구 자전 애니메이션
  useFrame(({ clock }) => {
    if (earthRef.current) {
      earthRef.current.rotation.y = clock.getElapsedTime() * 0.05;
    }
  });

  return (
    <>
      {/* 조명: 태양빛 느낌 */}
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1.5} />

      {/* 별 배경 */}
      <Stars radius={300} depth={60} count={5000} factor={7} saturation={0} fade speed={1} />

      {/* 지구 Mesh */}
      <mesh ref={earthRef} scale={2.5}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial 
            map={colorMap} 
            roughness={0.7} 
            metalness={0.1} 
        />
      </mesh>
      
      {/* 구름 (지구보다 약간 크게) */}
      <mesh scale={2.53}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial 
            map={cloudMap} 
            transparent 
            opacity={0.4} 
            blending={THREE.AdditiveBlending} 
            side={THREE.DoubleSide}
        />
      </mesh>

      {/* 마우스 컨트롤 */}
      <OrbitControls enableZoom={true} enablePan={false} enableRotate={true} zoomSpeed={0.6} panSpeed={0.5} rotateSpeed={0.4} />
    </>
  );
}