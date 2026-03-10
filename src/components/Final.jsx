import { motion } from 'framer-motion';
import { Typography } from 'antd';
import { HeartFilled } from '@ant-design/icons';
import styles from '../styles/scrapbook.module.css';

const { Title, Paragraph } = Typography;

const Final = () => {
    return (
        <section className={`${styles.bgSoftBlush}`} style={{ minHeight: '50vh', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '5rem 1rem' }}>

            {/* Floating particles */}
            <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
                {[...Array(10)].map((_, i) => (
                    <motion.div
                        key={i}
                        style={{
                            position: 'absolute',
                            backgroundColor: 'var(--color-warm-gold)',
                            borderRadius: '50%',
                            opacity: 0.3,
                            width: Math.random() * 20 + 10,
                            height: Math.random() * 20 + 10,
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            y: [0, -50, 0],
                            opacity: [0.3, 0.8, 0.3],
                        }}
                        transition={{
                            duration: Math.random() * 5 + 3,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                style={{ zIndex: 10, maxWidth: '800px', textAlign: 'center' }}
            >
                <Title level={1} style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', color: 'var(--color-deep-cocoa)', marginBottom: '2rem' }}>
                    Forever
                </Title>

                <Paragraph style={{ fontSize: 'clamp(1.2rem, 3vw, 1.8rem)', color: 'var(--color-soft-charcoal)', marginBottom: '3rem', fontStyle: 'italic', fontFamily: 'var(--font-subheading)' }}>
                    "No matter where life takes us,<br />
                    I promise to walk beside you."
                </Paragraph>

                <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    style={{ display: 'inline-block' }}
                >
                    <HeartFilled className={styles.heartEmoji} />
                </motion.div>
            </motion.div>

            <footer style={{ position: 'absolute', bottom: '1rem', width: '100%', textAlign: 'center', fontSize: '0.9rem', color: 'var(--color-soft-charcoal)', opacity: 0.7 }}>
                <p style={{ margin: 0, fontFamily: 'var(--font-accent)' }}>Made with love, purely for you.</p>
            </footer>
        </section>
    );
};

export default Final;
