import { motion } from 'framer-motion';
import { Typography, Row, Col, Card } from 'antd';
import styles from '../styles/scrapbook.module.css';

const { Title, Paragraph } = Typography;

const reasons = [
    "Your kindness that touches everyone",
    "Your intelligence and wit",
    "Your strength in tough times",
    "Your laugh that lights up a room",
    "Your heart that loves so deeply",
    "Your ambition and drive",
    "Your beauty, inside and out",
    "The way you make me feel safe"
];

const Reasons = () => {
    return (
        <section className={`${styles.sectionPadding} ${styles.bgCreamWhite}`}>
            <div className={styles.maxWidthContainer}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    style={{ textAlign: 'center', marginBottom: '4rem' }}
                >
                    <Title level={2} style={{ fontSize: '3rem', color: 'var(--color-deep-cocoa)' }}>
                        Why I Love You
                    </Title>
                </motion.div>

                <Row gutter={[24, 24]} justify="center">
                    {reasons.map((reason, index) => (
                        <Col xs={24} sm={12} md={6} key={index}>
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                whileHover={{ scale: 1.05, y: -5 }}
                                transition={{ duration: 0.3, delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <Card
                                    hoverable
                                    style={{
                                        height: '100%',
                                        minHeight: '150px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        textAlign: 'center',
                                        borderRadius: '12px',
                                        borderColor: 'var(--color-warm-ivory)',
                                        boxShadow: '0 10px 25px rgba(229, 152, 155, 0.15)'
                                    }}
                                    bodyStyle={{ padding: '2rem' }}
                                >
                                    <Paragraph style={{
                                        fontSize: '1.1rem',
                                        color: 'var(--color-soft-charcoal)',
                                        fontFamily: 'var(--font-body)',
                                        margin: 0,
                                        fontWeight: 500
                                    }}>
                                        {reason}
                                    </Paragraph>
                                </Card>
                            </motion.div>
                        </Col>
                    ))}
                </Row>
            </div>
        </section>
    );
};

export default Reasons;
