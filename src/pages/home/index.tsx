import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro, { useDidShow, usePullDownRefresh } from '@tarojs/taro';
import styles from './index.module.scss';
import QuickEntryGrid from '@/components/QuickEntry';
import PageCard from '@/components/PageCard';
import OrderItem from '@/components/OrderItem';
import { mockQuickEntries, mockOrderList, mockPetList } from '@/data/mock';

const HomePage: React.FC = () => {
  const [orders] = useState(mockOrderList);
  const [refreshing, setRefreshing] = useState(false);

  useDidShow(() => {
    console.log('[HomePage] 页面显示');
  });

  usePullDownRefresh(() => {
    console.log('[HomePage] 下拉刷新');
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      Taro.stopPullDownRefresh();
    }, 1000);
  });

  const stats = useMemo(() => {
    return {
      totalOrders: orders.length,
      inProgress: orders.filter(o => !['completed', 'cancelled'].includes(o.status)).length,
      pets: mockPetList.length
    };
  }, [orders]);

  const recentOrders = useMemo(() => orders.slice(0, 3), [orders]);

  const handleViewAllOrders = () => {
    console.log('[HomePage] 查看全部订单');
    Taro.switchTab({
      url: '/pages/mine/index',
      fail: (err) => console.error('[HomePage] 切换tab失败:', err)
    });
  };

  return (
    <View className={styles.container}>
      <View className={styles.heroBanner}>
        <View className={styles.heroContent}>
          <Text className={styles.heroGreeting}>欢迎使用 🕊️</Text>
          <Text className={styles.heroTitle}>宠物善终纪念服务</Text>
          <Text className={styles.heroSubtitle}>
            用心送别每一位毛孩子，让爱与回忆永恒留存
          </Text>
        </View>
        <Text className={styles.heroDecoration}>🐾</Text>
      </View>

      <ScrollView scrollY enhanced showScrollbar={false}>
        <View className={styles.contentWrapper}>
          <View className={styles.statsCard}>
            <View className={styles.statsRow}>
              <View className={styles.statItem}>
                <Text className={styles.statNumber}>{stats.totalOrders}</Text>
                <Text className={styles.statLabel}>总订单</Text>
              </View>
              <View className={styles.statDivider} />
              <View className={styles.statItem}>
                <Text className={styles.statNumber}>{stats.inProgress}</Text>
                <Text className={styles.statLabel}>进行中</Text>
              </View>
              <View className={styles.statDivider} />
              <View className={styles.statItem}>
                <Text className={styles.statNumber}>{stats.pets}</Text>
                <Text className={styles.statLabel}>宠物档案</Text>
              </View>
            </View>
          </View>

          <View className={styles.noticeCard}>
            <Text className={styles.noticeIcon}>📢</Text>
            <Text className={styles.noticeText}>
              温馨提示：我们提供24小时上门接运服务，如有需要请随时联系
            </Text>
          </View>

          <PageCard title="服务入口" className={styles.quickEntryCard}>
            <QuickEntryGrid entries={mockQuickEntries} columns={4} />
          </PageCard>

          <View className={styles.sectionHeader}>
            <Text className={styles.sectionTitle}>最近订单</Text>
            <Text className={styles.sectionMore} onClick={handleViewAllOrders}>
              查看全部 →
            </Text>
          </View>

          {recentOrders.length > 0 ? (
            recentOrders.map(order => (
              <OrderItem key={order.id} order={order} />
            ))
          ) : (
            <View className={styles.emptyState}>
              <Text className={styles.emptyEmoji}>📋</Text>
              <Text className={styles.emptyText}>暂无订单记录</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

export default HomePage;
