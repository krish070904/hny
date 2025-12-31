'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function FloatingHearts() {
    const [hearts, setHearts] = useState<Array<{ id: number; left: number; delay: number; duration: number }>>([])

    useEffect(() => {
        const newHearts = Array.from({ length: 15 }, (_, i) => ({
            id: i,
            left: Math.random() * 100,
            delay: Math.random() * 5,
            duration: 10 + Math.random() * 10
        }))
        setHearts(newHearts)
    }, [])

    return (
        <div className="fixed inset-0 pointer-events-none z-5 overflow-hidden">
            {hearts.map((heart) => (
                <motion.div
                    key={heart.id}
                    initial={{ y: '100vh', opacity: 0 }}
                    animate={{
                        y: '-100vh',
                        opacity: [0, 1, 1, 0],
                        x: [0, 50, -50, 0]
                    }}
                    transition={{
                        duration: heart.duration,
                        delay: heart.delay,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    className="absolute text-4xl"
                    style={{ left: `${heart.left}%` }}
                >
                    ❤️
                </motion.div>
            ))}
        </div>
    )
}
