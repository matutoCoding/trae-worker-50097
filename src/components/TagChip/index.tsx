import React from 'react';
import { View, Text } from '@tarojs/components';
import classnames from 'classnames';
import styles from './index.module.scss';

interface TagChipProps {
  label: string;
  type?: 'default' | 'primary' | 'warm' | 'success' | 'warning' | 'error';
  size?: 'sm' | 'md';
  active?: boolean;
  onClick?: () => void;
}

const TagChip: React.FC<TagChipProps> = ({ 
  label, 
  type = 'default', 
  size = 'md', 
  active = false,
  onClick 
}) => {
  return (
    <View
      className={classnames(
        styles.tag,
        styles[`tag_${type}`],
        styles[`tag_${size}`],
        active && styles.tag_active,
        onClick && styles.tag_clickable
      )}
      onClick={onClick}
    >
      <Text className={styles.tagText}>{label}</Text>
    </View>
  );
};

export default TagChip;
