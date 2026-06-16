import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';

interface PageCardProps {
  title?: string;
  extra?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

const PageCard: React.FC<PageCardProps> = ({ title, extra, children, className = '' }) => {
  return (
    <View className={`${styles.card} ${className}`}>
      {title && (
        <View className={styles.cardHeader}>
          <Text className={styles.cardTitle}>{title}</Text>
          {extra && <View className={styles.cardExtra}>{extra}</View>}
        </View>
      )}
      <View className={styles.cardBody}>{children}</View>
    </View>
  );
};

export default PageCard;
