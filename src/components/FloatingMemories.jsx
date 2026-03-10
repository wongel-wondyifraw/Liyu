import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { HeartFilled } from '@ant-design/icons';
import MemoryCard from './MemoryCard';
import textsData from '../data/texts.json';

const FloatingMemories = () => {
    const { scrollYProgress } = useScroll();

    const memories = textsData.map((text, i) => {
        const top = `${(i * 15) + (Math.random() * 10)}%`; 
        const isLeft = i % 2 === 0;
        const leftPosition = isLeft ? `${Math.random() * 20}%` : `${60 + Math.random() * 20}%`;
        const yOffset = useTransform(scrollYProgress, [0, 1], [0, -150 * (i + 1)]);

        return {
            ...text,
            top,
            left: leftPosition,
            delay: Math.random() * 5,
            duration: 15 + Math.random() * 10,
            yOffset
        };
    });

    return (
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 1 }}>
            
            {/* Tiny Heart Particles floating up constantly */}
            {[...Array(20)].map((_, i) => (
                <motion.div
                    key={`heart-${i}`}
                    style={{
                        position: 'absolute',
                        color: 'var(--color-dusty-rose)',
                        fontSize: `${Math.random() * 10 + 10}px`,
                        bottom: '-50px',
                        left: `${Math.random() * 100}%`,
                        opacity: 0.3 + Math.random() * 0.4
                    }}
                    animate={{
                        y: [0, -window.innerHeight * 1.5],
                        x: [0, (Math.random() - 0.5) * 100],
                        opacity: [0, 0.6, 0]
                    }}
                    transition={{
                        duration: 10 + Math.random() * 15,
                        repeat: Infinity,
                        ease: "linear",
                        delay: Math.random() * 5
                    }}
                >
                    <HeartFilled />
                </motion.div>
            ))}

            {memories.map((mem) => (
                <motion.div
                    key={mem.id}
                    style={{
                        position: 'absolute',
                        top: mem.top,
                        left: mem.left,
                        maxWidth: '300px',
                        y: mem.yOffset,
                        opacity: 0.5
                    }}
                    animate={{
                        y: [0, -30, 0],
                        x: [0, (Math.random() > 0.5 ? 20 : -20), 0]
                    }}
                    transition={{
                        duration: mem.duration,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: mem.delay
                    }}
                >
                    <MemoryCard content={mem.content} customStyle={{ transform: `rotate(${(Math.random() - 0.5) * 20}deg)` }} />
                </motion.div>
            ))}
        </div>
    );
};

export default FloatingMemories;
