import React from 'react';
import { motion } from 'framer-motion';
import { Card, Typography } from 'antd';
import styles from '../styles/scrapbook.module.css';

const { Paragraph } = Typography;

const MemoryCard = ({ title, content, customStyle }) => {
    return (
        <motion.div
            style={customStyle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
        >
            <Card className={styles.floatingMemoryCard} bordered={false}>
                {title && (
                    <Typography.Title level={5} style={{ color: 'var(--color-muted-terracotta)', marginBottom: '8px', fontFamily: 'var(--font-heading)' }}>
                        {title}
                    </Typography.Title>
                )}
                <Paragraph style={{ color: 'var(--color-deep-cocoa)', fontSize: '1.1rem', fontStyle: 'italic', margin: 0, fontFamily: 'var(--font-subheading)' }}>
                    "{content}"
                </Paragraph>
            </Card>
        </motion.div>
    );
};

export default MemoryCard;
