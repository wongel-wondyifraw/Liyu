import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FloatButton, message, ConfigProvider, theme } from 'antd';
import { HeartFilled, SmileOutlined } from '@ant-design/icons';
import confetti from 'canvas-confetti';

import styles from './styles/scrapbook.module.css';

// Components
import LandingEnvelope from './components/LandingEnvelope';
import Header from './components/Header';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import LoveLetter from './components/LoveLetter';
import Timeline from './components/Timeline';
import Reasons from './components/Reasons';
import Final from './components/Final';
import FloatingMemories from './components/FloatingMemories';
import HuggingAvatars from './components/HuggingAvatars';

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

function App() {
    // Global States
    const [isOpened, setIsOpened] = useState(false);
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [isMusicPlaying, setIsMusicPlaying] = useState(false);
    const [isShaking, setIsShaking] = useState(false);
    const [showAvatars, setShowAvatars] = useState(false);
    
    const [messageApi, contextHolder] = message.useMessage();

    const playConfetti = () => {
        messageApi.open({
            type: 'success',
            content: 'Sending virtual hugs and confetti! 🎉💖',
            icon: <HeartFilled style={{ color: 'var(--color-primary)' }} />,
            duration: 3,
        });
        triggerFireworks();
    };

    const triggerFireworks = () => {
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0, colors: ['#ff4d4f', '#ff85c0', '#fff0f6'] };

        const interval = setInterval(function() {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            confetti({ ...defaults, particleCount, origin: { x: Math.random(), y: Math.random() - 0.2 } });
        }, 250);
    };

    const handleMissedYou = () => {
        const randomMsg = missedYouMessages[Math.floor(Math.random() * missedYouMessages.length)];
        messageApi.open({
            type: 'info',
            content: randomMsg,
            duration: 4,
            style: { fontFamily: 'var(--font-accent)', fontSize: '1.2rem' }
        });

        // Trigger Screen Shake
        setIsShaking(true);
        setTimeout(() => setIsShaking(false), 500);

        // Trigger Avatars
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

    // Derived theme variables
    const currentThemeTokens = {
        colorPrimary: '#ff4d4f', 
        borderRadius: 20,       
        colorBgBase: isDarkMode ? '#1a1a2e' : '#fff0f6', 
        colorTextBase: isDarkMode ? '#e0e0e0' : '#4A2C2A',
        fontFamily: '"Inter", sans-serif',
    };

    // Apply CSS custom properties to root dynamically for custom CSS modules to use
    useEffect(() => {
        const root = document.documentElement;
        if (isDarkMode) {
            root.style.setProperty('--color-cream-white', '#16213e');
            root.style.setProperty('--color-soft-blush', '#1a1a2e');
            root.style.setProperty('--color-warm-ivory', '#0f3460');
            root.style.setProperty('--color-dusty-rose', '#e94560'); 
            root.style.setProperty('--color-muted-terracotta', '#ff4d4f');
            root.style.setProperty('--color-warm-gold', '#ffd700');
            root.style.setProperty('--color-deep-cocoa', '#e0e0e0');
            root.style.setProperty('--color-soft-charcoal', '#b0b0b0');
            root.style.setProperty('--color-header-bg', 'rgba(26, 26, 46, 0.7)');
        } else {
            root.style.setProperty('--color-cream-white', '#FFF8F0');
            root.style.setProperty('--color-soft-blush', '#fff0f6');
            root.style.setProperty('--color-warm-ivory', '#FAF3E0');
            root.style.setProperty('--color-dusty-rose', '#ff85c0');
            root.style.setProperty('--color-muted-terracotta', '#C8553D');
            root.style.setProperty('--color-warm-gold', '#E6B980');
            root.style.setProperty('--color-deep-cocoa', '#4A2C2A');
            root.style.setProperty('--color-soft-charcoal', '#3E3E3E');
            root.style.setProperty('--color-header-bg', 'rgba(255, 255, 255, 0.6)');
        }
    }, [isDarkMode]);

    return (
        <ConfigProvider
            theme={{
                algorithm: isDarkMode ? theme.darkAlgorithm : theme.defaultAlgorithm,
                token: currentThemeTokens,
                components: {
                    Typography: {
                        fontFamily: '"Playfair Display", serif'
                    }
                }
            }}
        >
            <div className={isShaking ? styles.shakeScreen : ''} style={{ 
                position: 'relative', 
                width: '100%', 
                minHeight: '100vh',
                overflow: 'hidden', 
                backgroundColor: 'var(--color-cream-white)',
                transition: 'background-color 0.5s ease'
            }}>
                {contextHolder}

                {showAvatars && <HuggingAvatars onComplete={() => setShowAvatars(false)} />}

                <AnimatePresence>
                    {!isOpened ? (
                        <LandingEnvelope key="envelope" onComplete={() => setIsOpened(true)} />
                    ) : (
                        <motion.div
                            key="main-app"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1, ease: [0.175, 0.885, 0.32, 1.275] }}
                            style={{ position: 'relative', width: '100%', minHeight: '100vh' }}
                        >
                            <Header 
                                isDarkMode={isDarkMode} 
                                setIsDarkMode={setIsDarkMode} 
                                isMusicPlaying={isMusicPlaying}
                                setIsMusicPlaying={setIsMusicPlaying}
                            />
                            
                            <FloatingMemories />

                            <main style={{ position: 'relative', zIndex: 10, paddingTop: '64px', paddingBottom: '60px' }}>
                                <Hero />
                                <Gallery />
                                <LoveLetter />
                                <Timeline />
                                <Reasons />
                                <Final />
                            </main>

                            {/* Floating Action Button */}
                            <FloatButton 
                                icon={<HeartFilled />} 
                                type="primary" 
                                style={{ right: 24, bottom: 84 }} 
                                onClick={playConfetti}
                                tooltip="Surprise!"
                            />

                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </ConfigProvider>
    );
}

export default App;
