import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Typography, Button } from 'antd';
import { HeartFilled } from '@ant-design/icons';
import styles from '../styles/envelope.module.css';

const { Title, Paragraph, Text } = Typography;

const LandingEnvelope = ({ onComplete }) => {
    const [isOpened, setIsOpened] = useState(false);
    const [showButton, setShowButton] = useState(false);
    const [isExiting, setIsExiting] = useState(false);

    const handleOpen = () => {
        if (!isOpened) {
            setIsOpened(true);
            setTimeout(() => setShowButton(true), 2000);
        }
    };

    const handleBegin = () => {
        setIsExiting(true);
        setTimeout(() => {
            onComplete();
        }, 1000); // Wait for exit animation
    };

    return (
        <AnimatePresence>
            {!isExiting && (
                <motion.div
                    className={styles.envelopeContainer}
                    initial={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.5, filter: 'blur(10px)' }}
                    transition={{ duration: 1, ease: [0.175, 0.885, 0.32, 1.275] }}
                >
                    <div 
                        className={`${styles.envelopeWrapper} ${isOpened ? styles.envelopeWrapperOpening : ''}`}
                        onClick={handleOpen}
                    >
                        {/* FLAP */}
                        <div className={`${styles.envelopeFlap} ${isOpened ? styles.flapOpen : ''}`}>
                            <div className={styles.seal}>
                                <HeartFilled />
                            </div>
                        </div>

                        {/* LETTER */}
                        <div className={`${styles.letter} ${isOpened ? styles.letterUp : ''}`}>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={isOpened ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                                transition={{ delay: 1, duration: 0.8 }}
                                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'space-between' }}
                            >
                                <div>
                                    <Title level={3} style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-primary, #ff4d4f)', margin: 0 }}>
                                        My Dearest
                                    </Title>
                                    <Paragraph style={{ fontFamily: 'var(--font-subheading)', fontSize: '1.2rem', color: 'var(--color-text-base)', marginTop: '1rem', fontStyle: 'italic' }}>
                                        I've collected our most beautiful moments here. Let me show you our story through my eyes.
                                    </Paragraph>
                                </div>
                                
                                <AnimatePresence>
                                    {showButton && (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.8 }}
                                            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                                        >
                                            <Button 
                                                type="primary" 
                                                shape="round" 
                                                size="large" 
                                                onClick={(e) => { e.stopPropagation(); handleBegin(); }}
                                                style={{ padding: '0 2rem', height: '3rem', fontSize: '1.1rem', fontFamily: 'var(--font-accent)', zIndex: 20 }}
                                            >
                                                Begin Our Story
                                            </Button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        </div>

                        {/* ENVELOPE FRONT BODY */}
                        <div className={styles.envelopeFront}>
                            {!isOpened && (
                                <div className={styles.badge}>
                                    <Text strong style={{ fontSize: '1.5rem', fontFamily: 'var(--font-heading)', color: 'var(--color-primary, #ff4d4f)' }}>
                                        From: Liyu
                                    </Text>
                                </div>
                            )}
                        </div>

                        {/* ENVELOPE BACK BASE */}
                        <div className={styles.envelopeBody} style={{ zIndex: 1 }}></div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default LandingEnvelope;
