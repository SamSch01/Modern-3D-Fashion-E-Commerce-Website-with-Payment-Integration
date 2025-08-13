import React from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Float, PresentationControls, RoundedBox } from '@react-three/drei'

function Scene(){
  return (
    <PresentationControls global polar={[-0.2, 0.2]} azimuth={[-0.4,0.4]} speed={1.2}>
      <Float floatIntensity={1.2} rotationIntensity={0.6}>
        <RoundedBox args={[2.6, 1.4, 0.4]} radius={0.25} smoothness={6}>
          <meshStandardMaterial color={'#0f172a'} metalness={0.6} roughness={0.2} />
        </RoundedBox>
      </Float>
      <Float floatIntensity={1.5} rotationIntensity={0.8} position={[1.6,1.2,0]}>
        <mesh>
          <sphereGeometry args={[0.38, 32, 32]} />
          <meshStandardMaterial color={'#0ea5e9'} metalness={0.8} roughness={0.1} />
        </mesh>
      </Float>
      <Float floatIntensity={1.2} rotationIntensity={0.8} position={[-1.8,0.6,0]}>
        <mesh>
          <sphereGeometry args={[0.28, 32, 32]} />
          <meshStandardMaterial color={'#38bdf8'} metalness={0.85} roughness={0.12} />
        </mesh>
      </Float>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5,5,5]} intensity={0.7} />
      <Environment preset="city" />
    </PresentationControls>
  )
}

export default function Hero3D(){
  return (
    <Canvas camera={{ position:[0,0,5], fov:40 }}>
      <Scene />
    </Canvas>
  )
}
