import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Typography, Row, Col, Image, Modal, Button } from 'antd';
import { HeartFilled } from '@ant-design/icons';
import styles from '../styles/scrapbook.module.css';
import imagesData from '../data/images.json';

const { Title, Paragraph } = Typography;

const Gallery = () => {
    const [secretClicks, setSecretClicks] = useState(0);
    const [showSecret, setShowSecret] = useState(false);

    const handleImageClick = (index) => {
        if (index === 0) { // Easter egg on the first image
            setSecretClicks(prev => {
                const newCount = prev + 1;
                if (newCount === 5) {
                    setShowSecret(true);
                    return 0;
                }
                return newCount;
            });
        }
    };

    return (
        <section className={`${styles.sectionPadding} ${styles.bgWarmIvory}`}>
            <div className={styles.maxWidthContainer}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    viewport={{ once: true }}
                    style={{ textAlign: 'center', marginBottom: '4rem' }}
                >
                    <Title level={2} style={{ fontSize: '3rem', color: 'var(--color-deep-cocoa)' }}>
                        Moments With You
                    </Title>
                </motion.div>

                <Row gutter={[32, 32]} justify="center">
                    <Image.PreviewGroup>
                        {imagesData.map((img, index) => (
                            <Col xs={24} sm={12} md={8} key={index}>
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    onClick={() => handleImageClick(index)}
                                    className={styles.polaroid}
                                >
                                    <Image
                                        src={img.src}
                                        alt={`Memory ${index + 1}`}
                                        style={{ width: '100%', height: 'auto', objectFit: 'cover' }}
                                        preview={{ mask: <div style={{ color: 'white' }}>Click to view full</div> }}
                                    />
                                    <div className={styles.polaroidCaption}>
                                        {img.caption || "Cherished Memory"}
                                    </div>
                                </motion.div>
                            </Col>
                        ))}
                    </Image.PreviewGroup>
                </Row>
            </div>

            <Modal
                title={<span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', color: 'var(--color-deep-cocoa)' }}><HeartFilled style={{ color: 'var(--color-dusty-rose)' }} /> You found it!</span>}
                open={showSecret}
                onCancel={() => setShowSecret(false)}
                footer={[
                    <Button key="close" type="primary" onClick={() => setShowSecret(false)} style={{ backgroundColor: 'var(--color-muted-terracotta)', borderColor: 'var(--color-muted-terracotta)', borderRadius: '99px' }}>
                        Close
                    </Button>
                ]}
                centered
                bodyStyle={{ textAlign: 'center', padding: '2rem 1rem' }}
            >
                <div style={{ fontSize: '4rem', marginBottom: '1rem', color: 'var(--color-dusty-rose)' }}>❤️</div>
                <Paragraph style={{ fontSize: '1.2rem', fontFamily: 'var(--font-body)', color: 'var(--color-soft-charcoal)' }}>
                    “You found the secret. You are my favorite notification.”
                </Paragraph>
            </Modal>
        </section>
    );
};

export default Gallery;
