import * as THREE from 'three'
import { useMemo } from 'react'

/**
 * Generates a helix coil geometry using TubeGeometry
 * @param {number} turns - Number of spiral turns
 * @param {number} height - Total length of the coil
 * @param {number} radius - Radius of the helix spiral
 * @param {number} tubeRadius - Thickness of the wire
 */
const CoilGeometry = ({
  turns = 8,
  height = 10,
  radius = 2,
  tubeRadius = 0.1
}) => {
  const curve = useMemo(() => {
    const points = []
    const segments = 100 * turns

    for (let i = 0; i <= segments; i++) {
      const t = i / segments
      const angle = t * Math.PI * 2 * turns
      const x = Math.cos(angle) * radius
      const z = Math.sin(angle) * radius
      const y = (t - 0.5) * height
      points.push(new THREE.Vector3(x, y, z))
    }
    return new THREE.CatmullRomCurve3(points)
  }, [turns, height, radius])

  return (
    <mesh>
      <tubeGeometry args={[curve, 200, tubeRadius, 8, false]} />
      <meshStandardMaterial
        color="silver"
        metalness={0.8}
        roughness={0.2}
      />
    </mesh>
  )
}

export default CoilGeometry
