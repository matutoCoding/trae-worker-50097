import React, { useState, useMemo } from 'react';
import { View, Text, Image, Input, Textarea } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { mockFarewellHalls } from '@/data/mock';
import classnames from 'classnames';
import type { FarewellHall } from '@/types';

const FarewellHallPage: React.FC = () => {
  const [selectedHall, setSelectedHall] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [date, setDate] = useState('');
  const [attendees, setAttendees] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [requirements, setRequirements] = useState('');

  const today = useMemo(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }, []);

  const selectedHallInfo = mockFarewellHalls.find(h => h.id === selectedHall);

  const totalPrice = useMemo(() => {
    return selectedHallInfo?.price || 0;
  }, [selectedHallInfo]);

  const handleSelectHall = (hall: FarewellHall) => {
    console.log('[FarewellHall] 选择厅:', hall.id);
    setSelectedHall(hall.id);
    setSelectedTime('');
  };

  const handleSelectTime = (time: string) => {
    console.log('[FarewellHall] 选择时段:', time);
    setSelectedTime(time);
  };

  const handleSubmit = () => {
    console.log('[FarewellHall] 提交预订', {
      selectedHall, selectedTime, date, attendees,
      contactName, contactPhone, requirements
    });

    if (!selectedHall) {
      Taro.showToast({ title: '请选择告别厅', icon: 'none' });
      return;
    }
    if (!date) {
      Taro.showToast({ title: '请选择日期', icon: 'none' });
      return;
    }
    if (!selectedTime) {
      Taro.showToast({ title: '请选择时段', icon: 'none' });
      return;
    }
    if (!contactName || !contactPhone) {
      Taro.showToast({ title: '请填写联系信息', icon: 'none' });
      return;
    }

    Taro.showModal({
      title: '确认预订',
      content: `确认预订${selectedHallInfo?.name}？\n${date} ${selectedTime}\n费用：¥${totalPrice}`,
      confirmText: '确认预订',
      confirmColor: '#7B5BFF',
      success: (res) => {
        if (res.confirm) {
          Taro.showLoading({ title: '提交中...' });
          setTimeout(() => {
            Taro.hideLoading();
            Taro.showToast({ title: '预订成功', icon: 'success' });
            setTimeout(() => {
              Taro.navigateBack();
            }, 1500);
          }, 1000);
        }
      }
    });
  };

  return (
    <View className={styles.container}>
      <Text className={styles.sectionTitle}>🕯️ 选择告别厅</Text>
      
      {mockFarewellHalls.map(hall => (
        <View
          key={hall.id}
          className={classnames(styles.hallCard, { [styles.active]: selectedHall === hall.id })}
          onClick={() => handleSelectHall(hall)}
        >
          <Image 
            className={styles.hallImage} 
            src={hall.image} 
            mode="aspectFill"
          />
          <View className={styles.hallContent}>
            <View className={styles.hallHeader}>
              <View style={{ display: 'flex', alignItems: 'center', gap: '16rpx' }}>
                <Text className={styles.hallName}>{hall.name}</Text>
                {selectedHall === hall.id && (
                  <View className={styles.selectedBadge}>✓ 已选择</View>
                )}
              </View>
              <View>
                <Text className={styles.hallPrice}>¥{hall.price}</Text>
                <Text className={styles.hallPriceUnit}>/场</Text>
              </View>
            </View>
            <Text className={styles.hallDesc}>{hall.description}</Text>
            <View className={styles.hallTags}>
              <Text className={styles.hallTag}>容纳 {hall.capacity} 人</Text>
              <Text className={styles.hallTag}>专业音响设备</Text>
              <Text className={styles.hallTag}>影音播放系统</Text>
            </View>

            {selectedHall === hall.id && (
              <View>
                <Text className={styles.timeSlotsTitle}>📅 可预约时段</Text>
                <View className={styles.timeSlotsGrid}>
                  {hall.availableTime.map((time, idx) => (
                    <View
                      key={time}
                      className={classnames(
                        styles.timeSlotItem,
                        { [styles.active]: selectedTime === time },
                        { [styles.disabled]: idx === 2 }
                      )}
                      onClick={() => handleSelectTime(time)}
                    >
                      {time}
                    </View>
                  ))}
                </View>
              </View>
            )}
          </View>
        </View>
      ))}

      <View className={styles.formCard}>
        <Text className={styles.formTitle}>📝 预订信息</Text>

        <View className={styles.formItem}>
          <Text className={classnames(styles.formLabel, styles.formLabelRequired)}>使用日期</Text>
          <View className={styles.formInput}>
            <Input
              className={styles.formInputText}
              placeholder={today}
              placeholderStyle="color: #9CA3AF"
              value={date}
              onInput={(e) => setDate(e.detail.value)}
            />
          </View>
        </View>

        <View className={styles.formItem}>
          <Text className={styles.formLabel}>预计人数</Text>
          <View className={styles.formInput}>
            <Input
              className={styles.formInputText}
              type="number"
              placeholder="请输入参加告别仪式人数"
              placeholderStyle="color: #9CA3AF"
              value={attendees}
              onInput={(e) => setAttendees(e.detail.value)}
            />
          </View>
        </View>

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
          <Text className={styles.formLabel}>特殊需求（选填）</Text>
          <Textarea
            className={styles.formTextarea}
            placeholder="如有特殊布置、音乐播放等需求请在此说明..."
            placeholderStyle="color: #9CA3AF"
            value={requirements}
            onInput={(e) => setRequirements(e.detail.value)}
            maxlength={300}
          />
        </View>
      </View>

      <View className={styles.bottomBar}>
        <View className={styles.priceSection}>
          <Text className={styles.priceLabel}>预订费用</Text>
          <Text className={styles.priceValue}>¥{totalPrice.toLocaleString()}</Text>
        </View>
        <View className={styles.submitBtn} onClick={handleSubmit}>
          确认预订
        </View>
      </View>
    </View>
  );
};

export default FarewellHallPage;
