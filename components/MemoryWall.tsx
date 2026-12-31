'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import Image from 'next/image'

const memories = [
    { src: '/photos/IMG_20270101_002014_288.jpg.jpeg', caption: 'Hand in hand 💞', tilt: -4 },
    { src: '/photos/WhatsApp Image 2027-01-01 at 00.40.31.jpeg', caption: 'Two jobs, one smile 🎉', tilt: 3 },
    { src: '/photos/WhatsApp Image 2027-01-01 at 00.30.52.jpeg', caption: 'Mom, slaying 💼', tilt: -2 },
    { src: '/photos/WhatsApp Image 2027-01-01 at 00.21.21.jpeg', caption: 'Dad vs the sun ☀️', tilt: 4 },
    { src: '/photos/WhatsApp Image 2027-01-01 at 00.44.28.jpeg', caption: 'Date day selfie 🍕', tilt: -3 },
    { src: '/photos/IMG_20270101_002025_587.jpg.jpeg', caption: 'Peek-a-boo 👀', tilt: 2 }
]

export default function MemoryWall() {
    const [open, setOpen] = useState<number | null>(null)

    return (
        <section className="py-20 px-4 relative">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16"
            >
                <h2 className="text-6xl md:text-8xl font-bold gradient-text font-['Pacifico'] mb-4">
                    2026 Memory Wall 🖼️
                </h2>
                <p className="text-2xl text-white">Tap a polaroid to see it up close!</p>
            </motion.div>

            <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-10">
                {memories.map((m, i) => (
                    <motion.button
                        key={m.src}
                        initial={{ opacity: 0, y: 60, rotate: m.tilt * 2 }}
                        whileInView={{ opacity: 1, y: 0, rotate: m.tilt }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, type: 'spring' }}
                        whileHover={{ scale: 1.08, rotate: 0, zIndex: 10 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setOpen(i)}
                        className="bg-white p-3 pb-4 rounded-md shadow-2xl text-center"
                    >
                        <div className="relative w-full aspect-[3/4] overflow-hidden bg-gray-200">
                            <Image
                                src={m.src}
                                alt={m.caption}
                                fill
                                sizes="(max-width: 768px) 50vw, 33vw"
                                className="object-cover"
                            />
                        </div>
                        <p className="mt-3 text-gray-800 text-lg md:text-xl font-['Pacifico']">{m.caption}</p>
                    </motion.button>
                ))}
            </div>

            <AnimatePresence>
                {open !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setOpen(null)}
                        className="fixed inset-0 z-50 bg-black/85 flex flex-col items-center justify-center p-4 cursor-pointer"
                    >
                        <motion.div
                            initial={{ scale: 0.6, rotate: -6 }}
                            animate={{ scale: 1, rotate: 0 }}
                            exit={{ scale: 0.6 }}
                            className="bg-white p-4 rounded-md max-w-md w-full"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Image
                                src={memories[open].src}
                                alt={memories[open].caption}
                                width={800}
                                height={1000}
                                className="w-full h-auto max-h-[75vh] object-contain"
                            />
                            <p className="mt-3 text-center text-gray-800 text-2xl font-['Pacifico']">
                                {memories[open].caption}
                            </p>
                        </motion.div>
                        <div className="mt-4 flex gap-4" onClick={(e) => e.stopPropagation()}>
                            <button
                                className="bg-white/20 text-white px-6 py-2 rounded-full"
                                onClick={() => setOpen((open + memories.length - 1) % memories.length)}
                            >
                                ← Prev
                            </button>
                            <button
                                className="bg-white/20 text-white px-6 py-2 rounded-full"
                                onClick={() => setOpen(null)}
                            >
                                Close ✖
                            </button>
                            <button
                                className="bg-white/20 text-white px-6 py-2 rounded-full"
                                onClick={() => setOpen((open + 1) % memories.length)}
                            >
                                Next →
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    )
}
