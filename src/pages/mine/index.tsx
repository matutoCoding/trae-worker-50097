import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import OrderItem from '@/components/OrderItem';
import { mockOrderList, mockCareFollowUps, mockPetList, mockCloudMemorials } from '@/data/mock';

type OrderFilter = 'all' | 'pending' | 'progress' | 'done';

interface MenuItemConfig {
  key: string;
  icon: string;
  bgColor: string;
  title: string;
  badge?: string;
  path?: string;
}

const MinePage: React.FC = () => {
  const [filter, setFilter] = useState<OrderFilter>('all');
  const [orders] = useState(mockOrderList);

  const filteredOrders = useMemo(() => {
    switch (filter) {
      case 'pending':
        return orders.filter(o => ['pending'].includes(o.status));
      case 'progress':
        return orders.filter(o => ['picking_up', 'farewell', 'cremating', 'ashes_ready'].includes(o.status));
      case 'done':
        return orders.filter(o => ['completed'].includes(o.status));
      default:
        return orders;
    }
  }, [filter, orders]);

  const pendingCareCount = mockCareFollowUps.filter(c => c.status === 'pending').length;

  const menuItems: MenuItemConfig[] = [
    { key: 'pet', icon: '🐾', bgColor: '#FFFBEB', title: '宠物档案管理', path: '/pages/pet-profile/index' },
    { key: 'care', icon: '💚', bgColor: '#F0FDF4', title: '关怀回访记录', badge: pendingCareCount > 0 ? String(pendingCareCount) : undefined, path: '/pages/care-followup/index' },
    { key: 'memorial', icon: '🕊️', bgColor: '#F3F0FF', title: '我的云纪念馆', path: '/pages/cloud-memorial/index' },
    { key: 'anniversary', icon: '📅', bgColor: '#FEF2F2', title: '纪念日管理', path: '/pages/cloud-memorial/index' },
    { key: 'address', icon: '📍', bgColor: '#EFF6FF', title: '常用地址管理' },
    { key: 'service', icon: '🎧', bgColor: '#FDF4FF', title: '联系客服' },
    { key: 'feedback', icon: '💬', bgColor: '#FFF7ED', title: '意见反馈' },
    { key: 'about', icon: 'ℹ️', bgColor: '#F3F4F6', title: '关于我们' }
  ];

  const handleMenuClick = (item: MenuItemConfig) => {
    console.log('[MinePage] 点击菜单:', item.key);
    if (item.path) {
      Taro.navigateTo({
        url: item.path,
        fail: (err) => {
          console.error('[MinePage] 跳转失败:', err);
          Taro.showToast({ title: '功能开发中', icon: 'none' });
        }
      });
    } else {
      Taro.showToast({ title: '功能开发中', icon: 'none' });
    }
  };

  const handleQuickOrderClick = (type: string) => {
    console.log('[MinePage] 快速查看订单类型:', type);
    switch (type) {
      case 'pending': setFilter('pending'); break;
      case 'progress': setFilter('progress'); break;
      case 'done': setFilter('done'); break;
      default: setFilter('all');
    }
  };

  const handleCreateOrder = () => {
    console.log('[MinePage] 去创建订单');
    Taro.switchTab({
      url: '/pages/booking/index',
      fail: (err) => console.error('[MinePage] 切换tab失败:', err)
    });
  };

  const orderStats = useMemo(() => ({
    pending: orders.filter(o => ['pending'].includes(o.status)).length,
    progress: orders.filter(o => ['picking_up', 'farewell', 'cremating', 'ashes_ready'].includes(o.status)).length,
    done: orders.filter(o => ['completed'].includes(o.status)).length
  }), [orders]);

  return (
    <View className={styles.container}>
      <View className={styles.userHeader}>
        <Text className={styles.userDecoration}>🐾</Text>
        <View className={styles.userContent}>
          <View className={styles.avatar}>
            <Text>👤</Text>
          </View>
          <View className={styles.userInfo}>
            <Text className={styles.userName}>爱宠人士</Text>
            <Text className={styles.userPhone}>138****8888</Text>
            <View className={styles.userTag}>💎 尊享会员</View>
          </View>
        </View>
      </View>

      <View className={styles.statsBar}>
        <View className={styles.statsBarItem}>
          <Text className={styles.statsBarNumber}>{orders.length}</Text>
          <Text className={styles.statsBarLabel}>全部订单</Text>
        </View>
        <View className={styles.statsBarDivider} />
        <View className={styles.statsBarItem}>
          <Text className={styles.statsBarNumber}>{orderStats.progress}</Text>
          <Text className={styles.statsBarLabel}>服务中</Text>
        </View>
        <View className={styles.statsBarDivider} />
        <View className={styles.statsBarItem}>
          <Text className={styles.statsBarNumber}>{mockPetList.length}</Text>
          <Text className={styles.statsBarLabel}>宠物档案</Text>
        </View>
        <View className={styles.statsBarDivider} />
        <View className={styles.statsBarItem}>
          <Text className={styles.statsBarNumber}>{mockCloudMemorials.length}</Text>
          <Text className={styles.statsBarLabel}>纪念馆</Text>
        </View>
      </View>

      <ScrollView scrollY enhanced showScrollbar={false}>
        <View className={styles.orderTabs}>
          <View className={styles.orderTabsHeader}>
            <Text className={styles.orderTabsTitle}>我的订单</Text>
            <Text className={styles.orderTabsMore}>全部订单 →</Text>
          </View>
          <View className={styles.orderTabsRow}>
            <View className={styles.orderTabItem} onClick={() => handleQuickOrderClick('pending')}>
              <View className={styles.orderTabIcon} style={{ background: '#FFFBEB' }}>📋</View>
              <Text className={styles.orderTabLabel}>
                待处理 {orderStats.pending > 0 && `(${orderStats.pending})`}
              </Text>
            </View>
            <View className={styles.orderTabItem} onClick={() => handleQuickOrderClick('progress')}>
              <View className={styles.orderTabIcon} style={{ background: '#F3F0FF' }}>🚚</View>
              <Text className={styles.orderTabLabel}>
                服务中 {orderStats.progress > 0 && `(${orderStats.progress})`}
              </Text>
            </View>
            <View className={styles.orderTabItem} onClick={() => handleQuickOrderClick('done')}>
              <View className={styles.orderTabIcon} style={{ background: '#ECFDF5' }}>✅</View>
              <Text className={styles.orderTabLabel}>
                已完成 {orderStats.done > 0 && `(${orderStats.done})`}
              </Text>
            </View>
            <View className={styles.orderTabItem} onClick={() => Taro.navigateTo({ url: `/pages/order-detail/index?id=${mockOrderList[0]?.id || 'order_001'}` })}>
              <View className={styles.orderTabIcon} style={{ background: '#FEF2F2' }}>💰</View>
              <Text className={styles.orderTabLabel}>费用结算</Text>
            </View>
          </View>
        </View>

        <View className={styles.orderListWrap}>
          <View className={styles.filterTabs}>
            <View 
              className={`${styles.filterTab} ${filter === 'all' ? styles.active : ''}`}
              onClick={() => setFilter('all')}
            >全部</View>
            <View 
              className={`${styles.filterTab} ${filter === 'pending' ? styles.active : ''}`}
              onClick={() => setFilter('pending')}
            >待处理</View>
            <View 
              className={`${styles.filterTab} ${filter === 'progress' ? styles.active : ''}`}
              onClick={() => setFilter('progress')}
            >服务中</View>
            <View 
              className={`${styles.filterTab} ${filter === 'done' ? styles.active : ''}`}
              onClick={() => setFilter('done')}
            >已完成</View>
          </View>

          {filteredOrders.length > 0 ? (
            filteredOrders.map(order => (
              <OrderItem key={order.id} order={order} />
            ))
          ) : (
            <View className={styles.emptyState}>
              <Text className={styles.emptyEmoji}>📋</Text>
              <Text className={styles.emptyText}>暂无相关订单</Text>
              <View className={styles.emptyBtn} onClick={handleCreateOrder}>
                预约服务
              </View>
            </View>
          )}
        </View>

        <View className={styles.menuSection}>
          <View className={styles.menuCard}>
            {menuItems.slice(0, 4).map(item => (
              <View key={item.key} className={styles.menuItem} onClick={() => handleMenuClick(item)}>
                <View className={styles.menuIcon} style={{ backgroundColor: item.bgColor }}>
                  <Text>{item.icon}</Text>
                </View>
                <Text className={styles.menuTitle}>{item.title}</Text>
                {item.badge && <View className={styles.menuBadge}>{item.badge}</View>}
                <Text className={styles.menuArrow}>›</Text>
              </View>
            ))}
          </View>

          <View className={styles.menuCard}>
            {menuItems.slice(4).map(item => (
              <View key={item.key} className={styles.menuItem} onClick={() => handleMenuClick(item)}>
                <View className={styles.menuIcon} style={{ backgroundColor: item.bgColor }}>
                  <Text>{item.icon}</Text>
                </View>
                <Text className={styles.menuTitle}>{item.title}</Text>
                {item.badge && <View className={styles.menuBadge}>{item.badge}</View>}
                <Text className={styles.menuArrow}>›</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default MinePage;
