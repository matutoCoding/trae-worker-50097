import React, { useMemo } from 'react';
import { View, Text, Image } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import type { Order } from '@/types';
import { orderStatusConfig } from '@/data/mock';

interface OrderItemProps {
  order: Order;
  onClick?: () => void;
}

const OrderItem: React.FC<OrderItemProps> = ({ order, onClick }) => {
  const status = orderStatusConfig[order.status] || orderStatusConfig.pending;
  const pet = useMemo(() => order.pet || order.petInfo, [order]);

  const speciesLabel = useMemo(() => {
    if (!pet) return '';
    switch (pet.species) {
      case 'dog': return '🐶 狗狗';
      case 'cat': return '🐱 猫咪';
      case 'rabbit': return '🐰 兔兔';
      case 'bird': return '🐦 小鸟';
      default: return '🐾 其他';
    }
  }, [pet]);

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      Taro.navigateTo({
        url: `/pages/order-detail/index?id=${order.id}`,
        fail: (err) => {
          console.error('[OrderItem] 跳转订单详情失败:', err);
          Taro.showToast({ title: '页面加载失败', icon: 'none' });
        }
      });
    }
  };

  if (!pet) {
    return null;
  }

  return (
    <View className={styles.orderCard} onClick={handleClick}>
      <View className={styles.orderHeader}>
        <View className={styles.orderNoRow}>
          <Text className={styles.orderNo}>订单号: {order.orderNo}</Text>
        </View>
        <View 
          className={styles.statusTag}
          style={{ backgroundColor: status.bgColor, color: status.color }}
        >
          {status.text}
        </View>
      </View>

      <View className={styles.petSection}>
        <Image 
          className={styles.petAvatar} 
          src={pet.avatar || 'https://picsum.photos/id/237/200/200'}
          mode="aspectFill"
        />
        <View className={styles.petInfo}>
          <View className={styles.petNameRow}>
            <Text className={styles.petName}>{pet.name}</Text>
            <Text className={styles.petBreed}>
              {speciesLabel} · {pet.breed}
            </Text>
          </View>
          <Text className={styles.petDetail}>
            {pet.gender === 'male' ? '♂' : '♀'} {pet.age} · {pet.weight}
          </Text>
          <Text className={styles.orderTime}>下单时间: {order.createTime}</Text>
        </View>
      </View>

      <View className={styles.orderFooter}>
        <View className={styles.serviceTags}>
          {order.hallName && (
            <Text className={styles.serviceTag}>🕯️ {order.hallName}</Text>
          )}
          {order.cremationType && (
            <Text className={styles.serviceTag}>
              🔥 {order.cremationType === 'single' ? '单独火化' : '集体火化'}
            </Text>
          )}
          {order.pawPrint && <Text className={styles.serviceTag}>🐾 爪印留存</Text>}
        </View>
        <View className={styles.priceSection}>
          <Text className={styles.priceLabel}>合计</Text>
          <Text className={styles.priceValue}>¥{order.totalPrice.toLocaleString()}</Text>
        </View>
      </View>
    </View>
  );
};

export default OrderItem;
