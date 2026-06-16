import React, { useState, useMemo } from 'react';
import { View, Text, Image, Input, Textarea, Switch } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { mockCloudMemorials, mockAnniversaryReminders, getMemorialById } from '@/data/mock';
import type { CloudMemorial, AnniversaryReminder } from '@/types';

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
  const router = useRouter();
  const memorialId = router.params.id;

  const [memorials, setMemorials] = useState<CloudMemorial[]>(mockCloudMemorials);
  const [currentMemorialIdx, setCurrentMemorialIdx] = useState<number>(() => {
    if (!memorialId) return 0;
    const idx = mockCloudMemorials.findIndex(m => m.id === memorialId);
    return idx >= 0 ? idx : 0;
  });
  const [reminders, setReminders] = useState<AnniversaryReminder[]>(mockAnniversaryReminders);
  const [showCreate, setShowCreate] = useState<boolean>(mockCloudMemorials.length === 0);
  const [petName, setPetName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [passDate, setPassDate] = useState('');
  const [epitaph, setEpitaph] = useState('');
  const [themeIndex, setThemeIndex] = useState(0);

  const hasMemorial = useMemo(() => memorials.length > 0 && currentMemorialIdx < memorials.length, [memorials, currentMemorialIdx]);
  const currentMemorial = useMemo(() => memorials[currentMemorialIdx], [memorials, currentMemorialIdx]);
  const sortedReminders = useMemo(() => [...reminders].sort((a, b) => a.daysLeft - b.daysLeft), [reminders]);

  const handleToggleReminder = (id: string) => {
    setReminders(prev => prev.map(r =>
      r.id === id ? { ...r, enabled: !r.enabled } : r
    ));
  };

  const handleCreate = () => {
    if (!petName || !birthDate || !passDate) {
      Taro.showToast({ title: '请填写完整信息', icon: 'none' });
      return;
    }

    Taro.showLoading({ title: '创建中...' });
    setTimeout(() => {
      Taro.hideLoading();
      const newMemorial: CloudMemorial = {
        id: `memorial_${Date.now()}`,
        petName,
        petAvatar: `https://picsum.photos/seed/${encodeURIComponent(petName)}/400/400`,
        birthDate,
        passDate,
        epitaph: epitaph || `亲爱的${petName}，永远怀念你，愿你在天堂快乐。`,
        candleCount: 0,
        flowerCount: 0,
        visitCount: 1,
        photos: [],
        messages: [],
        createTime: new Date().toISOString().split('T')[0],
        themeIndex
      };
      setMemorials(prev => {
        const updated = [...prev, newMemorial];
        setCurrentMemorialIdx(updated.length - 1);
        return updated;
      });
      setShowCreate(false);
      setPetName('');
      setBirthDate('');
      setPassDate('');
      setEpitaph('');
      Taro.showToast({ title: '纪念馆创建成功', icon: 'success' });
    }, 1000);
  };

  const handleOffer = (type: 'candle' | 'flower') => {
    if (!hasMemorial) return;
    Taro.showLoading({ title: '敬献中...' });
    setTimeout(() => {
      Taro.hideLoading();
      setMemorials(prev => prev.map((m, i) => {
        if (i !== currentMemorialIdx) return m;
        return type === 'candle'
          ? { ...m, candleCount: m.candleCount + 1 }
          : { ...m, flowerCount: m.flowerCount + 1 };
      }));
      if (type === 'candle') {
        Taro.showToast({ title: '�️ 已点亮烛光', icon: 'none' });
      } else {
        Taro.showToast({ title: '💐 已敬献鲜花', icon: 'none' });
      }
    }, 600);
  };

  const handleShare = () => {
    Taro.showToast({ title: '分享链接已复制', icon: 'none' });
  };

  const switchMemorial = () => {
    if (memorials.length <= 1) return;
    const next = (currentMemorialIdx + 1) % memorials.length;
    setCurrentMemorialIdx(next);
    Taro.showToast({ title: `切换到：${memorials[next].petName}`, icon: 'none' });
  };

  return (
    <View className={styles.container}>
      {hasMemorial && currentMemorial && (
        <View className={styles.memorialHero}>
          <View className={styles.starsBg}>
            <Text className={styles.star}>✦</Text>
            <Text className={styles.star}>✧</Text>
            <Text className={styles.star}>✦</Text>
            <Text className={styles.star}>✧</Text>
            <Text className={styles.star}>✦</Text>
            <Text className={styles.star}>✧</Text>
          </View>
          <Image className={styles.memorialAvatar} src={currentMemorial.petAvatar} mode="aspectFill" onClick={switchMemorial} />
          <Text className={styles.memorialName}>
            {currentMemorial.petName}
            {memorials.length > 1 && <Text style={{ fontSize: '24rpx', marginLeft: '12rpx' }}>（点击切换）</Text>}
          </Text>
          <Text className={styles.memorialDates}>
            {currentMemorial.birthDate} — {currentMemorial.passDate}
          </Text>
          <Text className={styles.memorialEpitaph}>"{currentMemorial.epitaph}"</Text>
          
          <View style={{ display: 'flex', justifyContent: 'center', gap: '48rpx', marginTop: '24rpx', marginBottom: '8rpx' }}>
            <View style={{ textAlign: 'center' }}>
              <Text style={{ fontSize: '40rpx', color: '#FFFFFF', display: 'block' }}>{currentMemorial.candleCount}</Text>
              <Text style={{ fontSize: '22rpx', color: 'rgba(255,255,255,0.7)' }}>🕯️ 烛光</Text>
            </View>
            <View style={{ textAlign: 'center' }}>
              <Text style={{ fontSize: '40rpx', color: '#FFFFFF', display: 'block' }}>{currentMemorial.flowerCount}</Text>
              <Text style={{ fontSize: '22rpx', color: 'rgba(255,255,255,0.7)' }}>💐 鲜花</Text>
            </View>
            <View style={{ textAlign: 'center' }}>
              <Text style={{ fontSize: '40rpx', color: '#FFFFFF', display: 'block' }}>{currentMemorial.visitCount}</Text>
              <Text style={{ fontSize: '22rpx', color: 'rgba(255,255,255,0.7)' }}>👁️ 访问</Text>
            </View>
          </View>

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
        {!hasMemorial && (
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

        {!hasMemorial && (
          <View style={{ marginTop: '-16rpx', marginBottom: '24rpx' }}>
            <Text className={styles.sectionTitle}>🕊️ 已有纪念馆</Text>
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
            <Text style={{ fontSize: '24rpx', color: '#6B7280' }}>共 {sortedReminders.length} 条</Text>
          </View>
          <View className={styles.reminderList}>
            {sortedReminders.length === 0 ? (
              <Text style={{ textAlign: 'center', color: '#9CA3AF', fontSize: '26rpx', padding: '32rpx 0' }}>
                暂无提醒，创建纪念馆后自动生成
              </Text>
            ) : (
              sortedReminders.map(r => (
                <View key={r.id} className={styles.reminderItem}>
                  <View className={styles.reminderInfo}>
                    <Text className={styles.reminderName}>
                      {r.type === 'birthday' ? '🎂 ' : r.type === 'passing' ? '🕯️ ' : '📌 '}
                      {r.title}
                    </Text>
                    <Text className={styles.reminderDate}>
                      🐾 {r.petName} · {r.date} · 还有 {r.daysLeft} 天
                    </Text>
                  </View>
                  <Switch
                    checked={r.enabled}
                    color="#7B5BFF"
                    onChange={() => handleToggleReminder(r.id)}
                  />
                </View>
              ))
            )}
          </View>
        </View>

        {hasMemorial && currentMemorial && (
          <View className={styles.formCard}>
            <Text className={styles.formTitle}>📸 回忆时光</Text>
            <View className={styles.memoryTimeline}>
              <View className={styles.memoryItem}>
                <Text className={styles.memoryTime}>{currentMemorial.createTime} · 创建纪念馆</Text>
                <Text className={styles.memoryContent}>
                  为 {currentMemorial.petName} 建立了这个云端纪念馆，希望这里能永远留住我们在一起的美好时光。
                </Text>
                {currentMemorial.photos.length > 0 && (
                  <View className={styles.memoryImages}>
                    {currentMemorial.photos.slice(0, 3).map((p, idx) => (
                      <Image key={idx} className={styles.memoryImg} src={p} mode="aspectFill" />
                    ))}
                  </View>
                )}
              </View>
              {currentMemorial.messages.length > 0 && currentMemorial.messages.map(msg => (
                <View key={msg.id} className={styles.memoryItem}>
                  <Text className={styles.memoryTime}>{msg.createTime} · {msg.authorName} 留言</Text>
                  <Text className={styles.memoryContent}>{msg.content}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {!showCreate && (
          <View style={{ display: 'flex', justifyContent: 'center', marginTop: '32rpx' }}>
            <View
              style={{
                padding: '20rpx 48rpx',
                background: '#F3F0FF',
                color: '#7B5BFF',
                borderRadius: '100rpx',
                fontSize: '28rpx',
                fontWeight: '500'
              }}
              onClick={() => setShowCreate(true)}
            >
              + 再建一座纪念馆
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
