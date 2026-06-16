import React, { useState } from 'react';
import { View, Text, Image, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { 
  mockUrnProducts, mockMemorialProducts, 
  mockAnniversaryReminders, mockCloudMemorials 
} from '@/data/mock';

type ProductTab = 'urn' | 'souvenir' | 'all';

const MemorialPage: React.FC = () => {
  const [tab, setTab] = useState<ProductTab>('all');
  const [reminders, setReminders] = useState(mockAnniversaryReminders);

  const allProducts = [
    ...mockUrnProducts.map(p => ({ ...p, type: 'urn' as const })),
    ...mockMemorialProducts
  ];

  const filteredProducts = tab === 'all' 
    ? allProducts 
    : tab === 'urn' 
      ? allProducts.filter(p => p.type === 'urn')
      : allProducts.filter(p => p.type !== 'urn');

  const toggleReminder = (id: string) => {
    console.log('[MemorialPage] 切换提醒:', id);
    setReminders(prev => prev.map(r => 
      r.id === id ? { ...r, enabled: !r.enabled } : r
    ));
  };

  const handleCreateMemorial = () => {
    console.log('[MemorialPage] 创建云纪念馆');
    Taro.navigateTo({
      url: '/pages/cloud-memorial/index',
      fail: (err) => console.error('[MemorialPage] 跳转失败:', err)
    });
  };

  const handleProductClick = (productId: string) => {
    console.log('[MemorialPage] 点击商品:', productId);
    Taro.navigateTo({
      url: `/pages/ashes/index?productId=${productId}`,
      fail: (err) => console.error('[MemorialPage] 跳转失败:', err)
    });
  };

  const handleMemorialCardClick = (id: string) => {
    console.log('[MemorialPage] 点击纪念馆:', id);
    Taro.navigateTo({
      url: `/pages/cloud-memorial/index?id=${id}`,
      fail: (err) => console.error('[MemorialPage] 跳转失败:', err)
    });
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return {
      month: `${date.getMonth() + 1}月`,
      day: date.getDate(),
      year: date.getFullYear()
    };
  };

  const getReminderTypeLabel = (type: string) => {
    switch (type) {
      case 'birthday': return '🎂 生日纪念';
      case 'passing': return '🕊️ 离开纪念日';
      default: return '📅 特别日期';
    }
  };

  const getReminderColor = (type: string) => {
    switch (type) {
      case 'birthday': return '#F59E0B';
      case 'passing': return '#7B5BFF';
      default: return '#10B981';
    }
  };

  return (
    <View className={styles.container}>
      <Text className={styles.pageTitle}>纪念中心</Text>
      <Text className={styles.pageSubtitle}>让爱与回忆，永恒留存</Text>

      <ScrollView scrollY enhanced showScrollbar={false}>
        <View className={styles.memorialHero}>
          <Text className={styles.heroEmoji}>🕊️</Text>
          <Text className={styles.heroTitle}>云纪念馆</Text>
          <Text className={styles.heroDesc}>
            为毛孩子建立专属纪念馆，珍藏美好回忆，随时探望怀念
          </Text>
          <View className={styles.heroBtn} onClick={handleCreateMemorial}>
            + 创建纪念馆
          </View>
        </View>

        <Text className={styles.sectionTitle}>我的纪念馆</Text>
        <View className={styles.memorialList}>
          {mockCloudMemorials.map(memorial => (
            <View 
              key={memorial.id} 
              className={styles.memorialCard}
              onClick={() => handleMemorialCardClick(memorial.id)}
            >
              <View 
                className={styles.memorialBanner}
                style={{ backgroundImage: `url(${memorial.banner})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
              >
                <View className={styles.memorialOverlay}>
                  <Image 
                    className={styles.memorialAvatar} 
                    src={memorial.avatar} 
                    mode="aspectFill"
                  />
                  <View className={styles.memorialInfo}>
                    <Text className={styles.memorialPetName}>{memorial.petName}</Text>
                    <Text className={styles.memorialStats}>
                      {memorial.visitCount} 次探望 · {memorial.createTime} 建立
                    </Text>
                  </View>
                </View>
              </View>
              <View className={styles.memorialBody}>
                <Text className={styles.memorialDesc}>{memorial.description}</Text>
                <View className={styles.memorialPhotoRow}>
                  {memorial.photos.slice(0, 4).map((photo, idx) => (
                    <Image 
                      key={idx} 
                      className={styles.memorialPhoto} 
                      src={photo} 
                      mode="aspectFill"
                    />
                  ))}
                </View>
              </View>
            </View>
          ))}
        </View>

        <Text className={styles.sectionTitle}>周年祭提醒</Text>
        {reminders.map(reminder => {
          const { month, day, year } = formatDate(reminder.date);
          return (
            <View key={reminder.id} className={styles.reminderCard}>
              <View 
                className={styles.reminderDateBox}
                style={{ backgroundColor: getReminderColor(reminder.type) }}
              >
                <Text className={styles.reminderMonth}>{month}</Text>
                <Text className={styles.reminderDay}>{day}</Text>
              </View>
              <View className={styles.reminderContent}>
                <Text className={styles.reminderTitle}>
                  {reminder.petName} · {getReminderTypeLabel(reminder.type)}
                </Text>
                <Text className={styles.reminderMeta}>{year}年 · 开启提醒</Text>
              </View>
              <View className={styles.reminderSwitch} onClick={() => toggleReminder(reminder.id)}>
                <View className={reminder.enabled ? styles.switchOn : styles.switchOff}>
                  <View className={styles.switchDot} />
                </View>
              </View>
            </View>
          );
        })}

        <Text className={styles.sectionTitle}>骨灰盒与纪念品</Text>
        <View className={styles.tabsRow}>
          <View 
            className={`${styles.tabItem} ${tab === 'all' ? styles.active : ''}`}
            onClick={() => setTab('all')}
          >全部</View>
          <View 
            className={`${styles.tabItem} ${tab === 'urn' ? styles.active : ''}`}
            onClick={() => setTab('urn')}
          >骨灰盒</View>
          <View 
            className={`${styles.tabItem} ${tab === 'souvenir' ? styles.active : ''}`}
            onClick={() => setTab('souvenir')}
          >纪念品</View>
        </View>

        <View className={styles.productGrid}>
          {filteredProducts.map(product => (
            <View 
              key={product.id} 
              className={styles.productCard}
              onClick={() => handleProductClick(product.id)}
            >
              <Image 
                className={styles.productImage} 
                src={product.image} 
                mode="aspectFill"
              />
              <View className={styles.productInfo}>
                <Text className={styles.productName}>{product.name}</Text>
                <Text className={styles.productDesc}>{product.description}</Text>
                <Text className={styles.productPrice}>¥{product.price.toLocaleString()}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default MemorialPage;
