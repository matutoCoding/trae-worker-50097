import React from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import type { QuickEntry } from '@/types';

interface QuickEntryGridProps {
  entries: QuickEntry[];
  columns?: number;
}

const QuickEntryGrid: React.FC<QuickEntryGridProps> = ({ entries, columns = 4 }) => {
  const handleClick = (entry: QuickEntry) => {
    console.log('[QuickEntry] 点击入口:', entry.key, entry.pagePath);
    Taro.navigateTo({
      url: entry.pagePath,
      fail: (err) => {
        console.error('[QuickEntry] 跳转失败:', err);
        Taro.showToast({ title: '页面开发中', icon: 'none' });
      }
    });
  };

  return (
    <View className={styles.grid} style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
      {entries.map((entry) => (
        <View
          key={entry.key}
          className={styles.entryItem}
          style={{ backgroundColor: entry.bgColor }}
          onClick={() => handleClick(entry)}
        >
          <Text className={styles.entryEmoji}>{entry.emoji}</Text>
          <Text className={styles.entryTitle}>{entry.title}</Text>
          <Text className={styles.entryDesc}>{entry.desc}</Text>
        </View>
      ))}
    </View>
  );
};

export default QuickEntryGrid;
