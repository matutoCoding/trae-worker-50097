import React, { useMemo, useState } from 'react';
import { View, Text, Image } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import ServiceSteps from '@/components/ServiceStep';
import { mockOrderList, getServiceSteps, orderStatusConfig, getOrderById } from '@/data/mock';
import type { Order } from '@/types';

const OrderDetailPage: React.FC = () => {
  const router = useRouter();
  const orderId = router.params.id || 'order_001';
  
  const [order, setOrder] = useState<Order | undefined>(
    getOrderById(orderId) || mockOrderList[0]
  );

  const petInfo = useMemo(() => order?.pet || order?.petInfo, [order]);
  const statusConfig = useMemo(() => order ? orderStatusConfig[order.status] : orderStatusConfig.pending, [order]);
  const steps = useMemo(() => order ? getServiceSteps(order.currentStep, order.cremationType) : [], [order]);

  const serviceItems = useMemo(() => order?.serviceItems || [], [order]);
  const subtotal = useMemo(() => serviceItems.reduce((s, i) => s + i.price, 0), [serviceItems]);
  const discountAmount = useMemo(() => order?.discountAmount || 0, [order]);
  // 金额严格按公式计算，确保和明细一致
  // totalPrice = subtotal - discountAmount
  // remaining = totalPrice - paidAmount
  const totalPrice = useMemo(() => subtotal - discountAmount, [subtotal, discountAmount]);
  const paidAmount = useMemo(() => order?.paidAmount || 0, [order]);
  const remaining = useMemo(() => Math.max(0, totalPrice - paidAmount), [totalPrice, paidAmount]);
  const paymentProgress = useMemo(() => totalPrice > 0 ? Math.round((paidAmount / totalPrice) * 100) : 0, [paidAmount, totalPrice]);

  const handlePay = () => {
    if (!order) return;
    Taro.showModal({
      title: '确认支付',
      content: `您需要支付：¥${remaining.toLocaleString()}\n\n请选择支付方式：`,
      confirmText: '确认支付',
      confirmColor: '#7B5BFF',
      success: (res) => {
        if (res.confirm) {
          Taro.showLoading({ title: '支付中...' });
          setTimeout(() => {
            Taro.hideLoading();
            setOrder(prev => prev ? {
              ...prev,
              paidAmount: prev.totalPrice,
              status: prev.status === 'pending' ? 'picking_up' : 'completed',
              statusText: prev.status === 'pending' ? '接运中' : '服务已完成'
            } : prev);
            Taro.showToast({ title: '支付成功', icon: 'success' });
          }, 1200);
        }
      }
    });
  };

  const handleContact = () => {
    Taro.makePhoneCall({ phoneNumber: '400-888-6666' }).catch(() => {});
  };

  const handleInvoice = () => {
    Taro.showToast({ title: '请联系客服申请', icon: 'none' });
  };

  if (!order || !petInfo) {
    return (
      <View className={styles.container}>
        <View style={{ textAlign: 'center', padding: '100rpx 0', color: '#9CA3AF' }}>
          <Text>订单不存在</Text>
        </View>
      </View>
    );
  }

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
          <Text>下单：{order.createTime}</Text>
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
              <Text>{petInfo.weight}</Text>
              <Text>{petInfo.age}</Text>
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
          {serviceItems.map((svc, idx) => (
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
          {discountAmount > 0 && (
            <View className={styles.priceRow}>
              <Text className={styles.priceLabel}>
                <Text className={styles.discountTag}>优惠</Text>新客/会员折扣
              </Text>
              <Text className={styles.priceValue}>- ¥{discountAmount.toLocaleString()}</Text>
            </View>
          )}
          <View className={styles.priceRow}>
            <Text className={styles.priceLabel}>已支付金额</Text>
            <Text className={styles.priceValue}>- ¥{paidAmount.toLocaleString()}</Text>
          </View>
          <View className={classnames(styles.priceRow, styles.total)}>
            <Text className={styles.priceLabel}>订单总额</Text>
            <Text className={styles.priceValue}>¥{totalPrice.toLocaleString()}</Text>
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
            <Text className={styles.infoValue}>{order.customerPhone}</Text>
          </View>
          <View className={styles.infoRow}>
            <Text className={styles.infoLabel}>接运地址</Text>
            <Text className={styles.infoValue}>{order.pickupAddress || order.address}</Text>
          </View>
        </View>
      </View>

      <View className={styles.bottomBar}>
        <View className={styles.priceTotalRow}>
          <Text className={styles.remainingLabel}>
            {remaining === 0
              ? '已全额支付'
              : paidAmount === 0
                ? '待支付订金'
                : `待支付尾款 (${paymentProgress}%已付)`}
          </Text>
          <View>
            <Text className={styles.remainingValue}>
              ¥{remaining.toLocaleString()}
            </Text>
            <Text className={styles.remainingValueSmall}>
              (总额 ¥{totalPrice.toLocaleString()})
            </Text>
          </View>
        </View>

        {remaining === 0 ? (
          <View className={styles.doneBtn} onClick={handleInvoice}>
            申请发票
          </View>
        ) : (
          <View className={styles.btnRow}>
            <View className={styles.secondaryBtn} onClick={handleContact}>
              📞 联系客服
            </View>
            <View className={styles.primaryBtn} onClick={handlePay}>
              {paidAmount === 0 ? '立即支付订金' : '立即支付尾款'}
            </View>
          </View>
        )}
      </View>
    </View>
  );
};

export default OrderDetailPage;
