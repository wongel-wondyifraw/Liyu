import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Typography, Button, message } from 'antd';
import { HeartOutlined, SmileOutlined } from '@ant-design/icons';
import confetti from 'canvas-confetti';
import styles from '../styles/scrapbook.module.css';
import HuggingAvatars from './HuggingAvatars';

const { Title, Text, Paragraph } = Typography;

const missedYouMessages = [
    "I missed you too! 🥺",
    "Not as much as I missed you! ❤️",
    "I missed you already! 🥰",
    "Aww, I miss you more! 💕",
    "My heart just smiled! 🥹",
    "I was just thinking about you! 💭",
    "Sending you the biggest hug right now! 🫂",
    "You're my favorite thought! 💖",
    "Missing you comes in waves... 🌊",
    "I wish you were here! 👩‍❤️‍👨"
];

const Hero = () => {
    const [messageApi, contextHolder] = message.useMessage();
    const [showAvatars, setShowAvatars] = useState(false);

    const handleMissedYou = () => {
        const randomMsg = missedYouMessages[Math.floor(Math.random() * missedYouMessages.length)];
        messageApi.open({
            type: 'info',
            content: randomMsg,
            duration: 4,
            style: { fontFamily: 'var(--font-accent)', fontSize: '1.2rem' }
        });

        // Trigger Screen Shake globally by adding class to body temporarily
        document.body.classList.add(styles.shakeScreen);
        setTimeout(() => document.body.classList.remove(styles.shakeScreen), 500);

        setShowAvatars(true);
        triggerElegantConfetti();
    };

    const triggerElegantConfetti = () => {
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.8 },
            colors: ['#ff4d4f', '#ff85c0', '#ffffff']
        });
    };

    return (
        <section className={styles.heroSection} style={{ position: 'relative' }}>
            {contextHolder}
            {showAvatars && <HuggingAvatars onComplete={() => setShowAvatars(false)} />}

            {/* Background Elements */}
            <div style={{ position: 'absolute', inset: 0, zIndex: 0, opacity: 0.3, pointerEvents: 'none' }}>
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        style={{
                            position: 'absolute',
                            borderRadius: '50%',
                            backgroundColor: 'var(--color-dusty-rose)',
                            filter: 'blur(16px)',
                            width: Math.random() * 100 + 50,
                            height: Math.random() * 100 + 50,
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            y: [0, -20, 0],
                            opacity: [0.3, 0.6, 0.3],
                            scale: [1, 1.2, 1],
                        }}
                        transition={{
                            duration: Math.random() * 5 + 5,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                ))}
            </div>

            {/* You Missed Me Section - Top Right */}
            <motion.div 
                initial={{ opacity: 0, x: 50, rotate: 5 }}
                animate={{ opacity: 1, x: 0, rotate: [5, -2, 2, 0] }}
                transition={{ delay: 1, duration: 1.5, type: 'spring' }}
                style={{
                    position: 'absolute',
                    top: '20px',
                    right: '20px',
                    zIndex: 20,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    background: 'rgba(255, 255, 255, 0.7)',
                    backdropFilter: 'blur(10px)',
                    padding: '1rem',
                    borderRadius: '16px',
                    boxShadow: '0 8px 32px rgba(229, 152, 155, 0.2)',
                    border: '1px solid rgba(255, 255, 255, 0.5)'
                }}
            >
                <Text strong style={{ fontFamily: 'var(--font-accent)', color: 'var(--color-primary)', marginBottom: '0.5rem', fontSize: '1.1rem' }}>
                    You Missed Me?? 🥺
                </Text>
                <Button 
                    type="primary" 
                    shape="round" 
                    icon={<SmileOutlined />} 
                    onClick={handleMissedYou}
                    style={{ backgroundColor: 'var(--color-dusty-rose)', borderColor: 'var(--color-dusty-rose)' }}
                >
                    I Missed You
                </Button>
            </motion.div>

            <div style={{ position: 'relative', zIndex: 10, maxWidth: '800px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                >
                    <Title style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', margin: 0, color: 'var(--color-deep-cocoa)', letterSpacing: '0.05em' }}>
                        My Universe
                    </Title>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
                >
                    <Text style={{ fontSize: 'clamp(1.2rem, 3vw, 2rem)', fontFamily: 'var(--font-subheading)', color: 'var(--color-muted-terracotta)', fontStyle: 'italic' }}>
                        “The most beautiful chapter of my life.”
                    </Text>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    style={{ maxWidth: '600px', marginTop: '1rem' }}
                >
                    <Paragraph style={{ fontSize: '1.2rem', color: 'var(--color-soft-charcoal)', lineHeight: 1.8 }}>
                        In a world of billions, my heart chose you without hesitation.
                        You are my calm in chaos, my light in darkness, my forever.
                    </Paragraph>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2.5, duration: 1 }}
                >
                    <Button
                        type="primary"
                        shape="round"
                        size="large"
                        icon={<HeartOutlined />}
                        className={styles.scrollButton}
                        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
                    >
                        Scroll Through Our Story
                    </Button>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{ delay: 3, duration: 2, repeat: Infinity }}
                style={{ position: 'absolute', bottom: '2.5rem', color: 'var(--color-muted-terracotta)', zIndex: 10 }}
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
                </svg>
            </motion.div>
        </section>
    );
};

export default Hero;
