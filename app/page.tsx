'use client'

import { useState, useEffect } from 'react'
import Hero from '@/components/Hero'
import Timeline from '@/components/Timeline'
import LoveGame from '@/components/LoveGame'
import NewYearWish from '@/components/NewYearWish'
import FloatingHearts from '@/components/FloatingHearts'
import Scene3D from '@/components/Scene3D'
import MemoryWall from '@/components/MemoryWall'
import Questions2027 from '@/components/Questions2027'

export default function Home() {
    const [showFireworks, setShowFireworks] = useState(false)

    useEffect(() => {
        // Trigger fireworks after a delay
        const timer = setTimeout(() => setShowFireworks(true), 2000)
        return () => clearTimeout(timer)
    }, [])

    return (
        <main className="relative min-h-screen">
            {/* Background 3D Scene */}
            <div className="fixed inset-0 z-0">
                <Scene3D />
            </div>

            {/* Floating Hearts Animation */}
            <FloatingHearts />

            {/* Main Content */}
            <div className="relative z-10">
                {/* Hero Section */}
                <Hero />

                {/* Timeline Section */}
                <Timeline />

                {/* 2026 Memory Wall */}
                <MemoryWall />

                {/* Love Game Section */}
                <LoveGame />

                {/* 2027 Wishes & Questions */}
                <Questions2027 />

                {/* New Year Wishes */}
                <NewYearWish showFireworks={showFireworks} />
            </div>
        </main>
    )
}
