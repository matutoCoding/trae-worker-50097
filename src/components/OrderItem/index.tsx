import React from 'react';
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

  const handleClick = () => {
    console.log('[OrderItem] 点击订单:', order.orderNo);
    if (onClick) {
      onClick();
    } else {
      Taro.navigateTo({
        url: `/pages/order-detail/index?id=${order.id}`,
        fail: (err) => {
          console.error('[OrderItem] 跳转订单详情失败:', err);
        }
      });
    }
  };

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
          {order.statusText}
        </View>
      </View>

      <View className={styles.petSection}>
        <Image 
          className={styles.petAvatar} 
          src={order.petInfo.avatar || 'https://picsum.photos/id/237/200/200'}
          mode="aspectFill"
        />
        <View className={styles.petInfo}>
          <View className={styles.petNameRow}>
            <Text className={styles.petName}>{order.petInfo.name}</Text>
            <Text className={styles.petBreed}>
              {order.petInfo.species} · {order.petInfo.breed}
            </Text>
          </View>
          <Text className={styles.petDetail}>
            {order.petInfo.gender === 'male' ? '♂' : '♀'} {order.petInfo.age} · {order.petInfo.weight}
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
