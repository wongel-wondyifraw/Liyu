import { motion } from 'framer-motion';
import { Typography, Button } from 'antd';
import { HeartOutlined } from '@ant-design/icons';
import styles from '../styles/scrapbook.module.css';

const { Title, Text, Paragraph } = Typography;

const Hero = () => {
    return (
        <section className={styles.heroSection}>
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
