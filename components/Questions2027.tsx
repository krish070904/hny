'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

const wishes = [
    { emoji: '💍', text: 'May 2027 be the year we finally make it official forever!' },
    { emoji: '💼', text: 'Two thriving careers, two fat salaries, zero Monday blues (okay, fewer).' },
    { emoji: '✈️', text: 'More trips, more dates, more terrible selfies together.' },
    { emoji: '💪', text: 'Healthy, happy and still bulky. Fitness goals: achieved (with snacks).' },
    { emoji: '🏡', text: 'A little step closer to our own home and our own chaos.' },
    { emoji: '😂', text: 'Fewer fights, louder laughs, and unlimited WiFi!' }
]

const questions = [
    {
        q: 'Will we get married in 2027? 💍',
        yes: "Mom said YES! 🎊 Dad is already looking for a venue (and a bigger budget).",
        no: 'Wrong button! Try again 😏'
    },
    {
        q: 'Will mom keep slaying at work? 💼',
        yes: 'Obviously. She is the CEO of everything. 👑',
        no: 'That button is broken. Like a CEO, she disapproves. 😎'
    },
    {
        q: 'Will dad finally learn to say "you look perfect" at the first try? 😅',
        yes: "Dad's trying. He has been practising in front of the mirror. 🪞",
        no: 'Dad says: "I plead the fifth." 🤐'
    },
    {
        q: 'Will we go on a big trip together? ✈️',
        yes: 'Pack your bags! Mom is already making the list (and the budget). 🧳',
        no: 'Nope, not an option. Pick again! 🌍'
    }
]

export default function Questions2027() {
    const [answers, setAnswers] = useState<Record<number, string>>({})
    const [dodges, setDodges] = useState<Record<number, number>>({})

    const dodge = (i: number) => {
        setDodges((d) => ({ ...d, [i]: (d[i] || 0) + 1 }))
    }

    return (
        <section className="py-20 px-4 relative">
            <div className="max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-14"
                >
                    <h2 className="text-6xl md:text-8xl font-bold gradient-text font-['Pacifico'] mb-4">
                        Hello, 2027! 🥂
                    </h2>
                    <p className="text-2xl text-white">Wishes, wild guesses and a few questions for the year ahead</p>
                </motion.div>

                {/* Wishes */}
                <div className="grid md:grid-cols-2 gap-5 mb-20">
                    {wishes.map((w, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.08 }}
                            whileHover={{ scale: 1.04, rotate: i % 2 === 0 ? -1 : 1 }}
                            className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border-2 border-pink-300/30 shadow-xl text-white text-xl flex gap-4 items-center"
                        >
                            <span className="text-5xl">{w.emoji}</span>
                            <span>{w.text}</span>
                        </motion.div>
                    ))}
                </div>

                {/* Questions */}
                <h3 className="text-4xl md:text-5xl text-center text-white font-bold mb-10">
                    Questions for 2027 🔮
                </h3>
                <div className="grid gap-6">
                    {questions.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border-2 border-pink-300/30 shadow-xl text-center"
                        >
                            <p className="text-2xl md:text-3xl text-white font-bold mb-6">{item.q}</p>
                            <AnimatePresence mode="wait">
                                {answers[i] ? (
                                    <motion.p
                                        key="answer"
                                        initial={{ scale: 0.5, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        className="text-xl md:text-2xl text-pink-200"
                                    >
                                        {answers[i]}
                                    </motion.p>
                                ) : (
                                    <motion.div
                                        key="buttons"
                                        className="flex justify-center items-center gap-6 min-h-[64px]"
                                    >
                                        <motion.button
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.9 }}
                                            style={{ scale: 1 + Math.min(dodges[i] || 0, 5) * 0.15 }}
                                            onClick={() => setAnswers((a) => ({ ...a, [i]: item.yes }))}
                                            className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-3 rounded-full text-xl font-bold shadow-lg"
                                        >
                                            Yes 💖
                                        </motion.button>
                                        <motion.button
                                            animate={{
                                                x: ((dodges[i] || 0) % 2 === 0 ? 1 : -1) * Math.min(dodges[i] || 0, 4) * 40,
                                                y: ((dodges[i] || 0) % 3) * -10
                                            }}
                                            onMouseEnter={() => dodge(i)}
                                            onClick={() => {
                                                dodge(i)
                                                if ((dodges[i] || 0) > 6) setAnswers((a) => ({ ...a, [i]: item.no }))
                                            }}
                                            className="bg-gray-700 text-white px-8 py-3 rounded-full text-xl font-bold"
                                        >
                                            No 🙈
                                        </motion.button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
