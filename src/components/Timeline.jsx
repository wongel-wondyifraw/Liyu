import { motion } from 'framer-motion';
import { Typography, Timeline as AntTimeline } from 'antd';
import { HeartFilled } from '@ant-design/icons';
import styles from '../styles/scrapbook.module.css';
import textsData from '../data/texts.json';

const { Title, Text, Paragraph } = Typography;

// We assign romantic colors dynamically based on index if not stored in json
const colors = ["var(--color-dusty-rose)", "var(--color-muted-terracotta)", "var(--color-warm-gold)", "var(--color-primary, #ff4d4f)"];

const Timeline = () => {
    return (
        <section className={`${styles.sectionPadding} ${styles.bgSoftBlush}`}>
            <div className={styles.maxWidthContainer} style={{ maxWidth: '800px' }}>
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    style={{ textAlign: 'center', marginBottom: '4rem' }}
                >
                    <Title level={2} style={{ fontSize: '3rem', color: 'var(--color-deep-cocoa)' }}>
                        Our Journey
                    </Title>
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    viewport={{ once: true }}
                >
                    <AntTimeline mode="alternate">
                        {textsData.map((event, index) => {
                            const eventColor = colors[index % colors.length];
                            return (
                                <AntTimeline.Item
                                    key={event.id || index}
                                    dot={<HeartFilled style={{ fontSize: '1.2rem', color: eventColor }} />}
                                    color={eventColor}
                                >
                                    <div style={{
                                        padding: '1.5rem',
                                        background: 'rgba(255,255,255,0.8)',
                                        backdropFilter: 'blur(4px)',
                                        borderRadius: '8px',
                                        boxShadow: '0 4px 15px rgba(229, 152, 155, 0.2)',
                                        marginBottom: '2rem',
                                        textAlign: index % 2 === 0 ? 'right' : 'left'
                                    }}>
                                        <Title level={4} style={{ margin: 0, color: 'var(--color-deep-cocoa)', fontFamily: 'var(--font-heading)' }}>
                                            {event.title}
                                        </Title>
                                        <Paragraph style={{ marginTop: '0.5rem', marginBottom: '0.5rem', color: 'var(--color-soft-charcoal)' }}>
                                            {event.content}
                                        </Paragraph>
                                        <Text strong style={{ fontSize: '0.8rem', color: 'var(--color-warm-gold)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                            {event.id.replace(/-/g, ' ')}
                                        </Text>
                                    </div>
                                </AntTimeline.Item>
                            );
                        })}
                    </AntTimeline>
                </motion.div>
            </div>
        </section>
    );
};

export default Timeline;
