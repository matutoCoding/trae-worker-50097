import React, { useMemo } from 'react';
import { View, Text, Image } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import ServiceSteps from '@/components/ServiceStep';
import { mockOrderList, getServiceSteps, orderStatusConfig } from '@/data/mock';
import type { Order } from '@/types';

const mockServices = [
  { name: '上门接运服务', desc: '专车接送 · 标准距离', price: 380 },
  { name: '宁静告别厅', desc: '容纳30人 · 2小时使用', price: 2880 },
  { name: '单独火化', desc: '标准体型 · 独立火化炉', price: 1680 },
  { name: '汉白玉骨灰盒', desc: '典雅款 · 中号尺寸', price: 1280 },
  { name: '爪印留存', desc: '水晶滴胶 · 附纪念卡', price: 380 },
  { name: '定制纪念项链', desc: '925银 · 刻字款', price: 580 }
];

const OrderDetailPage: React.FC = () => {
  const order: Order = useMemo(() => mockOrderList[0], []);
  const petInfo = useMemo(() => order.pet, [order]);
  const statusConfig = useMemo(() => orderStatusConfig[order.status], [order.status]);
  const steps = useMemo(() => getServiceSteps(order.currentStep, order.cremationType), [order.currentStep, order.cremationType]);

  const subtotal = mockServices.reduce((s, i) => s + i.price, 0);
  const discount = Math.round(subtotal * 0.05);
  const total = subtotal - discount;
  const paid = Math.round(total * 0.3);
  const remaining = total - paid;

  const handlePay = () => {
    console.log('[OrderDetail] 支付尾款:', remaining);
    Taro.showModal({
      title: '确认支付',
      content: `您需要支付尾款：¥${remaining.toLocaleString()}\n\n请选择支付方式：`,
      confirmText: '确认支付',
      confirmColor: '#7B5BFF',
      success: (res) => {
        if (res.confirm) {
          Taro.showLoading({ title: '支付中...' });
          setTimeout(() => {
            Taro.hideLoading();
            Taro.showToast({ title: '支付成功', icon: 'success' });
          }, 1500);
        }
      }
    });
  };

  const handleContact = () => {
    console.log('[OrderDetail] 联系客服');
    Taro.makePhoneCall({ phoneNumber: '400-888-6666' }).catch(() => {});
  };

  const handleInvoice = () => {
    console.log('[OrderDetail] 申请发票');
    Taro.showToast({ title: '请联系客服申请', icon: 'none' });
  };

  return (
    <View className={styles.container}>
      <View className={styles.statusHeader}>
        <View className={styles.statusRow}>
          <Text className={styles.statusLabel}>{statusConfig.text}</Text>
          <View className={styles.statusBadge}>{statusConfig.stepText}</View>
        </View>
        <Text className={styles.statusDesc}>
          {statusConfig.description}
        </Text>
        <View className={styles.orderNoRow}>
          <Text>订单号：{order.orderNo}</Text>
          <Text>下单：{order.createdAt}</Text>
        </View>
      </View>

      <View className={styles.card}>
        <Text className={styles.cardTitle}>🐾 宠物信息</Text>
        <View className={styles.petRow}>
          <Image className={styles.petAvatar} src={petInfo.avatar} mode="aspectFill" />
          <View className={styles.petInfo}>
            <Text className={styles.petName}>{petInfo.name}</Text>
            <View className={styles.petMeta}>
              <Text>{petInfo.species === 'dog' ? '🐶 狗狗' : petInfo.species === 'cat' ? '🐱 猫咪' : '🐰 其他'}</Text>
              <Text>{petInfo.breed}</Text>
              <Text>{petInfo.gender === 'male' ? '♂ 公' : '♀ 母'}</Text>
              <Text>{petInfo.weight}kg</Text>
            </View>
          </View>
        </View>
      </View>

      <View className={styles.card}>
        <Text className={styles.cardTitle}>📍 服务进度</Text>
        <View className={styles.stepsContainer}>
          <ServiceSteps steps={steps} />
        </View>
      </View>

      <View className={styles.card}>
        <Text className={styles.cardTitle}>📋 服务项目明细</Text>
        <View className={styles.serviceList}>
          {mockServices.map((svc, idx) => (
            <View key={idx} className={styles.serviceItem}>
              <View className={styles.serviceInfo}>
                <Text className={styles.serviceName}>{svc.name}</Text>
                <Text className={styles.serviceDesc}>{svc.desc}</Text>
              </View>
              <Text className={styles.servicePrice}>¥{svc.price.toLocaleString()}</Text>
            </View>
          ))}
        </View>
      </View>

      <View className={styles.card}>
        <Text className={styles.cardTitle}>💳 费用结算</Text>
        <View className={styles.infoRows}>
          <View className={styles.priceRow}>
            <Text className={styles.priceLabel}>服务项目合计</Text>
            <Text className={styles.priceValue}>¥{subtotal.toLocaleString()}</Text>
          </View>
          <View className={styles.priceRow}>
            <Text className={styles.priceLabel}>
              <Text className={styles.discountTag}>优惠</Text>新客95折
            </Text>
            <Text className={styles.priceValue}>- ¥{discount.toLocaleString()}</Text>
          </View>
          <View className={styles.priceRow}>
            <Text className={styles.priceLabel}>已支付订金（30%）</Text>
            <Text className={styles.priceValue}>- ¥{paid.toLocaleString()}</Text>
          </View>
          <View className={classnames(styles.priceRow, styles.total)}>
            <Text className={styles.priceLabel}>订单总额</Text>
            <Text className={styles.priceValue}>¥{total.toLocaleString()}</Text>
          </View>
        </View>
      </View>

      <View className={styles.card}>
        <Text className={styles.cardTitle}>👤 客户信息</Text>
        <View className={styles.infoRows}>
          <View className={styles.infoRow}>
            <Text className={styles.infoLabel}>客户姓名</Text>
            <Text className={styles.infoValue}>{order.customerName}</Text>
          </View>
          <View className={styles.infoRow}>
            <Text className={styles.infoLabel}>联系电话</Text>
            <Text className={styles.infoValue}>{order.phone}</Text>
          </View>
          <View className={styles.infoRow}>
            <Text className={styles.infoLabel}>接运地址</Text>
            <Text className={styles.infoValue}>{order.address}</Text>
          </View>
        </View>
      </View>

      <View className={styles.bottomBar}>
        <View className={styles.priceTotalRow}>
          <Text className={styles.remainingLabel}>
            {order.status === 'pending' ? '待支付订金' : order.status === 'completed' ? '已全额支付' : '待支付尾款'}
          </Text>
          <View>
            <Text className={styles.remainingValue}>
              ¥{order.status === 'pending' ? paid.toLocaleString() : remaining.toLocaleString()}
            </Text>
            <Text className={styles.remainingValueSmall}>
              (总额 ¥{total.toLocaleString()})
            </Text>
          </View>
        </View>

        {order.status === 'completed' ? (
          <View className={styles.doneBtn} onClick={handleInvoice}>
            申请发票
          </View>
        ) : (
          <View className={styles.btnRow}>
            <View className={styles.secondaryBtn} onClick={handleContact}>
              📞 联系客服
            </View>
            <View className={styles.primaryBtn} onClick={handlePay}>
              {order.status === 'pending' ? '立即支付订金' : '立即支付尾款'}
            </View>
          </View>
        )}
      </View>
    </View>
  );
};

export default OrderDetailPage;
