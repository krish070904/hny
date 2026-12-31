'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import Image from 'next/image'

type Q = {
    question: string
    options: string[]
    correct: number
    funnyResponse: string
    wrongResponse?: string
    images?: string[]
    isImageQuestion?: boolean
}

const baseQuestions: Q[] = [
    {
        question: "What's my superpower?",
        options: ["Making you laugh 😂", "Being incredibly humble 😎", "Eating pizza 🍕", "All of the above ✨"],
        correct: 3,
        funnyResponse: "Correct! I'm basically a superhero, but with better hair! 💁‍♂️"
    },
    {
        question: "What do I love most about you?",
        options: ["Your smile 😊", "Your laugh 😄", "Your everything 💖", "Your tolerance of my jokes 🤪"],
        correct: 2,
        funnyResponse: "YES! Everything about you is perfect! (Except maybe your taste in choosing me 😅)"
    },
    {
        question: "Our relationship in one word?",
        options: ["Epic 🎬", "Legendary 🏆", "Magical ✨", "WiFi-dependent 📱"],
        correct: 2,
        funnyResponse: "Magical indeed! Though WiFi-dependent was a close second! 🪄"
    },
    {
        question: "What's our secret to happiness?",
        options: ["Good food 🍔", "Bad jokes 🤡", "Each other 💑", "Netflix 📺"],
        correct: 2,
        funnyResponse: "Each other! (But let's be honest, food and Netflix help too! 😋)"
    },
    {
        question: "BONUS ROUND! 🎯 Can you guess which photo shows your mom being MAD?",
        options: ["Photo 1 📸", "Photo 2 📸"],
        correct: 1,
        funnyResponse: "Correct! Photo 2 is the mad one! Though honestly, she looks adorable even when angry! 😅",
        wrongResponse: "Yup, you can't tell whether she's happy or mad anytime! She's the same always—harder than JEE to figure out! 😂🤯",
        images: [
            "/photos/WhatsApp Image 2026-01-01 at 00.34.48.jpeg",
            "/photos/WhatsApp Image 2026-01-01 at 00.34.59.jpeg"
        ],
        isImageQuestion: true
    }
]

const questions2026: Q[] = [
    {
        question: "What did mom do in 2026? 💼",
        options: ["Slayed her new job 💅", "Took a long nap 😴", "Ran away to Mars 🚀", "Just vibes ✨"],
        correct: 0,
        funnyResponse: "Slayed it! Boss lady energy all year! 👑"
    },
    {
        question: "What happened to dad by the end of 2026? 🎉",
        options: ["He got a job! 🥳", "He became a monk 🧘", "He won the lottery 🎰", "Still hunting 🕵️"],
        correct: 0,
        funnyResponse: "Yes! The struggle finally paid off! 💪"
    },
    {
        question: "What did we both get by the end of 2026? 💪",
        options: ["Super bulky 😎", "Super lean 🥗", "Super tall 📏", "Super sleepy 😪"],
        correct: 0,
        funnyResponse: "Bulky and proud! (And dad definitely did not notice anything about mom 🙈)"
    },
    {
        question: "What were we planning for the future? 💍",
        options: ["Opening a bakery 🥐", "Getting married! 💒", "Moving to the moon 🌙", "Adopting 10 cats 🐱"],
        correct: 1,
        funnyResponse: "Wedding bells are on the horizon! 🔔💕"
    }
]

const loveQuestions: Q[] = [
    ...baseQuestions.slice(0, -1),
    ...questions2026,
    baseQuestions[baseQuestions.length - 1]
]

export default function LoveGame() {
    const [currentQuestion, setCurrentQuestion] = useState(0)
    const [score, setScore] = useState(0)
    const [showResult, setShowResult] = useState(false)
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
    const [showFeedback, setShowFeedback] = useState(false)
    const [hearts, setHearts] = useState<Array<{ id: number; x: number; y: number }>>([])

    const handleAnswer = (index: number) => {
        setSelectedAnswer(index)
        setShowFeedback(true)

        if (index === loveQuestions[currentQuestion].correct) {
            setScore(score + 1)
            // Create hearts animation
            const newHearts = Array.from({ length: 10 }, (_, i) => ({
                id: Date.now() + i,
                x: Math.random() * 100,
                y: Math.random() * 100
            }))
            setHearts(newHearts)
            setTimeout(() => setHearts([]), 2000)
        }

        setTimeout(() => {
            if (currentQuestion < loveQuestions.length - 1) {
                setCurrentQuestion(currentQuestion + 1)
                setSelectedAnswer(null)
                setShowFeedback(false)
            } else {
                setShowResult(true)
            }
        }, 3000)
    }

    const resetGame = () => {
        setCurrentQuestion(0)
        setScore(0)
        setShowResult(false)
        setSelectedAnswer(null)
        setShowFeedback(false)
    }

    return (
        <section className="min-h-screen flex items-center justify-center py-20 px-4 relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 opacity-90" />

            {/* Flying Hearts */}
            {hearts.map((heart) => (
                <motion.div
                    key={heart.id}
                    initial={{ opacity: 1, scale: 0, x: '50%', y: '50%' }}
                    animate={{
                        opacity: 0,
                        scale: 2,
                        x: `${heart.x}%`,
                        y: `${heart.y}%`
                    }}
                    transition={{ duration: 2 }}
                    className="absolute text-6xl pointer-events-none"
                    style={{ left: '50%', top: '50%' }}
                >
                    ❤️
                </motion.div>
            ))}

            <div className="relative z-10 max-w-4xl w-full">
                {/* Title */}
                <motion.div
                    initial={{ opacity: 0, y: -50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-6xl md:text-8xl font-bold gradient-text font-['Pacifico'] mb-4">
                        Love Quiz 💘
                    </h2>
                    <p className="text-2xl text-white">
                        Let's see how well you know us! (Hint: All answers lead to love 😉)
                    </p>
                </motion.div>

                {!showResult ? (
                    <motion.div
                        key={currentQuestion}
                        initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
                        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                        transition={{ duration: 0.6 }}
                        className="bg-white/10 backdrop-blur-md rounded-3xl p-8 md:p-12 border-2 border-pink-300/30 shadow-2xl"
                    >
                        {/* Progress */}
                        <div className="mb-8">
                            <div className="flex justify-between text-white mb-2">
                                <span>Question {currentQuestion + 1} of {loveQuestions.length}</span>
                                <span>Score: {score} 💖</span>
                            </div>
                            <div className="w-full bg-gray-700 rounded-full h-3">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${((currentQuestion + 1) / loveQuestions.length) * 100}%` }}
                                    className="bg-gradient-to-r from-pink-500 to-purple-500 h-3 rounded-full"
                                />
                            </div>
                        </div>

                        {/* Question */}
                        <h3 className="text-3xl md:text-4xl text-white font-bold mb-8 text-center">
                            {loveQuestions[currentQuestion].question}
                        </h3>

                        {/* Images for Bonus Question */}
                        {loveQuestions[currentQuestion].isImageQuestion && loveQuestions[currentQuestion].images && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                                {loveQuestions[currentQuestion].images.map((img, idx) => (
                                    <div key={idx} className="relative">
                                        <div className="bg-white/10 p-2 rounded-2xl">
                                            <p className="text-white text-center font-bold mb-2">Photo {idx + 1}</p>
                                            <div className="relative rounded-xl overflow-hidden bg-gray-800" style={{ minHeight: '250px' }}>
                                                <Image
                                                    src={img}
                                                    alt={`Photo ${idx + 1}`}
                                                    width={400}
                                                    height={400}
                                                    className="w-full h-full object-contain"
                                                    style={{ maxHeight: '400px' }}
                                                    loading="lazy"
                                                    quality={75}
                                                    placeholder="blur"
                                                    blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mN8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg=="
                                                />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Options */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                            {loveQuestions[currentQuestion].options.map((option, index) => (
                                <motion.button
                                    key={index}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => handleAnswer(index)}
                                    disabled={selectedAnswer !== null}
                                    className={`p-6 rounded-2xl text-xl font-semibold transition-all ${selectedAnswer === null
                                        ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white hover:shadow-2xl'
                                        : selectedAnswer === index
                                            ? index === loveQuestions[currentQuestion].correct
                                                ? 'bg-green-500 text-white'
                                                : 'bg-red-500 text-white'
                                            : index === loveQuestions[currentQuestion].correct
                                                ? 'bg-green-500 text-white'
                                                : 'bg-gray-600 text-gray-300'
                                        }`}
                                >
                                    {option}
                                </motion.button>
                            ))}
                        </div>

                        {/* Feedback */}
                        {showFeedback && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`p-6 rounded-2xl text-center ${selectedAnswer === loveQuestions[currentQuestion].correct
                                    ? 'bg-green-500/20 border-2 border-green-400'
                                    : 'bg-red-500/20 border-2 border-red-400'
                                    }`}
                            >
                                <p className="text-2xl text-white mb-2">
                                    {selectedAnswer === loveQuestions[currentQuestion].correct ? '🎉 Correct!' : '💔 Oops!'}
                                </p>
                                <p className="text-lg text-white">
                                    {selectedAnswer === loveQuestions[currentQuestion].correct
                                        ? loveQuestions[currentQuestion].funnyResponse
                                        : (loveQuestions[currentQuestion].wrongResponse || loveQuestions[currentQuestion].funnyResponse)
                                    }
                                </p>
                            </motion.div>
                        )}
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="bg-white/10 backdrop-blur-md rounded-3xl p-12 border-2 border-pink-300/30 shadow-2xl text-center"
                    >
                        <div className="text-8xl mb-6">
                            {score === loveQuestions.length ? '🏆' : score >= loveQuestions.length / 2 ? '💖' : '💕'}
                        </div>
                        <h3 className="text-5xl font-bold text-white mb-4 font-['Pacifico']">
                            {score === loveQuestions.length
                                ? 'Perfect Score!'
                                : score >= loveQuestions.length / 2
                                    ? 'Great Job!'
                                    : 'Nice Try!'}
                        </h3>
                        <p className="text-3xl text-white mb-6">
                            You got {score} out of {loveQuestions.length} correct!
                        </p>
                        <p className="text-2xl text-pink-200 mb-8">
                            {score === loveQuestions.length
                                ? "You know us better than we know ourselves! That's true love! 💑"
                                : score >= loveQuestions.length / 2
                                    ? "Pretty good! But there's always more to learn about love! 💘"
                                    : "Hey, love isn't about scores, it's about the journey! ❤️"}
                        </p>
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={resetGame}
                            className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-12 py-4 rounded-full text-2xl font-bold shadow-2xl"
                        >
                            Play Again! 🔄
                        </motion.button>
                    </motion.div>
                )}
            </div>
        </section>
    )
}
