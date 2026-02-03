import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { Physics, RigidBody } from '@react-three/rapier'
import { Leva } from 'leva'
import VendingCoil from './components/VendingCoil'
import Snack from './components/Snack'
import './App.css'

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <Leva collapsed={false} />
      <Canvas
        shadows
        camera={{ position: [15, 10, 15], fov: 50 }}
      >
        <color attach="background" args={['#1a1a2e']} />

        {/* Lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[10, 10, 5]}
          intensity={1}
          castShadow
          shadow-mapSize={1024}
        />
        {/* Hemisphere light for metallic reflections without Environment preset */}
        <hemisphereLight args={['#ffffff', '#444444', 0.5]} />

        {/* Physics World */}
        <Physics
          gravity={[0, -9.81, 0]}
          debug={false}
          timeStep="vary"
        >
          {/* Vending Coil - positioned above ground, laying horizontal */}
          <VendingCoil position={[0, 1.5, 0]} />

          {/* Test Snacks - positioned relative to centered coil */}
          <Snack position={[-3, 4, 0]} color="#ff6b6b" />
          <Snack position={[0, 5, 0.3]} color="#4ecdc4" />
          <Snack position={[3, 6, -0.2]} color="#ffe66d" />

          {/* Ground plane with physics */}
          <RigidBody type="fixed" colliders="cuboid">
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
              <boxGeometry args={[50, 50, 0.1]} />
              <meshStandardMaterial color="#2d3436" />
            </mesh>
          </RigidBody>
        </Physics>

        {/* Camera Controls */}
        <OrbitControls makeDefault />
      </Canvas>
    </div>
  )
}

export default App
