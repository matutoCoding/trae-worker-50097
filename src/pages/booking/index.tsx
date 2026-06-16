import React, { useState } from 'react';
import { View, Text, Image, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import PageCard from '@/components/PageCard';
import { mockPetList } from '@/data/mock';

interface BookingFeature {
  key: string;
  title: string;
  desc: string;
  emoji: string;
  bgColor: string;
  pagePath: string;
  badge?: string;
}

const BookingPage: React.FC = () => {
  const [pets] = useState(mockPetList);

  const bookingFeatures: BookingFeature[] = [
    {
      key: 'pickup',
      title: '预约上门接运',
      desc: '专业人员上门，24小时服务，全程温柔呵护',
      emoji: '🚗',
      bgColor: '#F3F0FF',
      pagePath: '/pages/pickup-detail/index',
      badge: '24小时服务'
    },
    {
      key: 'pet',
      title: '宠物信息建档',
      desc: '为爱宠建立完整档案，记录生平信息',
      emoji: '🐾',
      bgColor: '#FFFBEB',
      pagePath: '/pages/pet-profile/index'
    },
    {
      key: 'hall',
      title: '告别厅预订',
      desc: '温馨雅致告别空间，给爱宠最后一场体面告别',
      emoji: '🕯️',
      bgColor: '#ECFDF5',
      pagePath: '/pages/farewell-hall/index',
      badge: '多档可选'
    },
    {
      key: 'cremation',
      title: '火化服务登记',
      desc: '单独火化 / 集体火化，环保设备专业操作',
      emoji: '🔥',
      bgColor: '#FEF2F2',
      pagePath: '/pages/cremation/index'
    }
  ];

  const handleFeatureClick = (feature: BookingFeature) => {
    console.log('[BookingPage] 点击功能:', feature.key);
    Taro.navigateTo({
      url: feature.pagePath,
      fail: (err) => {
        console.error('[BookingPage] 跳转失败:', err);
        Taro.showToast({ title: '页面开发中', icon: 'none' });
      }
    });
  };

  const handlePetClick = (petId: string) => {
    console.log('[BookingPage] 点击宠物:', petId);
    Taro.navigateTo({
      url: `/pages/pet-profile/index?id=${petId}`,
      fail: (err) => console.error('[BookingPage] 跳转宠物档案失败:', err)
    });
  };

  return (
    <View className={styles.container}>
      <Text className={styles.pageTitle}>服务预约</Text>
      <Text className={styles.pageSubtitle}>为您的毛孩子提供专业、温柔的善终服务</Text>

      <ScrollView scrollY enhanced showScrollbar={false}>
        <View className={styles.bookingSection}>
          <View className={styles.sectionTitleRow}>
            <Text className={styles.sectionIcon}>📋</Text>
            <Text className={styles.sectionTitle}>预约服务</Text>
          </View>

          {bookingFeatures.map((feature) => (
            <View
              key={feature.key}
              className={styles.featureCard}
              onClick={() => handleFeatureClick(feature)}
            >
              <View className={styles.featureEmoji} style={{ backgroundColor: feature.bgColor }}>
                <Text>{feature.emoji}</Text>
              </View>
              <View className={styles.featureContent}>
                <Text className={styles.featureTitle}>{feature.title}</Text>
                <Text className={styles.featureDesc}>{feature.desc}</Text>
                {feature.badge && (
                  <View className={styles.timeBadge}>✓ {feature.badge}</View>
                )}
              </View>
              <Text className={styles.featureArrow}>›</Text>
            </View>
          ))}
        </View>

        <PageCard title="服务流程">
          <View>
            <View style={{ display: 'flex', alignItems: 'flex-start' }}>
              <View style={{ width: '48rpx', height: '48rpx', borderRadius: '50%', background: '#7B5BFF', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24rpx', marginRight: '20rpx', flexShrink: 0 }}>1</View>
              <View style={{ flex: 1, paddingBottom: '24rpx' }}>
                <Text style={{ fontSize: '28rpx', fontWeight: 600, color: '#1F2937', display: 'block', marginBottom: '4rpx' }}>上门接运</Text>
                <Text style={{ fontSize: '24rpx', color: '#6B7280' }}>专业人员上门，温柔接运爱宠</Text>
              </View>
            </View>
            <View style={{ display: 'flex', alignItems: 'flex-start' }}>
              <View style={{ width: '48rpx', height: '48rpx', borderRadius: '50%', background: '#7B5BFF', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24rpx', marginRight: '20rpx', flexShrink: 0 }}>2</View>
              <View style={{ flex: 1, paddingBottom: '24rpx' }}>
                <Text style={{ fontSize: '28rpx', fontWeight: 600, color: '#1F2937', display: 'block', marginBottom: '4rpx' }}>告别仪式</Text>
                <Text style={{ fontSize: '24rpx', color: '#6B7280' }}>温馨告别厅，与爱宠最后道别</Text>
              </View>
            </View>
            <View style={{ display: 'flex', alignItems: 'flex-start' }}>
              <View style={{ width: '48rpx', height: '48rpx', borderRadius: '50%', background: '#7B5BFF', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24rpx', marginRight: '20rpx', flexShrink: 0 }}>3</View>
              <View style={{ flex: 1, paddingBottom: '24rpx' }}>
                <Text style={{ fontSize: '28rpx', fontWeight: 600, color: '#1F2937', display: 'block', marginBottom: '4rpx' }}>火化服务</Text>
                <Text style={{ fontSize: '24rpx', color: '#6B7280' }}>环保火化设备，单独/集体可选</Text>
              </View>
            </View>
            <View style={{ display: 'flex', alignItems: 'flex-start' }}>
              <View style={{ width: '48rpx', height: '48rpx', borderRadius: '50%', background: '#A78BFA', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24rpx', marginRight: '20rpx', flexShrink: 0 }}>4</View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: '28rpx', fontWeight: 600, color: '#1F2937', display: 'block', marginBottom: '4rpx' }}>纪念留存</Text>
                <Text style={{ fontSize: '24rpx', color: '#6B7280' }}>骨灰盒、纪念品、云纪念馆</Text>
              </View>
            </View>
          </View>
        </PageCard>

        <View className={styles.petListSection}>
          <View className={styles.sectionTitleRow}>
            <Text className={styles.sectionIcon}>🐶</Text>
            <Text className={styles.sectionTitle}>我的宠物档案</Text>
          </View>

          {pets.map(pet => (
            <View key={pet.id} className={styles.petCard} onClick={() => handlePetClick(pet.id)}>
              <Image
                className={styles.petAvatar}
                src={pet.avatar}
                mode="aspectFill"
              />
              <View className={styles.petInfo}>
                <Text className={styles.petName}>{pet.name}</Text>
                <Text className={styles.petMeta}>
                  {pet.species} · {pet.breed} · {pet.age}
                </Text>
              </View>
              <Text className={styles.featureArrow}>›</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default BookingPage;
