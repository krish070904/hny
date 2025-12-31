'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

interface NewYearWishProps {
    showFireworks: boolean
}

export default function NewYearWish({ showFireworks }: NewYearWishProps) {
    const [fireworks, setFireworks] = useState<Array<{ id: number; x: number; y: number; color: string }>>([])

    useEffect(() => {
        if (showFireworks) {
            const interval = setInterval(() => {
                const colors = ['#FF6B9D', '#FFC312', '#4834DF', '#C44569', '#FF5E78']
                const newFirework = {
                    id: Date.now(),
                    x: Math.random() * 100,
                    y: Math.random() * 60,
                    color: colors[Math.floor(Math.random() * colors.length)]
                }
                setFireworks(prev => [...prev, newFirework])
                setTimeout(() => {
                    setFireworks(prev => prev.filter(f => f.id !== newFirework.id))
                }, 2000)
            }, 500)

            return () => clearInterval(interval)
        }
    }, [showFireworks])

    return (
        <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 py-20">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-pink-800 to-indigo-900" />

            {/* Fireworks */}
            {fireworks.map((firework) => (
                <motion.div
                    key={firework.id}
                    initial={{ scale: 0, opacity: 1 }}
                    animate={{ scale: 4, opacity: 0 }}
                    transition={{ duration: 2 }}
                    className="absolute pointer-events-none"
                    style={{
                        left: `${firework.x}%`,
                        top: `${firework.y}%`,
                    }}
                >
                    <div className="relative">
                        {[...Array(12)].map((_, i) => (
                            <motion.div
                                key={i}
                                initial={{ x: 0, y: 0 }}
                                animate={{
                                    x: Math.cos((i * 30 * Math.PI) / 180) * 100,
                                    y: Math.sin((i * 30 * Math.PI) / 180) * 100,
                                }}
                                transition={{ duration: 2 }}
                                className="absolute w-2 h-2 rounded-full"
                                style={{ backgroundColor: firework.color }}
                            />
                        ))}
                    </div>
                </motion.div>
            ))}

            <div className="relative z-10 max-w-5xl text-center">
                {/* Main Title */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.5, rotateX: 90 }}
                    whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
                    transition={{ duration: 1, type: "spring" }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <h2 className="text-7xl md:text-9xl font-bold gradient-text font-['Pacifico'] mb-6 pulse-heart">
                        Happy New Year 2026! 🎆
                    </h2>
                    <p className="text-3xl md:text-4xl text-white mb-4">
                        To My Beautiful Girlfriend 💖
                    </p>
                </motion.div>

                {/* Wishes */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    viewport={{ once: true }}
                    className="bg-white/10 backdrop-blur-md rounded-3xl p-8 md:p-12 border-2 border-pink-300/30 shadow-2xl mb-12"
                >
                    <div className="space-y-6 text-white text-xl md:text-2xl leading-relaxed">
                        <motion.p
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.7 }}
                            viewport={{ once: true }}
                        >
                            🌟 As we step into 2026, I want you to know that you're the best thing that ever happened to me!
                        </motion.p>

                        <motion.p
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.9 }}
                            viewport={{ once: true }}
                        >
                            💕 May this year bring us more laughter, more adventures, and more memories to cherish forever!
                        </motion.p>

                        <motion.p
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1.1 }}
                            viewport={{ once: true }}
                        >
                            ✨ I promise to keep making you smile, even with my terrible jokes (you're welcome! 😄)
                        </motion.p>

                        <motion.p
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1.3 }}
                            viewport={{ once: true }}
                        >
                            🎊 Here's to another year of being the most adorable couple ever (yes, we're that cute!)
                        </motion.p>

                        <motion.p
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1.5 }}
                            viewport={{ once: true }}
                        >
                            🚀 May 2026 be filled with love, success, good health, and unlimited WiFi! (Priorities, right? 📱)
                        </motion.p>
                    </div>
                </motion.div>

                {/* Love Letter */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.7, duration: 0.8 }}
                    viewport={{ once: true }}
                    className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 p-1 rounded-3xl"
                >
                    <div className="bg-gray-900/95 rounded-3xl p-8 md:p-12">
                        <p className="text-2xl md:text-3xl text-white mb-6 font-['Pacifico']">
                            My Dearest,
                        </p>
                        <p className="text-lg md:text-xl text-gray-200 leading-relaxed mb-6">
                            As we step into this new year together, I find myself reflecting on how profoundly you've changed my life.
                            You've brought a depth of joy and meaning that I never knew existed, and for that, I am endlessly grateful.
                        </p>
                        <p className="text-lg md:text-xl text-gray-200 leading-relaxed mb-6">
                            Every moment with you feels like home. Your presence brings a peace that quiets the chaos,
                            and your smile has a way of making even the ordinary feel extraordinary. You've shown me what it means
                            to truly connect with someone, to build something real and lasting.
                        </p>
                        <p className="text-lg md:text-xl text-gray-200 leading-relaxed mb-6">
                            I look forward to 2026 with you by my side—to the quiet mornings, the shared dreams, the challenges we'll face together,
                            and the countless moments that will become our story. You inspire me to be better, to love deeper, and to cherish
                            every day we have together.
                        </p>
                        <p className="text-lg md:text-xl text-gray-200 leading-relaxed mb-6">
                            You are my greatest blessing, my constant, and the love I never want to live without.
                            Thank you for choosing me, for believing in us, and for being the incredible person you are.
                        </p>
                        <p className="text-2xl md:text-3xl text-pink-300 font-bold">
                            I love you, deeply and completely. ❤️
                        </p>
                        <p className="text-3xl mt-8 font-['Pacifico'] text-white">
                            Forever Yours,<br />
                            With All My Love 💕
                        </p>
                    </div>
                </motion.div>

                {/* Final Message */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2, duration: 0.8 }}
                    viewport={{ once: true }}
                    className="mt-12"
                >
                    <p className="text-4xl md:text-5xl text-white font-bold mb-4">
                        Cheers to Us! 🥂
                    </p>
                    <p className="text-2xl text-pink-300">
                        Here's to 2026 and forever! 💖✨
                    </p>
                    <div className="text-6xl mt-6 animate-bounce">
                        🎉🎊🎆
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
