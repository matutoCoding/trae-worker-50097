import React, { useState, useMemo } from 'react';
import { View, Text, Textarea } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { mockCareFollowUps } from '@/data/mock';
import type { CareFollowUpType, CareFollowUpStatus } from '@/types';

const moodOptions = [
  { key: 1, emoji: '😢', label: '难过' },
  { key: 2, emoji: '😔', label: '低落' },
  { key: 3, emoji: '😐', label: '平静' },
  { key: 4, emoji: '🙂', label: '缓和' },
  { key: 5, emoji: '😊', label: '渐好' }
];

const supportOptions = [
  { id: 'listen', label: '需要有人倾听，分享心情' },
  { id: 'memorial', label: '需要帮助完成纪念馆或纪念物' },
  { id: 'info', label: '了解宠物丧葬相关的心理知识' },
  { id: 'group', label: '希望加入互助小组，和有相似经历的人交流' },
  { id: 'none', label: '暂时不需要，谢谢关心' }
];

const careResources = [
  { emoji: '📖', title: '疗愈文章', desc: '走出悲伤的阅读推荐' },
  { emoji: '🎧', title: '冥想音频', desc: '帮助平复情绪的引导' },
  { emoji: '💬', title: '互助社群', desc: '与同路人温暖相伴' },
  { emoji: '☎️', title: '专业疏导', desc: '心理咨询师预约通道' }
];

const typeMap: Record<CareFollowUpType, { emoji: string; label: string; className: string }> = {
  phone:   { emoji: '📞', label: '电话回访',  className: 'typePhone'   },
  message: { emoji: '💬', label: '消息问候',  className: 'typeMessage' },
  visit:   { emoji: '🚗', label: '上门关怀',  className: 'typeVisit'   }
};

const statusMap: Record<CareFollowUpStatus, { text: string; className: string }> = {
  done:    { text: '已完成', className: 'statusDone'    },
  pending: { text: '待进行', className: 'statusPending' }
};

const CareFollowupPage: React.FC = () => {
  const [moodIndex, setMoodIndex] = useState<number>(3);
  const [message, setMessage] = useState('');
  const [needSupport, setNeedSupport] = useState<string[]>([]);
  const [submittedResult, setSubmittedResult] = useState<{
    mood: string;
    moodLabel: string;
    message: string;
    needSupport: string[];
    submitTime: string;
  } | null>(null);

  const followups = useMemo(() => mockCareFollowUps, []);

  const toggleSupport = (id: string) => {
    setNeedSupport(prev => {
      if (prev.includes(id)) return prev.filter(x => x !== id);
      return [...prev, id];
    });
  };

  const handleSubmit = () => {
    const selectedMood = moodOptions.find(m => m.key === moodIndex);
    const selectedMoodLabel = selectedMood ? selectedMood.label : '平静';

    Taro.showModal({
      title: '提交今日反馈',
      content: '感谢您的反馈，我们会一直陪伴您走过这段时光。💜',
      confirmText: '确认提交',
      confirmColor: '#7B5BFF',
      showCancel: true,
      success: (res) => {
        if (res.confirm) {
          Taro.showLoading({ title: '提交中...' });
          setTimeout(() => {
            Taro.hideLoading();
            const now = new Date();
            const pad = (n: number) => n.toString().padStart(2, '0');
            const submitTime = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
            
            setSubmittedResult({
              mood: selectedMood?.emoji || '😐',
              moodLabel: selectedMoodLabel,
              message,
              needSupport: [...needSupport],
              submitTime
            });
            
            setMessage('');
            setNeedSupport([]);
            setMoodIndex(3);
            
            Taro.showToast({ title: '提交成功', icon: 'success' });
          }, 1000);
        }
      }
    });
  };

  const handleResetAll = () => {
    setSubmittedResult(null);
    setMessage('');
    setNeedSupport([]);
    setMoodIndex(3);
  };

  const handleResourceClick = (title: string) => {
    Taro.showToast({ title: `${title}即将上线`, icon: 'none' });
  };

  return (
    <View className={styles.container}>
      <View className={styles.heroCard}>
        <Text className={styles.heroBgIcon}>💜</Text>
        <Text className={styles.heroTitle}>亲爱的家人，我们一直都在 💚</Text>
        <Text className={styles.heroDesc}>
          宠物离去后的日子不容易，您并不孤单。我们的关怀团队会陪伴您走过这段旅程，提供温暖的心理支持。
        </Text>
        <View className={styles.heroStats}>
          <View className={styles.heroStatItem}>
            <Text className={styles.heroStatNum}>7</Text>
            <Text className={styles.heroStatLabel}>天关怀计划</Text>
          </View>
          <View className={styles.heroStatItem}>
            <Text className={styles.heroStatNum}>24h</Text>
            <Text className={styles.heroStatLabel}>客服在线</Text>
          </View>
          <View className={styles.heroStatItem}>
            <Text className={styles.heroStatNum}>1v1</Text>
            <Text className={styles.heroStatLabel}>专属陪伴</Text>
          </View>
        </View>
      </View>

      <View className={styles.card}>
        <View className={styles.cardHeader}>
          <Text className={styles.cardTitle}>📋 关怀回访记录</Text>
          <Text className={styles.cardMore}>共 {followups.length} 次 ›</Text>
        </View>
        <View className={styles.followupList}>
          {followups.map(item => {
            const typeInfo = typeMap[item.type] || typeMap.phone;
            const statusInfo = statusMap[item.status] || statusMap.pending;
            return (
              <View key={item.id} className={styles.followupItem}>
                <View className={classnames(styles.followupTypeIcon, styles[typeInfo.className])}>
                  {typeInfo.emoji}
                </View>
                <View className={styles.followupContent}>
                  <View style={{ display: 'flex', alignItems: 'center', gap: '12rpx', marginBottom: '8rpx' }}>
                    <Text className={styles.followupTitle}>{typeInfo.label}</Text>
                    <View style={{
                      padding: '2rpx 14rpx',
                      borderRadius: '100rpx',
                      background: '#F3F0FF',
                      color: '#7B5BFF',
                      fontSize: '22rpx',
                      fontWeight: '500'
                    }}>
                      🐾 {item.petName}
                    </View>
                  </View>
                  <Text className={styles.followupDate}>{item.date} · {item.counselor}</Text>
                  <Text className={styles.followupNote}>{item.content}</Text>
                </View>
                <View className={styles.followupStatus}>
                  <View className={classnames(styles.statusTag, styles[statusInfo.className])}>
                    {statusInfo.text}
                  </View>
                </View>
              </View>
            );
          })}
        </View>
      </View>

      <View className={styles.card}>
        <View className={styles.cardHeader}>
          <Text className={styles.cardTitle}>💬 今日心情打卡</Text>
        </View>

        {submittedResult && (
          <View style={{
            background: 'linear-gradient(135deg, #F3F0FF 0%, #FAF5FF 100%)',
            borderRadius: '20rpx',
            padding: '28rpx 32rpx',
            marginBottom: '32rpx',
            border: '2rpx solid #E9E5FF'
          }}>
            <View style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20rpx' }}>
              <Text style={{ fontSize: '28rpx', fontWeight: '600', color: '#7B5BFF' }}>
                ✅ 已提交今日反馈
              </Text>
              <Text style={{ fontSize: '22rpx', color: '#9CA3AF' }}>
                {submittedResult.submitTime}
              </Text>
            </View>
            <View style={{ display: 'flex', flexDirection: 'column', gap: '12rpx' }}>
              <Text style={{ fontSize: '26rpx', color: '#374151' }}>
                心情：{submittedResult.mood} {submittedResult.moodLabel}
              </Text>
              {submittedResult.message && (
                <Text style={{ fontSize: '26rpx', color: '#4B5563', lineHeight: '40rpx' }}>
                  留言：{submittedResult.message}
                </Text>
              )}
              {submittedResult.needSupport.length > 0 && submittedResult.needSupport[0] !== 'none' && (
                <Text style={{ fontSize: '26rpx', color: '#4B5563', lineHeight: '40rpx' }}>
                  需要支持：{submittedResult.needSupport
                    .map(id => supportOptions.find(o => o.id === id)?.label || id)
                    .filter(Boolean)
                    .join('；')}
                </Text>
              )}
            </View>
          </View>
        )}

        <View className={styles.formItem}>
          <Text className={classnames(styles.formLabel, styles.formLabelRequired)}>
            今天您的心情如何？
          </Text>
          <View className={styles.moodGrid}>
            {moodOptions.map(opt => (
              <View
                key={opt.key}
                className={classnames(styles.moodItem, { [styles.active]: moodIndex === opt.key })}
                onClick={() => setMoodIndex(opt.key)}
              >
                <Text className={styles.moodEmoji}>{opt.emoji}</Text>
                <Text className={styles.moodLabel}>{opt.label}</Text>
              </View>
            ))}
          </View>
        </View>

        <View className={styles.formItem}>
          <Text className={styles.formLabel}>想对我们说的话（选填）</Text>
          <Textarea
            className={styles.formTextarea}
            placeholder="您可以随时在这里记录心情、倾诉思念、或告诉我们您的需要，所有内容都是保密的。"
            placeholderStyle="color: #9CA3AF"
            value={message}
            onInput={(e) => setMessage(e.detail.value)}
            maxlength={500}
          />
        </View>

        <View className={styles.formItem}>
          <Text className={styles.formLabel}>您需要我们提供哪些支持？（可多选）</Text>
          <View className={styles.checkList}>
            {supportOptions.map(opt => (
              <View key={opt.id} className={styles.checkItem} onClick={() => toggleSupport(opt.id)}>
                <View className={classnames(styles.checkBox, { [styles.checked]: needSupport.includes(opt.id) })}>
                  {needSupport.includes(opt.id) && <Text className={styles.checkIcon}>✓</Text>}
                </View>
                <Text className={styles.checkLabel}>{opt.label}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      <View className={styles.card}>
        <View className={styles.cardHeader}>
          <Text className={styles.cardTitle}>📚 疗愈资源中心</Text>
        </View>
        <View className={styles.resourcesGrid}>
          {careResources.map(res => (
            <View key={res.title} className={styles.resourceItem} onClick={() => handleResourceClick(res.title)}>
              <Text className={styles.resourceEmoji}>{res.emoji}</Text>
              <Text className={styles.resourceTitle}>{res.title}</Text>
              <Text className={styles.resourceDesc}>{res.desc}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={{ height: '180rpx' }} />

      <View className={styles.bottomBar}>
        <View className={styles.cancelBtn} onClick={handleResetAll}>
          {submittedResult ? '清除结果' : '重置'}
        </View>
        <View className={styles.submitBtn} onClick={handleSubmit}>
          提交今日反馈 💜
        </View>
      </View>
    </View>
  );
};

export default CareFollowupPage;
