import React, { useState, useMemo } from 'react';
import { View, Text, Input, Textarea, Image } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { mockPetList } from '@/data/mock';
import classnames from 'classnames';

type UrgencyLevel = 'normal' | 'urgent';

const pickupPrices = {
  normal: 200,
  urgent: 500
};

const timeSlots = [
  { label: '08:00-10:00', disabled: false },
  { label: '10:00-12:00', disabled: false },
  { label: '12:00-14:00', disabled: true },
  { label: '14:00-16:00', disabled: false },
  { label: '16:00-18:00', disabled: false },
  { label: '18:00-20:00', disabled: false }
];

const PickupDetailPage: React.FC = () => {
  const [selectedPet, setSelectedPet] = useState(mockPetList[0]?.id || '');
  const [address, setAddress] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [urgency, setUrgency] = useState<UrgencyLevel>('normal');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  const [remark, setRemark] = useState('');

  const today = useMemo(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }, []);

  const totalPrice = useMemo(() => {
    return pickupPrices[urgency];
  }, [urgency]);

  const handleSelectPet = (petId: string) => {
    console.log('[PickupDetail] 选择宠物:', petId);
    setSelectedPet(petId);
  };

  const handleAddPet = () => {
    console.log('[PickupDetail] 新增宠物');
    Taro.navigateTo({
      url: '/pages/pet-profile/index',
      fail: (err) => console.error('[PickupDetail] 跳转失败:', err)
    });
  };

  const handleChooseAddress = () => {
    console.log('[PickupDetail] 选择地址');
    Taro.showToast({ title: '地址选择功能', icon: 'none' });
  };

  const handleSubmit = () => {
    console.log('[PickupDetail] 提交预约', {
      selectedPet, address, contactName, contactPhone, 
      urgency, date, timeSlot, remark
    });

    if (!selectedPet) {
      Taro.showToast({ title: '请选择宠物', icon: 'none' });
      return;
    }
    if (!address) {
      Taro.showToast({ title: '请填写接运地址', icon: 'none' });
      return;
    }
    if (!contactName || !contactPhone) {
      Taro.showToast({ title: '请填写联系信息', icon: 'none' });
      return;
    }
    if (!date || !timeSlot) {
      Taro.showToast({ title: '请选择接运时间', icon: 'none' });
      return;
    }

    Taro.showModal({
      title: '确认预约',
      content: `确认提交上门接运预约？\n费用：¥${totalPrice}`,
      confirmText: '确认预约',
      confirmColor: '#7B5BFF',
      success: (res) => {
        if (res.confirm) {
          Taro.showLoading({ title: '提交中...' });
          setTimeout(() => {
            Taro.hideLoading();
            Taro.showToast({ title: '预约成功', icon: 'success' });
            setTimeout(() => {
              Taro.navigateBack();
            }, 1500);
          }, 1000);
        }
      }
    });
  };

  const selectedPetInfo = mockPetList.find(p => p.id === selectedPet);

  return (
    <View className={styles.container}>
      <View className={styles.tipCard}>
        <Text className={styles.tipIcon}>💡</Text>
        <Text className={styles.tipText}>
          我们提供24小时上门接运服务，专业人员将温柔接运您的爱宠。接运全程有冷链保护和专人看护。
        </Text>
      </View>

      <View className={styles.formCard}>
        <Text className={styles.formSectionTitle}>🐾 选择宠物</Text>
        <View className={styles.formItem}>
          {selectedPetInfo ? (
            <View className={styles.petSelectCard} onClick={() => handleSelectPet('')}>
              <Image 
                className={styles.petAvatar} 
                src={selectedPetInfo.avatar} 
                mode="aspectFill"
              />
              <View className={styles.petInfoText}>
                <Text className={styles.petNameText}>{selectedPetInfo.name}</Text>
                <Text className={styles.petDescText}>
                  {selectedPetInfo.species} · {selectedPetInfo.breed} · {selectedPetInfo.age}
                </Text>
              </View>
              <Text className={styles.addPetBtn}>切换</Text>
            </View>
          ) : (
            <View>
              {mockPetList.map(pet => (
                <View 
                  key={pet.id}
                  className={classnames(styles.petSelectCard, { [styles.active]: selectedPet === pet.id })}
                  style={{ marginBottom: '16rpx', border: selectedPet === pet.id ? '2rpx solid #7B5BFF' : '2rpx solid transparent' }}
                  onClick={() => handleSelectPet(pet.id)}
                >
                  <Image 
                    className={styles.petAvatar} 
                    src={pet.avatar} 
                    mode="aspectFill"
                  />
                  <View className={styles.petInfoText}>
                    <Text className={styles.petNameText}>{pet.name}</Text>
                    <Text className={styles.petDescText}>
                      {pet.species} · {pet.breed} · {pet.age}
                    </Text>
                  </View>
                </View>
              ))}
              <View className={styles.petSelectCard} onClick={handleAddPet}>
                <View className={styles.petAvatar} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '36rpx' }}>
                  <Text>+</Text>
                </View>
                <View className={styles.petInfoText}>
                  <Text className={styles.petNameText}>新建宠物档案</Text>
                  <Text className={styles.petDescText}>录入爱宠的详细信息</Text>
                </View>
              </View>
            </View>
          )}
        </View>
      </View>

      <View className={styles.formCard}>
        <Text className={styles.formSectionTitle}>📍 接运信息</Text>

        <View className={styles.formItem}>
          <Text className={classnames(styles.formLabel, styles.formLabelRequired)}>接运地址</Text>
          <View className={styles.formInput} onClick={handleChooseAddress}>
            <View className={styles.formInputBox}>
              <Input
                className={styles.formInputText}
                placeholder="请输入详细地址"
                placeholderClass={styles.formInputPlaceholder}
                value={address}
                onInput={(e) => setAddress(e.detail.value)}
              />
              <Text className={styles.formInputIcon}>📍</Text>
            </View>
          </View>
        </View>

        <View className={styles.formItem}>
          <Text className={classnames(styles.formLabel, styles.formLabelRequired)}>联系人</Text>
          <View className={styles.formInput}>
            <View className={styles.formInputBox}>
              <Input
                className={styles.formInputText}
                placeholder="请输入联系人姓名"
                placeholderClass={styles.formInputPlaceholder}
                value={contactName}
                onInput={(e) => setContactName(e.detail.value)}
              />
            </View>
          </View>
        </View>

        <View className={styles.formItem}>
          <Text className={classnames(styles.formLabel, styles.formLabelRequired)}>联系电话</Text>
          <View className={styles.formInput}>
            <View className={styles.formInputBox}>
              <Input
                className={styles.formInputText}
                type="phone"
                placeholder="请输入手机号码"
                placeholderClass={styles.formInputPlaceholder}
                value={contactPhone}
                onInput={(e) => setContactPhone(e.detail.value)}
              />
            </View>
          </View>
        </View>
      </View>

      <View className={styles.formCard}>
        <Text className={styles.formSectionTitle}>⏰ 接运时间</Text>

        <View className={styles.formItem}>
          <Text className={classnames(styles.formLabel, styles.formLabelRequired)}>紧急程度</Text>
          <View className={styles.optionsRow}>
            <View 
              className={classnames(styles.optionItem, { [styles.active]: urgency === 'normal' })}
              onClick={() => setUrgency('normal')}
            >
              <Text className={styles.optionIcon}>🚗</Text>
              <Text className={styles.optionLabel}>常规接运</Text>
              <Text className={styles.optionDesc}>预约时段 +¥200</Text>
            </View>
            <View 
              className={classnames(styles.optionItem, { [styles.active]: urgency === 'urgent' })}
              onClick={() => setUrgency('urgent')}
            >
              <Text className={styles.optionIcon}>🚨</Text>
              <Text className={styles.optionLabel}>紧急接运</Text>
              <Text className={styles.optionDesc}>2小时内 +¥500</Text>
            </View>
          </View>
        </View>

        <View className={styles.formItem}>
          <Text className={classnames(styles.formLabel, styles.formLabelRequired)}>接运日期</Text>
          <View className={styles.formInput}>
            <View className={styles.formInputBox}>
              <Input
                className={styles.formInputText}
                type="text"
                placeholder={today}
                placeholderClass={styles.formInputPlaceholder}
                value={date}
                onInput={(e) => setDate(e.detail.value)}
              />
            </View>
          </View>
        </View>

        <View className={styles.formItem}>
          <Text className={classnames(styles.formLabel, styles.formLabelRequired)}>选择时段</Text>
          <View className={styles.timeGrid}>
            {timeSlots.map(slot => (
              <View
                key={slot.label}
                className={classnames(
                  styles.timeSlot,
                  { [styles.active]: timeSlot === slot.label },
                  { [styles.disabled]: slot.disabled }
                )}
                onClick={() => !slot.disabled && setTimeSlot(slot.label)}
              >
                {slot.label}
              </View>
            ))}
          </View>
        </View>
      </View>

      <View className={styles.formCard}>
        <Text className={styles.formSectionTitle}>📝 备注信息</Text>
        <View className={styles.formItem}>
          <Text className={styles.formLabel}>特殊要求（选填）</Text>
          <Textarea
            className={styles.formTextarea}
            placeholder="如有特殊要求请在此说明..."
            placeholderStyle="color: #9CA3AF"
            value={remark}
            onInput={(e) => setRemark(e.detail.value)}
            maxlength={200}
          />
        </View>
      </View>

      <View className={styles.bottomBar}>
        <View className={styles.priceSummary}>
          <Text className={styles.priceLabel}>预估费用</Text>
          <Text className={styles.priceValue}>¥{totalPrice}</Text>
        </View>
        <View className={styles.submitBtn} onClick={handleSubmit}>
          确认预约
        </View>
      </View>
    </View>
  );
};

export default PickupDetailPage;
