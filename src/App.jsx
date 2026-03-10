import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FloatButton, message, ConfigProvider, theme } from 'antd';
import { HeartFilled } from '@ant-design/icons';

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

function App() {
    // Global States
    const [isOpened, setIsOpened] = useState(false);
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [isMusicPlaying, setIsMusicPlaying] = useState(false);
    
    const [messageApi, contextHolder] = message.useMessage();

    const playConfetti = () => {
        messageApi.open({
            type: 'success',
            content: 'Sending virtual hugs and confetti! 🎉💖',
            icon: <HeartFilled style={{ color: 'var(--color-primary)' }} />,
            duration: 3,
        });
    };

    // Derived theme variables
    const currentThemeTokens = {
        colorPrimary: '#ff4d4f', // Required seed color
        borderRadius: 20,       // Global border radius
        colorBgBase: isDarkMode ? '#1a1a2e' : '#fff0f6', // Midnight Blue vs Sunset Pink/Cream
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
            root.style.setProperty('--color-dusty-rose', '#e94560'); // vibrant accent
            root.style.setProperty('--color-muted-terracotta', '#ff4d4f');
            root.style.setProperty('--color-warm-gold', '#ffd700');
            root.style.setProperty('--color-deep-cocoa', '#e0e0e0');
            root.style.setProperty('--color-soft-charcoal', '#b0b0b0');
            root.style.setProperty('--color-header-bg', 'rgba(26, 26, 46, 0.7)');
        } else {
            // Reset to default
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
            <div style={{ 
                position: 'relative', 
                width: '100%', 
                minHeight: '100vh',
                overflow: 'hidden', 
                backgroundColor: 'var(--color-cream-white)',
                transition: 'background-color 0.5s ease'
            }}>
                {contextHolder}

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

                            <main style={{ position: 'relative', zIndex: 10, paddingTop: '64px' }}>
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
                                style={{ right: 24, bottom: 24, paddingBottom: 20 }} 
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
