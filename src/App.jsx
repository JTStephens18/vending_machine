import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { Physics, RigidBody } from '@react-three/rapier'
import { Leva } from 'leva'
import VendingCoil from './components/VendingCoil'
import SnackSpawner from './components/SnackSpawner'
import Bottle from './components/Bottle'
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

          {/* Continuous Snack Spawner */}
          <SnackSpawner />

          {/* Bottles for Transport Testing */}
          <Bottle position={[-5, 1.8, 0]} color="#3498db" />
          <Bottle position={[-2, 1.8, 0.2]} color="#e67e22" />
          <Bottle position={[1, 1.8, -0.1]} color="#2ecc71" />
          <Bottle position={[4, 1.8, 0.1]} color="#9b59b6" />

          {/* Shelf under the coil to support items */}
          <RigidBody type="fixed" colliders="cuboid">
            <mesh position={[0, 0.45, 0]} receiveShadow>
              <boxGeometry args={[20, 0.1, 4]} />
              <meshStandardMaterial color="#3d3d3d" />
            </mesh>
          </RigidBody>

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
