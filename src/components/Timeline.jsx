import { motion } from 'framer-motion';
import { Typography, Timeline as AntTimeline } from 'antd';
import { HeartFilled } from '@ant-design/icons';
import styles from '../styles/scrapbook.module.css';

const { Title, Text, Paragraph } = Typography;

const events = [
    {
        title: "The Day We Met",
        description: "The moment everything changed. A simple hello that rewrote my future.",
        date: "First Hello",
        color: "var(--color-dusty-rose)"
    },
    {
        title: "Our First Laugh",
        description: "I knew right then that I wanted to make you smile for the rest of my life.",
        date: "Connection",
        color: "var(--color-muted-terracotta)"
    },
    {
        title: "The Moment I Knew",
        description: "My heart quietly whispered, 'This is it.' You became my favorite notification and my safest place.",
        date: "Realization",
        color: "var(--color-warm-gold)"
    },
    {
        title: "Every Day Since",
        description: "Building our story, one beautiful memory at a time. Thank you for being my partner, my best friend, my love.",
        date: "Forever",
        color: "var(--color-dusty-rose)"
    },
];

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
                        {events.map((event, index) => (
                            <AntTimeline.Item
                                key={index}
                                dot={<HeartFilled style={{ fontSize: '1.2rem', color: event.color }} />}
                                color={event.color}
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
                                        {event.description}
                                    </Paragraph>
                                    <Text strong style={{ fontSize: '0.8rem', color: 'var(--color-warm-gold)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                        {event.date}
                                    </Text>
                                </div>
                            </AntTimeline.Item>
                        ))}
                    </AntTimeline>
                </motion.div>
            </div>
        </section>
    );
};

export default Timeline;
