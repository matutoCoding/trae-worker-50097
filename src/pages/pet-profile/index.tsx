import React, { useState } from 'react';
import { View, Text, Input, Image } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import styles from './index.module.scss';
import { mockPetList } from '@/data/mock';
import classnames from 'classnames';
import type { PetInfo } from '@/types';

interface PetForm {
  name: string;
  species: string;
  breed: string;
  gender: 'male' | 'female' | '';
  age: string;
  weight: string;
  color: string;
  birthday: string;
  passingDate: string;
}

const speciesOptions = [
  { key: 'dog', label: '狗狗', emoji: '🐶' },
  { key: 'cat', label: '猫咪', emoji: '🐱' },
  { key: 'rabbit', label: '兔子', emoji: '🐰' },
  { key: 'bird', label: '鸟类', emoji: '🐦' },
  { key: 'hamster', label: '仓鼠', emoji: '🐹' },
  { key: 'fish', label: '鱼类', emoji: '🐟' },
  { key: 'turtle', label: '乌龟', emoji: '🐢' },
  { key: 'other', label: '其他', emoji: '🐾' }
];

const PetProfilePage: React.FC = () => {
  const router = useRouter();
  const editId = router.params.id;
  const editPet = mockPetList.find(p => p.id === editId);

  const [form, setForm] = useState<PetForm>(editPet ? {
    name: editPet.name,
    species: editPet.species,
    breed: editPet.breed,
    gender: editPet.gender,
    age: editPet.age,
    weight: editPet.weight,
    color: editPet.color,
    birthday: editPet.birthday || '',
    passingDate: editPet.passingDate || ''
  } : {
    name: '',
    species: '',
    breed: '',
    gender: '',
    age: '',
    weight: '',
    color: '',
    birthday: '',
    passingDate: ''
  });

  const [showList] = useState(!editId);

  const updateField = <K extends keyof PetForm>(key: K, value: PetForm[K]) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const handleUploadAvatar = () => {
    console.log('[PetProfile] 上传头像');
    Taro.showToast({ title: '选择头像图片', icon: 'none' });
  };

  const handleSave = () => {
    console.log('[PetProfile] 保存档案:', form);

    if (!form.name) {
      Taro.showToast({ title: '请输入宠物名称', icon: 'none' });
      return;
    }
    if (!form.species) {
      Taro.showToast({ title: '请选择宠物种类', icon: 'none' });
      return;
    }
    if (!form.gender) {
      Taro.showToast({ title: '请选择性别', icon: 'none' });
      return;
    }

    Taro.showLoading({ title: '保存中...' });
    setTimeout(() => {
      Taro.hideLoading();
      Taro.showToast({ title: '保存成功', icon: 'success' });
      setTimeout(() => {
        Taro.navigateBack();
      }, 1500);
    }, 800);
  };

  const handleCancel = () => {
    Taro.navigateBack();
  };

  const handlePetClick = (pet: PetInfo) => {
    console.log('[PetProfile] 点击宠物:', pet.id);
    setForm({
      name: pet.name,
      species: pet.species,
      breed: pet.breed,
      gender: pet.gender,
      age: pet.age,
      weight: pet.weight,
      color: pet.color,
      birthday: pet.birthday || '',
      passingDate: pet.passingDate || ''
    });
  };

  return (
    <View className={styles.container}>
      {showList && (
        <View style={{ marginBottom: '32rpx' }}>
          <View className={styles.petListHeader}>
            <Text className={styles.petListTitle}>已有宠物档案</Text>
            <Text className={styles.addMoreBtn}>+ 新建</Text>
          </View>
          {mockPetList.map(pet => (
            <View 
              key={pet.id} 
              className={styles.petListItem}
              onClick={() => handlePetClick(pet)}
            >
              <Image 
                className={styles.petListAvatar} 
                src={pet.avatar} 
                mode="aspectFill"
              />
              <View className={styles.petListInfo}>
                <Text className={styles.petListName}>{pet.name}</Text>
                <Text className={styles.petListMeta}>
                  {pet.species} · {pet.breed} · {pet.age} · {pet.color}
                </Text>
              </View>
              <Text className={styles.petListArrow}>›</Text>
            </View>
          ))}
        </View>
      )}

      <View className={styles.avatarCard}>
        <View className={styles.avatarCircle} onClick={handleUploadAvatar}>
          {editPet?.avatar ? (
            <Image className={styles.avatarImage} src={editPet.avatar} mode="aspectFill" />
          ) : (
            <Text className={styles.avatarUploadHint}>🐾</Text>
          )}
        </View>
        <View className={styles.uploadBtn} onClick={handleUploadAvatar}>
          📷 上传头像
        </View>
      </View>

      <View className={styles.formCard}>
        <Text className={styles.formSectionTitle}>📝 基本信息</Text>

        <View className={styles.formItem}>
          <Text className={classnames(styles.formLabel, styles.formLabelRequired)}>宠物名字</Text>
          <View className={styles.formInput}>
            <Input
              className={styles.formInputText}
              placeholder="请输入宠物名字"
              placeholderStyle="color: #9CA3AF"
              value={form.name}
              onInput={(e) => updateField('name', e.detail.value)}
            />
          </View>
        </View>

        <View className={styles.formItem}>
          <Text className={classnames(styles.formLabel, styles.formLabelRequired)}>宠物种类</Text>
          <View className={styles.speciesGrid}>
            {speciesOptions.map(opt => (
              <View
                key={opt.key}
                className={classnames(styles.speciesItem, { [styles.active]: form.species === opt.label })}
                onClick={() => updateField('species', opt.label)}
              >
                <Text className={styles.speciesEmoji}>{opt.emoji}</Text>
                <Text className={styles.speciesName}>{opt.label}</Text>
              </View>
            ))}
          </View>
        </View>

        <View className={styles.formItem}>
          <Text className={styles.formLabel}>品种</Text>
          <View className={styles.formInput}>
            <Input
              className={styles.formInputText}
              placeholder="如：金毛犬、英短等"
              placeholderStyle="color: #9CA3AF"
              value={form.breed}
              onInput={(e) => updateField('breed', e.detail.value)}
            />
          </View>
        </View>

        <View className={styles.formItem}>
          <Text className={classnames(styles.formLabel, styles.formLabelRequired)}>性别</Text>
          <View className={styles.genderRow}>
            <View
              className={classnames(styles.genderItem, { [styles.active]: form.gender === 'male' })}
              onClick={() => updateField('gender', 'male')}
            >
              <Text className={styles.genderIcon}>♂</Text>
              <Text className={styles.genderLabel}>男孩</Text>
            </View>
            <View
              className={classnames(styles.genderItem, { [styles.active]: form.gender === 'female' })}
              onClick={() => updateField('gender', 'female')}
            >
              <Text className={styles.genderIcon}>♀</Text>
              <Text className={styles.genderLabel}>女孩</Text>
            </View>
          </View>
        </View>
      </View>

      <View className={styles.formCard}>
        <Text className={styles.formSectionTitle}>📊 详细资料</Text>

        <View className={styles.formItem}>
          <Text className={styles.formLabel}>年龄</Text>
          <View className={styles.formInput}>
            <Input
              className={styles.formInputText}
              placeholder="如：3岁、5个月"
              placeholderStyle="color: #9CA3AF"
              value={form.age}
              onInput={(e) => updateField('age', e.detail.value)}
            />
          </View>
        </View>

        <View className={styles.formItem}>
          <Text className={styles.formLabel}>体重</Text>
          <View className={styles.formInput}>
            <Input
              className={styles.formInputText}
              placeholder="如：5.2kg"
              placeholderStyle="color: #9CA3AF"
              value={form.weight}
              onInput={(e) => updateField('weight', e.detail.value)}
            />
          </View>
        </View>

        <View className={styles.formItem}>
          <Text className={styles.formLabel}>毛色</Text>
          <View className={styles.formInput}>
            <Input
              className={styles.formInputText}
              placeholder="如：金黄色、黑白花"
              placeholderStyle="color: #9CA3AF"
              value={form.color}
              onInput={(e) => updateField('color', e.detail.value)}
            />
          </View>
        </View>

        <View className={styles.formItem}>
          <Text className={styles.formLabel}>出生日期</Text>
          <View className={styles.formInput}>
            <Input
              className={styles.formInputText}
              placeholder="YYYY-MM-DD"
              placeholderStyle="color: #9CA3AF"
              value={form.birthday}
              onInput={(e) => updateField('birthday', e.detail.value)}
            />
          </View>
        </View>

        <View className={styles.formItem}>
          <Text className={styles.formLabel}>离世日期</Text>
          <View className={styles.formInput}>
            <Input
              className={styles.formInputText}
              placeholder="YYYY-MM-DD"
              placeholderStyle="color: #9CA3AF"
              value={form.passingDate}
              onInput={(e) => updateField('passingDate', e.detail.value)}
            />
          </View>
        </View>
      </View>

      <View className={styles.bottomBar}>
        <View className={styles.cancelBtn} onClick={handleCancel}>
          取消
        </View>
        <View className={styles.saveBtn} onClick={handleSave}>
          保存档案
        </View>
      </View>
    </View>
  );
};

export default PetProfilePage;
