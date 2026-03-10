import { motion, useScroll, useTransform } from 'framer-motion';
import { Menu, Switch, Typography } from 'antd';
import { 
    HeartOutlined, 
    CameraOutlined, 
    MessageOutlined, 
    CustomerServiceOutlined,
    SunOutlined,
    MoonOutlined
} from '@ant-design/icons';
import { useState, useRef, useEffect } from 'react';

const { Text } = Typography;

const Header = ({ isDarkMode, setIsDarkMode, isMusicPlaying, setIsMusicPlaying }) => {
    const { scrollYProgress } = useScroll();
    const [current, setCurrent] = useState('story');
    const audioRef = useRef(null);

    // Initialize audio lazily or let App handle it. For now, simple object ref.
    useEffect(() => {
        audioRef.current = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'); // Placeholder royalty-free music
        audioRef.current.loop = true;
        audioRef.current.volume = 0.5;
        
        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current = null;
            }
        };
    }, []);

    useEffect(() => {
        if (!audioRef.current) return;
        if (isMusicPlaying) {
            // Attempt to play, browsers might block if no interaction occurred yet
            audioRef.current.play().catch(err => {
                console.log("Audio playback was prevented:", err);
                setIsMusicPlaying(false);
            });
        } else {
            audioRef.current.pause();
        }
    }, [isMusicPlaying]);

    const items = [
        {
            label: 'Our Story',
            key: 'story',
            icon: <HeartOutlined />,
            onClick: () => window.scrollTo({ top: 0, behavior: 'smooth' })
        },
        {
            label: 'Memories',
            key: 'memories',
            icon: <CameraOutlined />,
            onClick: () => {
                // Scroll to Gallery (roughly 100vh)
                window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })
            }
        },
        {
            label: 'Letters',
            key: 'letters',
            icon: <MessageOutlined />,
            onClick: () => {
                 // Scroll to LoveLetter (roughly 200vh)
                 window.scrollTo({ top: window.innerHeight * 2, behavior: 'smooth' })
            }
        },
    ];

    return (
        <header style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 900,
            background: 'var(--color-header-bg, rgba(255, 255, 255, 0.6))',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            borderBottom: '1px solid var(--color-border, rgba(255, 255, 255, 0.3))',
            padding: '0 1rem',
            transition: 'background 0.3s ease'
        }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>
                
                {/* Logo Area: Heartbeat Loop */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <motion.div
                        animate={{ scale: [1, 1.2, 1, 1.1, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    >
                        <HeartFilled style={{ color: 'var(--color-primary, #ff4d4f)', fontSize: '1.5rem' }} />
                    </motion.div>
                    <Text strong style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', color: 'var(--color-text-base)' }}>
                        You & I
                    </Text>
                </div>

                {/* Navigation Menu */}
                <div className="hidden md:block" style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
                    <Menu 
                        mode="horizontal" 
                        selectedKeys={[current]} 
                        items={items} 
                        style={{ 
                            background: 'transparent', 
                            borderBottom: 'none', 
                            justifyContent: 'center',
                            width: '400px',
                            fontFamily: 'var(--font-accent)'
                        }} 
                    />
                </div>

                {/* Right Actions: Music & Theme */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <Switch 
                        checkedChildren={<CustomerServiceOutlined />} 
                        unCheckedChildren={<CustomerServiceOutlined />} 
                        checked={isMusicPlaying}
                        onChange={setIsMusicPlaying}
                        title="Toggle Music"
                    />
                    <Switch 
                        checkedChildren={<MoonOutlined />} 
                        unCheckedChildren={<SunOutlined />} 
                        checked={isDarkMode}
                        onChange={setIsDarkMode}
                        title="Toggle Theme"
                    />
                </div>
            </div>

            {/* Scroll Progress Bar anchored to bottom of header */}
            <motion.div
                style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '2px',
                    backgroundColor: 'var(--color-primary, #ff4d4f)',
                    transformOrigin: 'left',
                    scaleX: scrollYProgress
                }}
            />
        </header>
    );
};

// Need to import HeartFilled here as well since it was used in markup but not imported top
import { HeartFilled } from '@ant-design/icons';

export default Header;
