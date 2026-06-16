import React, { useState, useMemo } from 'react';
import { View, Text, Input, Textarea } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import ServiceSteps from '@/components/ServiceStep';
import { getServiceSteps } from '@/data/mock';
import type { CremationType } from '@/types';

const cremationPricing = {
  single: {
    standard: 1680,
    large: 2680
  },
  collective: {
    standard: 680,
    large: 1280
  }
};

const singleFeatures = [
  '独立火化炉，一宠一炉，确保骨灰纯净',
  '全程视频录像，可观看火化过程',
  '骨灰完整收集装盒，单独交付',
  '提供火化证明文件'
];

const collectiveFeatures = [
  '集体环保火化炉，温柔送别',
  '骨灰统一撒入纪念花园，回归自然',
  '不单独收取骨灰，如需留存请选择单独火化',
  '提供集体纪念仪式'
];

const CremationPage: React.FC = () => {
  const [type, setType] = useState<CremationType>('single');
  const [weightType, setWeightType] = useState<'standard' | 'large'>('standard');
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [note, setNote] = useState('');
  const [showProgress, setShowProgress] = useState(true);
  const [trackingNo, setTrackingNo] = useState('HH20260610001');

  const totalPrice = useMemo(() => {
    return cremationPricing[type][weightType];
  }, [type, weightType]);

  const steps = useMemo(() => {
    return getServiceSteps(3, type);
  }, [type]);

  const handleRefreshTracking = () => {
    console.log('[Cremation] 刷新进度');
    Taro.showLoading({ title: '刷新中...' });
    setTimeout(() => {
      Taro.hideLoading();
      Taro.showToast({ title: '已是最新状态', icon: 'none' });
    }, 800);
  };

  const handleSubmit = () => {
    console.log('[Cremation] 提交登记', {
      type, weightType, contactName, contactPhone, note, price: totalPrice
    });

    if (!contactName || !contactPhone) {
      Taro.showToast({ title: '请填写联系信息', icon: 'none' });
      return;
    }

    const typeLabel = type === 'single' ? '单独火化' : '集体火化';
    const weightLabel = weightType === 'standard' ? '标准体型' : '大型体型';

    Taro.showModal({
      title: '确认登记',
      content: `火化方式：${typeLabel}\n体型：${weightLabel}\n费用：¥${totalPrice}\n\n确认提交火化登记？`,
      confirmText: '确认登记',
      confirmColor: '#7B5BFF',
      success: (res) => {
        if (res.confirm) {
          Taro.showLoading({ title: '提交中...' });
          setTimeout(() => {
            Taro.hideLoading();
            Taro.showToast({ title: '登记成功', icon: 'success' });
            setShowProgress(true);
            setTrackingNo(`HH${Date.now().toString().slice(-8)}`);
          }, 1000);
        }
      }
    });
  };

  return (
    <View className={styles.container}>
      <View className={styles.tipCard}>
        <Text className={styles.tipIcon}>💡</Text>
        <Text className={styles.tipText}>
          我们使用环保节能火化设备，全程无污染排放。单独火化可全程观看，确保骨灰纯净。
        </Text>
      </View>

      <Text className={styles.sectionTitle}>🔥 选择火化方式</Text>

      <View
        className={classnames(styles.typeCard, { [styles.active]: type === 'single' })}
        onClick={() => setType('single')}
      >
        <View className={styles.typeHeader}>
          <View className={styles.typeNameRow}>
            <Text className={styles.typeEmoji}>🔥</Text>
            <Text className={styles.typeName}>单独火化</Text>
            {type === 'single' && <View className={styles.selectedBadge}>已选</View>}
          </View>
          <Text className={styles.typePrice}>¥{cremationPricing.single[weightType]}</Text>
        </View>
        <Text className={styles.typeDesc}>
          独立火化炉，一宠一炉，骨灰纯净完整，全程可观看。适合希望完整保留爱宠骨灰的家庭。
        </Text>
        <View className={styles.typeFeatures}>
          {singleFeatures.map((f, i) => (
            <View key={i} className={styles.typeFeatureItem}>
              <Text className={styles.typeFeatureIcon}>✓</Text>
              <Text>{f}</Text>
            </View>
          ))}
        </View>
      </View>

      <View
        className={classnames(styles.typeCard, { [styles.active]: type === 'collective' })}
        onClick={() => setType('collective')}
      >
        <View className={styles.typeHeader}>
          <View className={styles.typeNameRow}>
            <Text className={styles.typeEmoji}>🌸</Text>
            <Text className={styles.typeName}>集体火化</Text>
            {type === 'collective' && <View className={styles.selectedBadge}>已选</View>}
          </View>
          <Text className={styles.typePrice}>¥{cremationPricing.collective[weightType]}</Text>
        </View>
        <Text className={styles.typeDesc}>
          集体环保火化，骨灰撒入纪念花园，回归自然。适合希望让爱宠融入大自然的家庭。
        </Text>
        <View className={styles.typeFeatures}>
          {collectiveFeatures.map((f, i) => (
            <View key={i} className={styles.typeFeatureItem}>
              <Text className={styles.typeFeatureIcon}>✓</Text>
              <Text>{f}</Text>
            </View>
          ))}
        </View>
      </View>

      <Text className={styles.sectionTitle}>⚖️ 选择体型规格</Text>
      <View className={styles.infoCard}>
        <View className={styles.formItem}>
          <View className={styles.optionsRow}>
            <View
              className={classnames(styles.optionItem, { [styles.active]: weightType === 'standard' })}
              onClick={() => setWeightType('standard')}
            >
              <Text className={styles.optionLabel}>标准体型</Text>
              <Text className={styles.optionDesc}>20kg以内（小型/中型）</Text>
            </View>
            <View
              className={classnames(styles.optionItem, { [styles.active]: weightType === 'large' })}
              onClick={() => setWeightType('large')}
            >
              <Text className={styles.optionLabel}>大型体型</Text>
              <Text className={styles.optionDesc}>20kg以上（大型犬等）</Text>
            </View>
          </View>
        </View>
      </View>

      {showProgress && (
        <View className={styles.progressCard}>
          <Text className={styles.progressTitle}>📍 火化进度追踪</Text>
          <View className={styles.trackingNumber}>
            <View>
              <Text className={styles.trackingLabel}>火化编号</Text>
              <Text className={styles.trackingValue}>{trackingNo}</Text>
            </View>
            <Text className={styles.refreshBtn} onClick={handleRefreshTracking}>刷新 ↻</Text>
          </View>
          <ServiceSteps steps={steps} />
        </View>
      )}

      <View className={styles.infoCard}>
        <Text className={styles.infoTitle}>📞 联系信息</Text>
        <View className={styles.formItem}>
          <Text className={classnames(styles.formLabel, styles.formLabelRequired)}>联系人</Text>
          <View className={styles.formInput}>
            <Input
              className={styles.formInputText}
              placeholder="请输入联系人姓名"
              placeholderStyle="color: #9CA3AF"
              value={contactName}
              onInput={(e) => setContactName(e.detail.value)}
            />
          </View>
        </View>
        <View className={styles.formItem}>
          <Text className={classnames(styles.formLabel, styles.formLabelRequired)}>联系电话</Text>
          <View className={styles.formInput}>
            <Input
              className={styles.formInputText}
              type="phone"
              placeholder="请输入手机号码"
              placeholderStyle="color: #9CA3AF"
              value={contactPhone}
              onInput={(e) => setContactPhone(e.detail.value)}
            />
          </View>
        </View>
        <View className={styles.formItem}>
          <Text className={styles.formLabel}>备注（选填）</Text>
          <Textarea
            className={styles.formTextarea}
            placeholder="如有特殊要求请在此说明..."
            placeholderStyle="color: #9CA3AF"
            value={note}
            onInput={(e) => setNote(e.detail.value)}
            maxlength={200}
          />
        </View>
      </View>

      <View className={styles.bottomBar}>
        <View className={styles.priceSection}>
          <Text className={styles.priceLabel}>火化服务费用</Text>
          <Text className={styles.priceValue}>¥{totalPrice.toLocaleString()}</Text>
        </View>
        <View className={styles.submitBtn} onClick={handleSubmit}>
          确认登记
        </View>
      </View>
    </View>
  );
};

export default CremationPage;
