import React, { useState, useMemo } from 'react';
import { View, Text, Image } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { mockUrnProducts, mockMemorialProducts } from '@/data/mock';
import type { UrnProduct, MemorialProduct } from '@/types';

type TabKey = 'urn' | 'memorial' | 'keepsake';

const keepsakeServices = [
  {
    id: 'paw',
    emoji: '🐾',
    title: '爪印留存',
    price: 380,
    desc: '使用专用软泥制作爱宠爪印，固化后可永久保存。可选择装裱框或水晶滴胶。',
    options: ['装裱框', '水晶滴胶', '金属纪念牌']
  },
  {
    id: 'fur',
    emoji: '✨',
    title: '毛发留存',
    price: 280,
    desc: '为爱宠收集一缕毛发，装入精美玻璃许愿瓶或水晶吊坠中永久保存。',
    options: ['玻璃许愿瓶', '水晶吊坠', '定制相框']
  },
  {
    id: 'nose',
    emoji: '💜',
    title: '鼻纹拓印',
    price: 480,
    desc: '专业技师制作爱宠鼻纹拓印，这是独一无二的身份标识，永久珍藏。',
    options: ['皮质纪念册', '金属纪念卡', '水晶摆件']
  }
];

const AshesPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('urn');
  const [selectedUrns, setSelectedUrns] = useState<string[]>([]);
  const [selectedMemorials, setSelectedMemorials] = useState<string[]>([]);
  const [selectedKeepsakes, setSelectedKeepsakes] = useState<string[]>([]);
  const [keepsakeOptions, setKeepsakeOptions] = useState<Record<string, string>>({});

  const toggleUrn = (id: string) => {
    setSelectedUrns(prev => {
      if (prev.includes(id)) return prev.filter(x => x !== id);
      return [id];
    });
  };

  const toggleMemorial = (id: string) => {
    setSelectedMemorials(prev => {
      if (prev.includes(id)) return prev.filter(x => x !== id);
      return [...prev, id];
    });
  };

  const toggleKeepsake = (id: string) => {
    setSelectedKeepsakes(prev => {
      if (prev.includes(id)) return prev.filter(x => x !== id);
      return [...prev, id];
    });
  };

  const setKeepsakeOption = (id: string, option: string) => {
    setKeepsakeOptions(prev => ({ ...prev, [id]: option }));
    if (!selectedKeepsakes.includes(id)) {
      toggleKeepsake(id);
    }
  };

  const selectedProducts = useMemo(() => {
    const urns = mockUrnProducts.filter(p => selectedUrns.includes(p.id));
    const memorials = mockMemorialProducts.filter(p => selectedMemorials.includes(p.id));
    const keepsakes = keepsakeServices.filter(k => selectedKeepsakes.includes(k.id));
    return { urns, memorials, keepsakes };
  }, [selectedUrns, selectedMemorials, selectedKeepsakes]);

  const totalPrice = useMemo(() => {
    const urnPrice = selectedProducts.urns.reduce((s, p) => s + p.price, 0);
    const memPrice = selectedProducts.memorials.reduce((s, p) => s + p.price, 0);
    const keepPrice = selectedProducts.keepsakes.reduce((s, k) => s + k.price, 0);
    return urnPrice + memPrice + keepPrice;
  }, [selectedProducts]);

  const selectedCount = selectedUrns.length + selectedMemorials.length + selectedKeepsakes.length;

  const handleSubmit = () => {
    console.log('[Ashes] 提交选择', {
      selectedUrns, selectedMemorials, selectedKeepsakes, keepsakeOptions, totalPrice
    });

    if (selectedCount === 0) {
      Taro.showToast({ title: '请至少选择一项服务', icon: 'none' });
      return;
    }

    Taro.showModal({
      title: '确认选择',
      content: `已选择 ${selectedCount} 项产品/服务\n合计：¥${totalPrice}\n\n确认提交？`,
      confirmText: '确认',
      confirmColor: '#7B5BFF',
      success: (res) => {
        if (res.confirm) {
          Taro.showLoading({ title: '提交中...' });
          setTimeout(() => {
            Taro.hideLoading();
            Taro.showToast({ title: '已保存选择', icon: 'success' });
          }, 1000);
        }
      }
    });
  };

  const renderUrnTab = () => (
    <View>
      <View className={styles.productGrid}>
        {mockUrnProducts.map(product => (
          <View
            key={product.id}
            className={classnames(styles.productCard, { [styles.selected]: selectedUrns.includes(product.id) })}
            onClick={() => toggleUrn(product.id)}
          >
            <Image className={styles.productImage} src={product.image} mode="aspectFill" />
            <View className={styles.productInfo}>
              <Text className={styles.productName}>{product.name}</Text>
              <Text className={styles.productDesc}>{product.description}</Text>
              <View className={styles.productBottom}>
                <Text className={styles.productPrice}>¥{product.price}</Text>
                <View className={classnames(styles.selectBadge, { [styles.selected]: selectedUrns.includes(product.id) })}>
                  {selectedUrns.includes(product.id) ? '✓ 已选' : '选择'}
                </View>
              </View>
            </View>
          </View>
        ))}
      </View>
    </View>
  );

  const renderMemorialTab = () => (
    <View>
      <View className={styles.productGrid}>
        {mockMemorialProducts.map(product => (
          <View
            key={product.id}
            className={classnames(styles.productCard, { [styles.selected]: selectedMemorials.includes(product.id) })}
            onClick={() => toggleMemorial(product.id)}
          >
            <Image className={styles.productImage} src={product.image} mode="aspectFill" />
            <View className={styles.productInfo}>
              <Text className={styles.productName}>{product.name}</Text>
              <Text className={styles.productDesc}>{product.description}</Text>
              <View className={styles.productBottom}>
                <Text className={styles.productPrice}>¥{product.price}</Text>
                <View className={classnames(styles.selectBadge, { [styles.selected]: selectedMemorials.includes(product.id) })}>
                  {selectedMemorials.includes(product.id) ? `✓ 已选(${selectedMemorials.filter(x => x === product.id).length})` : '选择'}
                </View>
              </View>
            </View>
          </View>
        ))}
      </View>
    </View>
  );

  const renderKeepsakeTab = () => (
    <View>
      {keepsakeServices.map(service => (
        <View
          key={service.id}
          className={classnames(styles.keepsakeCard, { [styles.selected]: selectedKeepsakes.includes(service.id) })}
        >
          <View className={styles.keepsakeHeader}>
            <View className={styles.keepsakeName}>
              <Text className={styles.keepsakeEmoji}>{service.emoji}</Text>
              <Text className={styles.keepsakeTitle}>{service.title}</Text>
            </View>
            <Text className={styles.keepsakePrice}>¥{service.price}</Text>
          </View>
          <Text className={styles.keepsakeDesc}>{service.desc}</Text>
          <Text style={{ fontSize: '24rpx', color: '#6B7280', marginBottom: '16rpx', display: 'block' }}>请选择保存方式：</Text>
          <View className={styles.keepsakeOptions}>
            {service.options.map(opt => (
              <View
                key={opt}
                className={classnames(styles.optionTag, { [styles.active]: keepsakeOptions[service.id] === opt })}
                onClick={() => setKeepsakeOption(service.id, opt)}
              >
                {opt}
              </View>
            ))}
          </View>
        </View>
      ))}
    </View>
  );

  return (
    <View className={styles.container}>
      <View className={styles.tipCard}>
        <Text className={styles.tipIcon}>💡</Text>
        <Text className={styles.tipText}>
          骨灰处理服务包含多种骨灰盒与纪念定制产品。您可多选，爪印、毛发等留存物需在火化前采集。
        </Text>
      </View>

      <View className={styles.categoryTabs}>
        <View
          className={classnames(styles.categoryTab, { [styles.active]: activeTab === 'urn' })}
          onClick={() => setActiveTab('urn')}
        >
          骨灰盒
        </View>
        <View
          className={classnames(styles.categoryTab, { [styles.active]: activeTab === 'memorial' })}
          onClick={() => setActiveTab('memorial')}
        >
          纪念品
        </View>
        <View
          className={classnames(styles.categoryTab, { [styles.active]: activeTab === 'keepsake' })}
          onClick={() => setActiveTab('keepsake')}
        >
          留存物
        </View>
      </View>

      {activeTab === 'urn' && renderUrnTab()}
      {activeTab === 'memorial' && renderMemorialTab()}
      {activeTab === 'keepsake' && renderKeepsakeTab()}

      <View className={styles.bottomBar}>
        <View className={styles.selectedSection}>
          <Text className={styles.selectedLabel}>已选产品/服务</Text>
          <View className={styles.selectedValue}>
            {selectedCount} 项
            {selectedCount > 0 && <Text className={styles.selectedCount}>{selectedCount}</Text>}
          </View>
          <Text className={styles.priceValue}>¥{totalPrice.toLocaleString()}</Text>
        </View>
        <View className={styles.submitBtn} onClick={handleSubmit}>
          确认选择
        </View>
      </View>
    </View>
  );
};

export default AshesPage;
