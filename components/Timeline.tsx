'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import { events2026, TimelineEvent } from './events2026'

const baseEvents: TimelineEvent[] = [
    {
        year: '2022',
        title: 'The Beginning 🌟',
        story: "So there I was, just minding my own business at the stationery shop, when I decided to mess with this girl. Little did I know, she wasn't just going to mess with my day—she was about to mess up my WHOLE LIFE! 😅 I was just trying to irritate her a bit, you know, casual fun. Plot twist: She won.",
        joke: "Pro tip: Don't irritate random girls at stationery shops. They might end up owning your heart (and your peace of mind) 🎯",
        image: '/photos/Screenshot_2023-11-17-00-05-01-17_1c337646f29875672b5a61192b9010f9.jpg',
        color: 'from-pink-500 to-rose-500'
    },
    {
        year: '2023',
        title: 'The Revenge Begins 😈',
        story: "Then your mom decided to take her revenge. And oh boy, did she! First jab landed on New Year 2023 when SHE texted ME 'Happy New Year.' Fast forward to today, and here I am making an entire website to wish her! 😂 She started irritating me back, and there I was—Mr. Sigma Male, full of attitude, thinking I was untouchable. Spoiler: I wasn't.",
        joke: "From 'I'm a sigma male' to 'Yes dear, whatever you say dear' in record time! 🏆",
        image: '/photos/Snapchat-1908073309.jpg',
        color: 'from-purple-500 to-indigo-500'
    },
    {
        year: '2023 September',
        title: 'Going Official (Sort Of) 🎂',
        story: "September 2023—my birthday! We went on our first long ride together, officially outside (but still lowkey, you know how it is). And guess what? Your mom hugged me for the FIRST TIME here! My heart did a backflip, a cartwheel, and probably filed for overtime. Best birthday gift ever!",
        joke: "My brain: 'Play it cool, man.' My heart: *Windows XP shutdown sound* 💻",
        image: '/photos/WhatsApp Image 2026-01-01 at 00.35.34.jpeg',
        color: 'from-blue-500 to-cyan-500'
    },
    {
        year: '2023 November',
        title: 'The Waiting Game ⏰',
        story: "By November, we started seeing each other seriously and actually had genuine interest in one another. But plot twist—your mom was scared of her parents! So your dad (that's me, the patient hero 😎) had to wait for BLOODY 3 MONTHS for this 5'4\" creature to accept his love. THREE MONTHS! But hey, we started spending day and night together. Although, let's be honest, your mom was more interested in me. Hehe! 😏",
        joke: "Waiting 3 months felt like waiting for a software update that keeps saying '5 minutes remaining' for 3 hours! ⏳",
        image: '/photos/IMG20231220145118.jpg',
        color: 'from-teal-500 to-green-500'
    },
    {
        year: '2023 December',
        title: 'The Domination Era 👑',
        story: "December was when I truly understood the power dynamics of this relationship. As you can see in the video, your mom started dominating me (and honestly, she's still going strong 😅). I was getting to know her better, learning her quirks, her habits... and discovering that she WASN'T ALLOWING ME TO KISS HER. The struggle was real, folks!",
        joke: "Me: 'Can I—' Her: 'No.' Me: 'But I didn't even—' Her: 'Still no.' 🚫",
        image: '/photos/VID20231220150035.mp4',
        color: 'from-yellow-500 to-orange-500',
        isVideo: true
    },
    {
        year: '2024 January',
        title: 'Going Public 📸',
        story: "January 2024! I thought, 'You know what? Let's give this a proper shot!' So we started dating KHULEAAM in public! Earlier we were dating, but we were hiding it like secret agents. And look at this pic—your mom is beautiful here too, like always. Actually, she's beautiful in every pic. (Yes, she's reading this over my shoulder, why do you ask? 😂)",
        joke: "From 'underground relationship' to 'Instagram official' real quick! 📱",
        image: '/photos/IMG20240127161442.jpg',
        color: 'from-red-500 to-pink-500'
    },
    {
        year: '2024 January',
        title: 'The Nervous Wreck 😰',
        story: "And TADA! She's mine from this moment! Although, confession time: I was about to DROP her in this pic because I was SO NERVOUS. Yeah, I'd never held a girl like this before, and her patli kamariya (tiny waist) was making me even MORE nervous! My hands were shaking like I was defusing a bomb. Except the bomb was adorable and smelled nice. 💕",
        joke: "My brain: 'Don't drop her, don't drop her, DON'T DROP HER!' My hands: *sweating profusely* 😅",
        image: '/photos/IMG20240129122716.jpg',
        color: 'from-fuchsia-500 to-purple-500'
    },
    {
        year: '2024 January',
        title: 'The Fighting Championship 🥊',
        story: "2024 was basically the 'Arguments and Fights Olympics,' and your mom was going for GOLD! Now, as you know, I'm a good person—practically a saint. I NEVER fight. But your mom? She fought with me about EVERYTHING. What should I do? I've been through A LOT, people! My patience has been tested more than a beta software. 😤",
        joke: "Her: 'You never listen!' Me: 'Sorry, what?' Her: *death stare* Me: 'I mean, yes dear!' 🎭",
        image: '/photos/IMG20240129122317.jpg',
        color: 'from-violet-500 to-purple-500'
    },
    {
        year: '2024 April',
        title: 'The Adjustment Phase 💔➡️💕',
        story: "April brought us another cute photo (credit to our friend Radhika, whom you might know). Your mom is staring in this pic—we were going through our 'normal heartbreak and adjustment' phase. We had to break away from our friend group and figure out how to be just US. Turns out, arguments and fights don't break you apart—they bring you closer. Who knew? (Okay, everyone knew, but I had to learn it the hard way!)",
        joke: "Breaking up with your friend group is harder than breaking up with your ex. Wait, that came out wrong... 😅",
        image: '/photos/IMG-20240130-WA0089.jpg',
        color: 'from-amber-500 to-yellow-500'
    },
    {
        year: '2024 November',
        title: 'Birthday Month Vibes 🎂',
        story: "November—your mom's birthday month! IDK why, but she looks especially good during this period. Maybe it's the birthday glow? Although I'm not able to do TOO MUCH for her yet (I'm hustling, I swear!), she still says 'You never give me time, blah blah blah.' Actually, she was MAD in this pic, but somehow still looks like a teddy bear. An angry, adorable teddy bear that I'm slightly scared of. 🧸",
        joke: "Her: 'You never have time for me!' Me: *literally making a whole website for her* 'Am I a joke to you?' 😂",
        image: '/photos/Snapchat-1329832534.jpg',
        color: 'from-rose-500 to-pink-500'
    },
    {
        year: '2025 January',
        title: 'The Rescue Mission 🦸‍♀️',
        story: "January 2025 hit different. I was in my most downfall phase—complete introvert mode, shutting everyone out, basically becoming a human version of Internet Explorer (slow, outdated, and nobody wanted me around 😅). But then your mom, being the superhero she is, pulled me out via her pallu like some Bollywood movie scene! She kept me safe, held me together when I was falling apart, and reminded me that I wasn't alone. This woman literally saved me from drowning in my own thoughts. Forever grateful for her. 💕",
        joke: "She grabbed my hand (well, technically her pallu) and said 'Chalo, enough drama!' Best rescue mission ever! 🎬",
        image: '/photos/WhatsApp Image 2026-01-01 at 00.45.43.jpeg',
        color: 'from-indigo-500 to-purple-500'
    },
    {
        year: '2025',
        title: 'Healing & Happiness 🌈',
        story: "Somewhere in 2025, things started getting better. The clouds began to clear, and I started feeling normal again. It wasn't an overnight transformation—it was gradual, like watching a sunrise. Your mom was there through every small step, every tiny victory, every moment of progress. We spent time together, just being present, just existing in each other's company. No pressure, no expectations, just two people healing and growing together. She showed me that it's okay to not be okay, and it's even better to have someone who stays when you're at your worst. This phase taught me that love isn't just about the good times—it's about holding hands through the storms too. 🌟",
        joke: "From 'I want to be alone' to 'Where are you? Come back!' Real character development! 📈",
        image: '/photos/WhatsApp Image 2026-01-01 at 00.34.17.jpeg',
        color: 'from-cyan-500 to-blue-500'
    },
    {
        year: 'End of 2025',
        title: 'The Comeback Kid 🎉',
        story: "By the end of 2025, I was BACK! My extrovert personality was pulled out of retirement like a superhero coming out of hiding. We started going out with friends, roaming here and there, making memories like there's no tomorrow. Yeah, placement season was going on, and everyone was stressed about jobs and future and all that 'responsible adult' stuff. But us? We said 'Who gives a fuck, we're looking for MEMORIES!' (Okay, we cared a little, but memories first, placements second! 😎) Life felt good again, and I had her to thank for it.",
        joke: "Placements: 'You should be studying!' Us: 'But have you tried making memories instead?' 🎊",
        image: '/photos/WhatsApp Image 2026-01-01 at 00.33.27.jpeg',
        color: 'from-green-500 to-teal-500'
    },
    {
        year: 'End of 2025',
        title: 'Our First Project Together 💻',
        story: "End of 2025 brought something special—our FIRST PROJECT TOGETHER! Official, on paper, both our names side by side. Yeah! Although, let's be real, most of the work was done by me and your mom (okay, mostly me 😏). She was the researcher, diving deep into data and information, while I was the coder, turning caffeine into code. We made a great team! Oh, and in this pic? She's COMPLETELY MAD. Like, literally about to bite me. I probably made a joke about doing more work or something. Worth it though! 😂",
        joke: "Teamwork: She researches, I code, she gets mad, I apologize. Perfect system! 👨‍💻👩‍🔬",
        image: '/photos/WhatsApp Image 2026-01-01 at 00.31.50.jpeg',
        color: 'from-orange-500 to-red-500'
    },
    {
        year: 'End of 2025',
        title: 'The Monkey Moment 🐵',
        story: "Look at this monkey! Wait... have you seen this face somewhere before? 🤔 Oh right, IT'S YOUR MOM! 😂 Just kidding (kind of). But seriously, this pic is pure gold. That expression, that vibe, that energy—classic your-mom-being-adorable moment. I showed her this and she got mad (again), but I couldn't stop laughing. She's like a cute little monkey sometimes, and I mean that in the most loving way possible! This is definitely going in the 'photos to embarrass her with later' collection. 🙈",
        joke: "Me: 'You look like a monkey here!' Her: 'I'll show you monkey!' *chases me around* Worth it! 🏃‍♂️💨",
        image: '/photos/WhatsApp Image 2026-01-01 at 00.55.01.jpeg',
        color: 'from-yellow-500 to-amber-500'
    }
]

const timelineEvents: TimelineEvent[] = [...baseEvents, ...events2026]

export default function Timeline() {
    const containerRef = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start end', 'end start']
    })

    return (
        <section ref={containerRef} className="py-20 px-4 relative">
            {/* Section Title */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center mb-20"
            >
                <h2 className="text-6xl md:text-8xl font-bold gradient-text font-['Pacifico'] mb-4">
                    The Timeline of Us 📅
                </h2>
                <p className="text-2xl text-white">
                    A journey through chaos, love, and lots of laughter!
                </p>
            </motion.div>

            {/* Timeline Events */}
            <div className="max-w-7xl mx-auto relative">
                {/* Center Line */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-pink-500 via-purple-500 to-blue-500 hidden md:block" />

                {timelineEvents.map((event, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className={`mb-20 flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''
                            }`}
                    >
                        {/* Content Card */}
                        <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12'}`}>
                            <motion.div
                                whileHover={{ scale: 1.05, rotate: index % 2 === 0 ? 2 : -2 }}
                                className={`bg-gradient-to-br ${event.color} p-1 rounded-3xl shadow-2xl`}
                            >
                                <div className="bg-gray-900/90 backdrop-blur-md rounded-3xl p-6">
                                    {/* Year Badge */}
                                    <div className="inline-block bg-white/20 px-6 py-2 rounded-full mb-4">
                                        <span className="text-2xl font-bold text-white">{event.year}</span>
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-3xl font-bold text-white mb-4 font-['Pacifico']">
                                        {event.title}
                                    </h3>

                                    {/* Story */}
                                    <p className="text-lg text-gray-200 mb-4 leading-relaxed">
                                        {event.story}
                                    </p>

                                    {/* Joke */}
                                    <div className="bg-yellow-400/20 border-2 border-yellow-400/50 rounded-2xl p-4 mt-4">
                                        <p className="text-yellow-200 italic">
                                            {event.joke}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>

                        {/* Center Dot */}
                        <div className="hidden md:block w-2/12 flex justify-center my-8 md:my-0">
                            <motion.div
                                whileHover={{ scale: 1.5 }}
                                className={`w-8 h-8 rounded-full bg-gradient-to-br ${event.color} border-4 border-white shadow-lg pulse-heart`}
                            />
                        </div>

                        {/* Image/Video */}
                        <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'} mt-8 md:mt-0`}>
                            <motion.div
                                whileHover={{ scale: 1.05, rotate: index % 2 === 0 ? -3 : 3 }}
                                className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/30 bg-gray-800"
                            >
                                {event.isVideo ? (
                                    <video
                                        src={event.image}
                                        controls
                                        preload="metadata"
                                        className="w-full h-auto max-h-96 object-contain"
                                    />
                                ) : (
                                    <div className="relative w-full" style={{ minHeight: '300px', maxHeight: '500px' }}>
                                        <Image
                                            src={event.image}
                                            alt={event.title}
                                            width={500}
                                            height={500}
                                            className="w-full h-full object-contain"
                                            style={{ maxHeight: '500px' }}
                                            loading={index < 2 ? 'eager' : 'lazy'}
                                            priority={index < 2}
                                            quality={75}
                                            placeholder="blur"
                                            blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mN8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg=="
                                        />
                                    </div>
                                )}
                                <div className={`absolute inset-0 bg-gradient-to-t ${event.color} opacity-10 pointer-events-none`} />
                            </motion.div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* End Message */}
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="text-center mt-20"
            >
                <div className="inline-block bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 p-1 rounded-3xl">
                    <div className="bg-gray-900 rounded-3xl px-12 py-8">
                        <p className="text-3xl md:text-4xl text-white font-['Pacifico']">
                            And the adventure continues... 💕
                        </p>
                        <p className="text-xl text-gray-300 mt-4">
                            From irritating strangers to irritating each other for life! hope your mom will take care of this website ahead and code it better🚀
                        </p>
                    </div>
                </div>
            </motion.div>
        </section>
    )
}
