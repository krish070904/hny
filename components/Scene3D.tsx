'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Sphere, MeshDistortMaterial, Stars } from '@react-three/drei'
import { useRef } from 'react'
import * as THREE from 'three'

function AnimatedSphere() {
    const meshRef = useRef<THREE.Mesh>(null)

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2
            meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3
        }
    })

    return (
        <Sphere ref={meshRef} args={[1, 100, 100]} scale={2.5}>
            <MeshDistortMaterial
                color="#FF6B9D"
                attach="material"
                distort={0.5}
                speed={2}
                roughness={0.2}
                metalness={0.8}
            />
        </Sphere>
    )
}

function FloatingHearts() {
    const groupRef = useRef<THREE.Group>(null)

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.1
        }
    })

    const hearts = Array.from({ length: 20 }, (_, i) => {
        const angle = (i / 20) * Math.PI * 2
        const radius = 5
        return {
            position: [
                Math.cos(angle) * radius,
                Math.sin(i) * 2,
                Math.sin(angle) * radius
            ] as [number, number, number],
            scale: 0.3 + Math.random() * 0.3
        }
    })

    return (
        <group ref={groupRef}>
            {hearts.map((heart, i) => (
                <Sphere key={i} position={heart.position} args={[0.2, 16, 16]} scale={heart.scale}>
                    <meshStandardMaterial color="#FFC312" emissive="#FF6B9D" emissiveIntensity={0.5} />
                </Sphere>
            ))}
        </group>
    )
}

export default function Scene3D() {
    return (
        <Canvas camera={{ position: [0, 0, 8], fov: 75 }}>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <pointLight position={[-10, -10, -10]} color="#4834DF" intensity={0.5} />

            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

            <AnimatedSphere />
            <FloatingHearts />

            <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
        </Canvas>
    )
}
