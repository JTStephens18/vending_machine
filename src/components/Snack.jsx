import { RigidBody } from '@react-three/rapier'
import { useControls } from 'leva'

/**
 * A simple snack/item for testing physics interaction with the coil
 */
const Snack = ({ position = [0, 0, 0], color = 'orange' }) => {
    const { size } = useControls('Snack Properties', {
        size: { value: [0.5, 0.3, 0.8], min: 0.1, max: 1 }
    })

    return (
        <RigidBody
            type="dynamic"
            position={position}
            colliders="cuboid"
            restitution={0.2}
            friction={0.8}
        >
            <mesh castShadow>
                <boxGeometry args={size} />
                <meshStandardMaterial color={color} />
            </mesh>
        </RigidBody>
    )
}

export default Snack
