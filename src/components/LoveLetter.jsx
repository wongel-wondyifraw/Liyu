import { motion } from 'framer-motion';
import { Typography, Row, Col } from 'antd';
import styles from '../styles/scrapbook.module.css';

const { Title, Paragraph } = Typography;

const LoveLetter = () => {
    return (
        <section className={`${styles.sectionPadding} ${styles.bgCreamWhite}`} style={{ overflow: 'hidden' }}>
            <div className={styles.maxWidthContainer}>
                <Row gutter={[48, 48]} align="middle">
                    {/* Image Side */}
                    <Col xs={24} md={12}>
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                        >
                            <div style={{ position: 'relative', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(229, 152, 155, 0.4)', aspectRatio: '3/4' }}>
                                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top right, var(--color-muted-terracotta), var(--color-dusty-rose))', opacity: 0.2, mixBlendMode: 'overlay', zIndex: 10 }}></div>
                                <img
                                    src="https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?q=80&w=1000&auto=format&fit=crop"
                                    alt="Romantic Moment"
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                            </div>
                        </motion.div>
                    </Col>

                    {/* Text Side */}
                    <Col xs={24} md={12}>
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            viewport={{ once: true }}
                            style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
                        >
                            <Title level={2} style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', color: 'var(--color-deep-cocoa)' }}>
                                What You Mean To Me
                            </Title>

                            <div style={{ fontSize: '1.2rem', color: 'var(--color-soft-charcoal)', lineHeight: 1.8 }}>
                                <Paragraph>
                                    “You are the peace my soul searched for. Loving you feels like coming home after a long journey—safe, warm, and exactly where I belong.”
                                </Paragraph>
                                <Paragraph>
                                    “Every day with you feels like a blessing I never knew I deserved. Your smile has the power to rewrite my worst days, and your laughter is my favorite melody.”
                                </Paragraph>
                                <Paragraph>
                                    “If I had to choose again, in every lifetime, in every universe, I would still choose you. You turned my ordinary moments into magic just by being there.”
                                </Paragraph>
                                <Paragraph style={{ fontFamily: 'var(--font-subheading)', fontSize: '1.5rem', color: 'var(--color-muted-terracotta)', fontStyle: 'italic', marginTop: '1rem' }}>
                                    “With you, forever doesn’t feel long enough.”
                                </Paragraph>
                            </div>

                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                style={{ width: '6rem', height: '4px', backgroundColor: 'var(--color-warm-gold)', borderRadius: '99px', marginTop: '1rem' }}
                            />
                        </motion.div>
                    </Col>
                </Row>
            </div>
        </section>
    );
};

export default LoveLetter;
