'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function Hero() {
    const [text, setText] = useState('')
    const fullText = "Once upon a time, in a world full of WiFi and memes..."

    useEffect(() => {
        let index = 0
        const timer = setInterval(() => {
            if (index <= fullText.length) {
                setText(fullText.slice(0, index))
                index++
            } else {
                clearInterval(timer)
            }
        }, 50)
        return () => clearInterval(timer)
    }, [])

    return (
        <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">
            {/* Animated Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-pink-800 to-rose-900 opacity-90" />

            {/* Sparkles */}
            {[...Array(20)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-yellow-300 rounded-full sparkle"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                    }}
                    animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.3, 1, 0.3],
                    }}
                    transition={{
                        duration: 2 + Math.random() * 2,
                        repeat: Infinity,
                        delay: Math.random() * 2,
                    }}
                />
            ))}

            <div className="relative z-10 text-center max-w-5xl">
                {/* Main Title */}
                <motion.h1
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{
                        type: "spring",
                        stiffness: 260,
                        damping: 20,
                        duration: 1
                    }}
                    className="text-7xl md:text-9xl font-bold mb-8 font-['Pacifico'] gradient-text pulse-heart"
                >
                    Our Love Story
                </motion.h1>

                {/* Subtitle with Typewriter Effect */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="text-2xl md:text-4xl text-white mb-12 font-story"
                >
                    <p className="italic">"{text}<span className="animate-pulse">|</span>"</p>
                </motion.div>

                {/* Funny Intro */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 4, duration: 1 }}
                    className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border-2 border-pink-300/30 shadow-2xl"
                >
                    <p className="text-xl md:text-2xl text-white leading-relaxed">
                        <span className="text-3xl">📖</span> Gather 'round kids, let me tell you the legendary tale of how
                        <span className="text-yellow-300 font-bold"> your dad </span>
                        (that's me, the hero of this story 😎) met
                        <span className="text-pink-300 font-bold"> your mom </span>
                        (the most beautiful person in the universe 💖)
                    </p>
                    <p className="text-lg text-pink-200 mt-4 italic">
                        Spoiler alert: There's WiFi, awkward moments, and a happily ever after! 🎉
                    </p>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    animate={{ y: [0, 20, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="mt-16"
                >
                    <p className="text-white text-lg mb-2">Scroll to begin the journey</p>
                    <div className="text-5xl">⬇️</div>
                </motion.div>
            </div>
        </section>
    )
}
