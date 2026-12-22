import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function FloatingShape({ geometry, position, color, speed, rotationAxis }) {
    const meshRef = useRef()

    useFrame((state) => {
        const t = state.clock.elapsedTime * speed
        meshRef.current.position.y = position[1] + Math.sin(t) * 0.5
        meshRef.current.position.x = position[0] + Math.cos(t * 0.7) * 0.3
        meshRef.current.rotation[rotationAxis] += 0.008 * speed
    })

    return (
        <mesh ref={meshRef} position={position}>
            {geometry}
            <meshStandardMaterial
                color={color}
                wireframe
                transparent
                opacity={0.6}
            />
        </mesh>
    )
}

function Particles({ count = 200 }) {
    const points = useRef()
    const positions = useMemo(() => {
        const pos = new Float32Array(count * 3)
        for (let i = 0; i < count * 3; i++) {
            pos[i] = (Math.random() - 0.5) * 20
        }
        return pos
    }, [count])

    useFrame((state) => {
        points.current.rotation.y = state.clock.elapsedTime * 0.02
        points.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.1
    })

    return (
        <points ref={points}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={count}
                    array={positions}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.05}
                color="#1a1a1a"
                transparent
                opacity={0.3}
                sizeAttenuation
            />
        </points>
    )
}

function Scene() {
    const shapes = useMemo(() => [
        {
            geometry: <boxGeometry args={[1.2, 1.2, 1.2]} />,
            position: [-4, 2, -3],
            color: '#FFE600',
            speed: 0.8,
            rotationAxis: 'y'
        },
        {
            geometry: <torusGeometry args={[0.8, 0.3, 16, 32]} />,
            position: [4, -1, -4],
            color: '#FF6384',
            speed: 1.2,
            rotationAxis: 'x'
        },
        {
            geometry: <octahedronGeometry args={[0.9]} />,
            position: [-3, -2, -2],
            color: '#4D96FF',
            speed: 1,
            rotationAxis: 'z'
        },
        {
            geometry: <torusKnotGeometry args={[0.6, 0.2, 64, 8]} />,
            position: [3, 2.5, -5],
            color: '#B8FF57',
            speed: 0.6,
            rotationAxis: 'y'
        },
        {
            geometry: <dodecahedronGeometry args={[0.7]} />,
            position: [0, -3, -3],
            color: '#A855F7',
            speed: 0.9,
            rotationAxis: 'x'
        },
        {
            geometry: <icosahedronGeometry args={[0.6]} />,
            position: [-5, 0, -6],
            color: '#22D3EE',
            speed: 0.7,
            rotationAxis: 'z'
        },
    ], [])

    return (
        <>
            <ambientLight intensity={0.8} />
            <directionalLight position={[5, 5, 5]} intensity={0.5} />
            <Particles />
            {shapes.map((shape, i) => (
                <FloatingShape key={i} {...shape} />
            ))}
        </>
    )
}

export default function ThreeBackground() {
    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: 0,
            pointerEvents: 'none'
        }}>
            <Canvas
                camera={{ position: [0, 0, 8], fov: 60 }}
                style={{ background: 'transparent' }}
                dpr={[1, 1.5]}
            >
                <Scene />
            </Canvas>
        </div>
    )
}
