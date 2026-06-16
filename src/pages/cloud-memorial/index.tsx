import React, { useState, useMemo } from 'react';
import { View, Text, Image, Input, Textarea, Switch } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { mockCloudMemorials, mockAnniversaryReminders } from '@/data/mock';

const themeOptions = [
  { bg: 'linear-gradient(135deg, #A855F7 0%, #6366F1 100%)', emoji: '🕊️' },
  { bg: 'linear-gradient(135deg, #F59E0B 0%, #EF4444 100%)', emoji: '🕯️' },
  { bg: 'linear-gradient(135deg, #10B981 0%, #06B6D4 100%)', emoji: '🌸' },
  { bg: 'linear-gradient(135deg, #F472B6 0%, #A855F7 100%)', emoji: '💐' },
  { bg: 'linear-gradient(135deg, #6366F1 0%, #3B82F6 100%)', emoji: '🌙' },
  { bg: 'linear-gradient(135deg, #14B8A6 0%, #10B981 100%)', emoji: '🌿' },
  { bg: 'linear-gradient(135deg, #EC4899 0%, #F43F5E 100%)', emoji: '💕' },
  { bg: 'linear-gradient(135deg, #FBBF24 0%, #F59E0B 100%)', emoji: '⭐' }
];

const CloudMemorialPage: React.FC = () => {
  const [memorial, setMemorial] = useState(mockCloudMemorials[0] || null);
  const [showCreate, setShowCreate] = useState(!mockCloudMemorials.length);
  const [petName, setPetName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [passDate, setPassDate] = useState('');
  const [epitaph, setEpitaph] = useState('');
  const [themeIndex, setThemeIndex] = useState(0);
  const [reminders, setReminders] = useState(mockAnniversaryReminders);

  const hasMemorial = useMemo(() => !!memorial, [memorial]);

  const handleToggleReminder = (id: string) => {
    setReminders(prev => prev.map(r =>
      r.id === id ? { ...r, enabled: !r.enabled } : r
    ));
  };

  const handleCreate = () => {
    console.log('[CloudMemorial] 创建纪念馆', { petName, birthDate, passDate, epitaph, themeIndex });

    if (!petName || !birthDate || !passDate) {
      Taro.showToast({ title: '请填写完整信息', icon: 'none' });
      return;
    }

    Taro.showLoading({ title: '创建中...' });
    setTimeout(() => {
      Taro.hideLoading();
      setMemorial({
        id: `cm-${Date.now()}`,
        petName,
        petAvatar: `https://picsum.photos/seed/${petName}/400/400`,
        birthDate,
        passDate,
        epitaph: epitaph || `亲爱的${petName}，永远怀念你`,
        themeIndex,
        createdAt: new Date().toISOString().split('T')[0],
        visitCount: 0,
        candleCount: 0,
        flowerCount: 0
      });
      setShowCreate(false);
      Taro.showToast({ title: '纪念馆创建成功', icon: 'success' });
    }, 1200);
  };

  const handleOffer = (type: string) => {
    console.log('[CloudMemorial] 供奉:', type);
    Taro.showLoading({ title: '敬献中...' });
    setTimeout(() => {
      Taro.hideLoading();
      if (type === 'candle') {
        Taro.showToast({ title: '🕯️ 已点亮烛光', icon: 'none' });
        setMemorial(prev => prev ? { ...prev, candleCount: prev.candleCount + 1 } : null);
      } else if (type === 'flower') {
        Taro.showToast({ title: '💐 已敬献鲜花', icon: 'none' });
        setMemorial(prev => prev ? { ...prev, flowerCount: prev.flowerCount + 1 } : null);
      }
    }, 600);
  };

  const handleShare = () => {
    console.log('[CloudMemorial] 分享纪念馆');
    Taro.showToast({ title: '分享链接已复制', icon: 'none' });
  };

  return (
    <View className={styles.container}>
      {hasMemorial && memorial && (
        <View className={styles.memorialHero}>
          <View className={styles.starsBg}>
            <Text className={styles.star}>✦</Text>
            <Text className={styles.star}>✧</Text>
            <Text className={styles.star}>✦</Text>
            <Text className={styles.star}>✧</Text>
            <Text className={styles.star}>✦</Text>
            <Text className={styles.star}>✧</Text>
          </View>
          <Image className={styles.memorialAvatar} src={memorial.petAvatar} mode="aspectFill" />
          <Text className={styles.memorialName}>{memorial.petName}</Text>
          <Text className={styles.memorialDates}>{memorial.birthDate} — {memorial.passDate}</Text>
          <Text className={styles.memorialEpitaph}>"{memorial.epitaph}"</Text>
          <View className={styles.actionRow}>
            <View className={classnames(styles.actionBtn, styles.primary)} onClick={() => handleOffer('candle')}>
              🕯️ 点烛
            </View>
            <View className={classnames(styles.actionBtn, styles.primary)} onClick={() => handleOffer('flower')}>
              💐 献花
            </View>
            <View className={classnames(styles.actionBtn, styles.ghost)} onClick={handleShare}>
              分享
            </View>
          </View>
        </View>
      )}

      <View className={styles.contentArea}>
        {!hasMemorial && showCreate && (
          <View className={styles.createCard}>
            <Text className={styles.createEmoji}>🕊️💜🕯️</Text>
            <Text className={styles.createTitle}>创建云纪念馆</Text>
            <Text className={styles.createDesc}>
              为爱宠建立专属的云端纪念馆，{'\n'}
              记录点滴回忆，寄托思念之情。
            </Text>
            <View className={styles.createBtn} onClick={() => setShowCreate(true)}>
              ✨ 立即创建
            </View>
          </View>
        )}

        {showCreate && (
          <View className={styles.formCard}>
            <Text className={styles.formTitle}>📝 纪念馆信息</Text>

            <View className={styles.formItem}>
              <Text className={styles.formLabel}>纪念照</Text>
              <View className={styles.uploadBtn}>
                <Text className={styles.uploadPlus}>+</Text>
                <Text className={styles.uploadText}>上传照片</Text>
              </View>
            </View>

            <View className={styles.formItem}>
              <Text className={classnames(styles.formLabel, styles.formLabelRequired)}>爱宠名字</Text>
              <View className={styles.formInput}>
                <Input
                  className={styles.formInputText}
                  placeholder="请输入爱宠名字"
                  placeholderStyle="color: #9CA3AF"
                  value={petName}
                  onInput={(e) => setPetName(e.detail.value)}
                />
              </View>
            </View>

            <View style={{ display: 'flex', gap: '24rpx' }}>
              <View style={{ flex: 1 }} className={styles.formItem}>
                <Text className={classnames(styles.formLabel, styles.formLabelRequired)}>出生日期</Text>
                <View className={styles.formInput}>
                  <Input
                    className={styles.formInputText}
                    placeholder="2018-01-01"
                    placeholderStyle="color: #9CA3AF"
                    value={birthDate}
                    onInput={(e) => setBirthDate(e.detail.value)}
                  />
                </View>
              </View>
              <View style={{ flex: 1 }} className={styles.formItem}>
                <Text className={classnames(styles.formLabel, styles.formLabelRequired)}>离去日期</Text>
                <View className={styles.formInput}>
                  <Input
                    className={styles.formInputText}
                    placeholder="2026-06-10"
                    placeholderStyle="color: #9CA3AF"
                    value={passDate}
                    onInput={(e) => setPassDate(e.detail.value)}
                  />
                </View>
              </View>
            </View>

            <View className={styles.formItem}>
              <Text className={styles.formLabel}>墓志铭（选填）</Text>
              <Textarea
                className={styles.formTextarea}
                placeholder="写下你想对爱宠说的话..."
                placeholderStyle="color: #9CA3AF"
                value={epitaph}
                onInput={(e) => setEpitaph(e.detail.value)}
                maxlength={200}
              />
            </View>

            <View className={styles.formItem}>
              <Text className={styles.formLabel}>选择主题风格</Text>
              <View className={styles.themeGrid}>
                {themeOptions.map((theme, idx) => (
                  <View
                    key={idx}
                    className={classnames(styles.themeItem, { [styles.active]: themeIndex === idx })}
                    style={{ background: theme.bg }}
                    onClick={() => setThemeIndex(idx)}
                  >
                    <Text>{theme.emoji}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        )}

        <View className={styles.reminderCard}>
          <View className={styles.reminderHeader}>
            <Text className={styles.reminderTitle}>📅 周年祭提醒</Text>
            <Text style={{ fontSize: '24rpx', color: '#6B7280' }}>共 {reminders.length} 条</Text>
          </View>
          <View className={styles.reminderList}>
            {reminders.map(r => (
              <View key={r.id} className={styles.reminderItem}>
                <View className={styles.reminderInfo}>
                  <Text className={styles.reminderName}>{r.title}</Text>
                  <Text className={styles.reminderDate}>{r.date} · 剩余 {r.daysLeft} 天</Text>
                </View>
                <Switch
                  checked={r.enabled}
                  color="#7B5BFF"
                  onChange={() => handleToggleReminder(r.id)}
                />
              </View>
            ))}
          </View>
        </View>

        {hasMemorial && (
          <View className={styles.formCard}>
            <Text className={styles.formTitle}>📸 回忆时光</Text>
            <View className={styles.memoryTimeline}>
              <View className={styles.memoryItem}>
                <Text className={styles.memoryTime}>2026年6月10日 · 创建纪念馆</Text>
                <Text className={styles.memoryContent}>
                  为小白建立了这个云端纪念馆，希望这里能永远留住我们在一起的美好时光。
                </Text>
                <View className={styles.memoryImages}>
                  <Image className={styles.memoryImg} src="https://picsum.photos/seed/mem1/200/200" mode="aspectFill" />
                  <Image className={styles.memoryImg} src="https://picsum.photos/seed/mem2/200/200" mode="aspectFill" />
                  <Image className={styles.memoryImg} src="https://picsum.photos/seed/mem3/200/200" mode="aspectFill" />
                </View>
              </View>
              <View className={styles.memoryItem}>
                <Text className={styles.memoryTime}>2026年6月11日 · 访客留言</Text>
                <Text className={styles.memoryContent}>
                  王阿姨：小白在汪星球一定很快乐，它带给你们的美好回忆永远不会消失。🕊️
                </Text>
              </View>
            </View>
          </View>
        )}

        <View style={{ height: '180rpx' }} />
      </View>

      {showCreate && (
        <View className={styles.bottomBar}>
          <View className={styles.cancelBtn} onClick={() => {
            if (hasMemorial) {
              setShowCreate(false);
            }
          }}>
            取消
          </View>
          <View className={styles.saveBtn} onClick={handleCreate}>
            创建纪念馆
          </View>
        </View>
      )}
    </View>
  );
};

export default CloudMemorialPage;
