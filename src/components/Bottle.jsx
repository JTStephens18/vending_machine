import { RigidBody, CapsuleCollider } from '@react-three/rapier'

/**
 * A capsule-shaped bottle for testing vending machine transport
 */
const Bottle = ({
    position = [0, 0, 0],
    color = '#3498db',
    radius = 0.5,
    height = 1.2
}) => {
    return (
        <RigidBody
            type="dynamic"
            position={position}
            restitution={0}
            friction={0.2}
            enabledRotations={[false, true, false]} // Keep upright
            colliders={false} // Use custom collider
        >
            {/* Visual Capsule */}
            <mesh castShadow>
                <capsuleGeometry args={[radius, height, 4, 16]} />
                <meshStandardMaterial color={color} />
            </mesh>

            {/* Physics Capsule Collider */}
            {/* CapsuleCollider args: [halfHeight, radius] */}
            <CapsuleCollider args={[height / 2, radius]} />
        </RigidBody>
    )
}

export default Bottle
