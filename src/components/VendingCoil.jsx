import { forwardRef, useRef, useImperativeHandle } from 'react'
import { useFrame } from '@react-three/fiber'
import { RigidBody } from '@react-three/rapier'
import { useControls } from 'leva'
import * as THREE from 'three'
import CoilGeometry from './CoilGeometry'

/**
 * Vending coil with physics and Leva UI controls
 * Use ref.current.rotate(speed) to spin the coil and dispense items
 */
const VendingCoil = forwardRef(({ position = [0, 0, 0] }, ref) => {
    const rigidBodyRef = useRef()
    const rotationRef = useRef(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, -Math.PI / 2)))

    // Leva UI controls for coil properties
    const { turns, height, radius, tubeRadius, rotationSpeed, autoRotate } = useControls('Coil Properties', {
        turns: { value: 10, min: 2, max: 20, step: 1 },
        height: { value: 15, min: 5, max: 30, step: 1 },
        radius: { value: 1, min: 0.5, max: 3, step: 0.1 },
        tubeRadius: { value: 0.1, min: 0.05, max: 0.3, step: 0.01 },
        rotationSpeed: { value: 0.5, min: 0.1, max: 2, step: 0.1 },
        autoRotate: false
    })

    // Helper to apply rotation around X axis
    const applyRotation = (speed) => {
        const deltaQuat = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), speed * 0.01)
        rotationRef.current.premultiply(deltaQuat)
    }

    // Expose rotation control to parent
    useImperativeHandle(ref, () => ({
        rotate: (speed = rotationSpeed) => {
            applyRotation(speed)
        },
        getRotation: () => rotationRef.current
    }))

    // Animation loop for kinematic rotation
    useFrame(() => {
        if (!rigidBodyRef.current) return

        // Auto-rotate if enabled
        if (autoRotate) {
            applyRotation(rotationSpeed)
        }

        rigidBodyRef.current.setNextKinematicRotation(rotationRef.current)
    })

    return (
        <RigidBody
            ref={rigidBodyRef}
            type="kinematicPosition"
            colliders="trimesh"
            position={position}
        >
            <group rotation={[0, 0, 0]}>
                <CoilGeometry
                    turns={turns}
                    height={height}
                    radius={radius}
                    tubeRadius={tubeRadius}
                />
            </group>
        </RigidBody>
    )
})

VendingCoil.displayName = 'VendingCoil'

export default VendingCoil
