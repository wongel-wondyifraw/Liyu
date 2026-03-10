import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const avatars = ["🫂", "👩‍❤️‍👨", "💞", "💖", "🥹", "🌷"];

const HuggingAvatars = ({ onComplete }) => {
    const [elements, setElements] = useState([]);

    useEffect(() => {
        // Generate 15 random animated avatars
        const newElements = Array.from({ length: 15 }).map((_, i) => ({
            id: i,
            emoji: avatars[Math.floor(Math.random() * avatars.length)],
            startX: Math.random() * window.innerWidth,
            startY: window.innerHeight + 100, // start below screen
            endY: -100 - (Math.random() * 200), // end above screen
            duration: 3 + Math.random() * 4,
            delay: Math.random() * 0.5,
            scale: 1 + Math.random() * 2,
            rotate: (Math.random() - 0.5) * 90
        }));
        
        setElements(newElements);

        // Clean up component after longest duration + delay
        const cleanupTime = Math.max(...newElements.map(e => e.duration + e.delay)) * 1000 + 500;
        const timer = setTimeout(() => {
            onComplete();
        }, cleanupTime);

        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 9999, overflow: 'hidden' }}>
            <AnimatePresence>
                {elements.map((el) => (
                    <motion.div
                        key={el.id}
                        initial={{ 
                            position: 'absolute',
                            left: el.startX, 
                            top: el.startY, 
                            scale: 0,
                            rotate: 0,
                            opacity: 0
                        }}
                        animate={{ 
                            top: el.endY,
                            scale: el.scale,
                            rotate: el.rotate,
                            opacity: [0, 1, 1, 0]
                        }}
                        exit={{ opacity: 0 }}
                        transition={{ 
                            duration: el.duration, 
                            delay: el.delay, 
                            ease: [0.25, 1, 0.5, 1] // OutQuint easing
                        }}
                        style={{ fontSize: '2rem', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))' }}
                    >
                        {el.emoji}
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
};

export default HuggingAvatars;
