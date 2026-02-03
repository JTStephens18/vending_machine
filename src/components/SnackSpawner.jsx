import { useState, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useControls } from 'leva'
import Snack from './Snack'

const SnackSpawner = () => {
    const [snacks, setSnacks] = useState([])
    const lastSpawnTime = useRef(0)

    const { spawnRate, maxSnacks, spawnRangeX, spawnHeight, enabled } = useControls('Snack Spawner', {
        enabled: true,
        spawnRate: { value: 2, min: 0.1, max: 10, step: 0.1, label: 'Snacks per sec' },
        maxSnacks: { value: 20, min: 1, max: 50, step: 1 },
        spawnRangeX: { value: 6, min: 1, max: 15, step: 0.5 },
        spawnHeight: { value: 10, min: 5, max: 20, step: 1 }
    })

    const colors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#ff9f43', '#ee5253', '#0abde3']

    useFrame((state) => {
        if (!enabled) return

        const currentTime = state.clock.getElapsedTime()
        const spawnInterval = 1 / spawnRate

        if (currentTime - lastSpawnTime.current >= spawnInterval && snacks.length < maxSnacks) {
            const id = Math.random().toString(36).substr(2, 9)
            const x = (Math.random() - 0.5) * spawnRangeX
            const color = colors[Math.floor(Math.random() * colors.length)]

            setSnacks(prev => [...prev, {
                id,
                position: [x, spawnHeight, (Math.random() - 0.5) * 0.5],
                color
            }])
            lastSpawnTime.current = currentTime
        }

        // Cleanup snacks that fell too far
        // Note: For large numbers of objects, we might want a more efficient cleanup
        // than filtering in useFrame, but for 20-50 it's fine.
        // Actually, it's better to check positions of rigidbodies, but for now 
        // we'll just use a lifetime or a simple filter if we had access to the refs.
        // Let's implement a simple despawn after 10 seconds for now to keep it simple.
    })

    // Better cleanup: Remove snacks that have been around for more than 15 seconds
    useFrame((state) => {
        const currentTime = state.clock.getElapsedTime()
        setSnacks(prev => prev.filter(snack => {
            if (!snack.spawnTime) snack.spawnTime = currentTime
            return currentTime - snack.spawnTime < 15
        }))
    })

    return (
        <>
            {snacks.map(snack => (
                <Snack
                    key={snack.id}
                    position={snack.position}
                    color={snack.color}
                />
            ))}
        </>
    )
}

export default SnackSpawner
