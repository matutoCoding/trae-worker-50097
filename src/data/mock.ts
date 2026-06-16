import type { 
  Order, PetInfo, FarewellHall, UrnProduct, 
  MemorialProduct, CloudMemorial, AnniversaryReminder, 
  CareFollowUp, QuickEntry, ServiceStep 
} from '@/types';

// 宠物信息Mock
export const mockPetList: PetInfo[] = [
  {
    id: 'pet_001',
    name: '豆豆',
    species: '狗狗',
    breed: '金毛犬',
    gender: 'male',
    age: '8岁',
    weight: '28kg',
    color: '金黄色',
    birthday: '2016-03-15',
    passingDate: '2026-06-10',
    avatar: 'https://picsum.photos/id/237/200/200'
  },
  {
    id: 'pet_002',
    name: '咪咪',
    species: '猫咪',
    breed: '英短蓝猫',
    gender: 'female',
    age: '5岁',
    weight: '4.2kg',
    color: '灰色',
    birthday: '2019-07-22',
    passingDate: '2026-05-28',
    avatar: 'https://picsum.photos/id/718/200/200'
  },
  {
    id: 'pet_003',
    name: '旺财',
    species: '狗狗',
    breed: '中华田园犬',
    gender: 'male',
    age: '12岁',
    weight: '15kg',
    color: '黄棕色',
    birthday: '2012-01-08',
    passingDate: '2026-06-05',
    avatar: 'https://picsum.photos/id/1025/200/200'
  }
];

// 订单Mock
export const mockOrderList: Order[] = [
  {
    id: 'order_001',
    orderNo: 'CS20260610001',
    petInfo: mockPetList[0],
    status: 'cremating',
    createTime: '2026-06-10 09:30',
    updateTime: '2026-06-10 14:20',
    pickupAddress: '北京市朝阳区望京街道某某小区3号楼2单元501',
    pickupTime: '2026-06-10 10:00',
    hallId: 'hall_001',
    hallName: '宁静厅',
    cremationType: 'single',
    urnProductId: 'urn_002',
    pawPrint: true,
    furSave: true,
    totalPrice: 6880,
    paidAmount: 6880,
    statusText: '火化进行中',
    currentStep: 3
  },
  {
    id: 'order_002',
    orderNo: 'CS20260528002',
    petInfo: mockPetList[1],
    status: 'completed',
    createTime: '2026-05-28 14:15',
    updateTime: '2026-05-30 16:00',
    pickupAddress: '北京市海淀区中关村大街1号院8号楼',
    pickupTime: '2026-05-28 15:30',
    hallId: 'hall_002',
    hallName: '追思厅',
    cremationType: 'single',
    urnProductId: 'urn_001',
    pawPrint: true,
    furSave: false,
    cloudMemorialId: 'memorial_001',
    totalPrice: 5280,
    paidAmount: 5280,
    statusText: '服务已完成',
    currentStep: 6
  },
  {
    id: 'order_003',
    orderNo: 'CS20260605003',
    petInfo: mockPetList[2],
    status: 'ashes_ready',
    createTime: '2026-06-05 08:00',
    updateTime: '2026-06-06 11:30',
    pickupAddress: '北京市西城区西直门南大街6号楼',
    pickupTime: '2026-06-05 08:30',
    cremationType: 'collective',
    pawPrint: false,
    furSave: true,
    totalPrice: 1980,
    paidAmount: 1980,
    statusText: '骨灰待领取',
    currentStep: 5
  },
  {
    id: 'order_004',
    orderNo: 'CS20260617004',
    petInfo: {
      id: 'pet_004',
      name: '小白',
      species: '狗狗',
      breed: '比熊犬',
      gender: 'female',
      age: '6岁',
      weight: '5kg',
      color: '白色',
      avatar: 'https://picsum.photos/id/659/200/200'
    },
    status: 'pending',
    createTime: '2026-06-17 07:45',
    updateTime: '2026-06-17 07:45',
    pickupAddress: '北京市丰台区南三环西路16号',
    pickupTime: '2026-06-17 09:00',
    totalPrice: 0,
    statusText: '等待接运',
    currentStep: 1
  }
];

// 告别厅Mock
export const mockFarewellHalls: FarewellHall[] = [
  {
    id: 'hall_001',
    name: '宁静厅',
    description: '小型告别厅，温馨雅致，适合小型宠物',
    capacity: 8,
    price: 800,
    availableTime: ['09:00-10:00', '10:30-11:30', '14:00-15:00', '15:30-16:30'],
    image: 'https://picsum.photos/id/582/600/400'
  },
  {
    id: 'hall_002',
    name: '追思厅',
    description: '中型告别厅，庄重典雅，可容纳亲友齐聚',
    capacity: 20,
    price: 1500,
    availableTime: ['09:00-11:00', '13:30-15:30', '16:00-18:00'],
    image: 'https://picsum.photos/id/787/600/400'
  },
  {
    id: 'hall_003',
    name: '永念厅',
    description: '大型告别厅，豪华装修，配备专业影音设备',
    capacity: 50,
    price: 2800,
    availableTime: ['09:00-12:00', '13:00-16:00'],
    image: 'https://picsum.photos/id/1082/600/400'
  }
];

// 骨灰盒Mock
export const mockUrnProducts: UrnProduct[] = [
  {
    id: 'urn_001',
    name: '紫檀木骨灰盒',
    description: '精选紫檀实木，手工雕琢，纹理细腻',
    price: 1280,
    material: '紫檀木',
    image: 'https://picsum.photos/id/225/400/400'
  },
  {
    id: 'urn_002',
    name: '汉白玉骨灰盒',
    description: '天然汉白玉，洁白无瑕，象征纯洁',
    price: 1880,
    material: '汉白玉',
    image: 'https://picsum.photos/id/230/400/400'
  },
  {
    id: 'urn_003',
    name: '陶瓷骨灰罐',
    description: '景德镇手工陶瓷，描金彩绘，精美典雅',
    price: 980,
    material: '陶瓷',
    image: 'https://picsum.photos/id/598/400/400'
  },
  {
    id: 'urn_004',
    name: '水晶骨灰盒',
    description: 'K9水晶材质，通透璀璨，永藏回忆',
    price: 2580,
    material: 'K9水晶',
    image: 'https://picsum.photos/id/582/400/400'
  }
];

// 纪念品Mock
export const mockMemorialProducts: MemorialProduct[] = [
  {
    id: 'mem_001',
    name: '爪印泥套装',
    type: 'print',
    description: '记录爱宠独一无二的爪印，永久留存',
    price: 198,
    image: 'https://picsum.photos/id/237/400/400'
  },
  {
    id: 'mem_002',
    name: '毛发吊坠',
    type: 'pendant',
    description: '将爱宠毛发封装入精美吊坠，随身携带',
    price: 368,
    image: 'https://picsum.photos/id/103/400/400'
  },
  {
    id: 'mem_003',
    name: '纪念相框',
    type: 'photo',
    description: '实木相框，承载爱宠美好瞬间',
    price: 128,
    image: 'https://picsum.photos/id/119/400/400'
  },
  {
    id: 'mem_004',
    name: '骨灰晶石吊坠',
    type: 'pendant',
    description: '将骨灰通过特殊工艺制成璀璨晶石',
    price: 888,
    image: 'https://picsum.photos/id/103/400/400'
  },
  {
    id: 'mem_005',
    name: '定制油画',
    type: 'other',
    description: '专业画师手绘爱宠油画，艺术传承',
    price: 688,
    image: 'https://picsum.photos/id/91/400/400'
  }
];

// 云纪念馆Mock
export const mockCloudMemorials: CloudMemorial[] = [
  {
    id: 'memorial_001',
    petName: '咪咪',
    avatar: 'https://picsum.photos/id/718/200/200',
    banner: 'https://picsum.photos/id/1015/750/400',
    description: '亲爱的咪咪，感谢你5年的陪伴，你永远是我们家的小公主。在喵星要快乐哦，我们永远爱你！',
    createTime: '2026-05-29',
    visitCount: 326,
    photos: [
      'https://picsum.photos/id/718/600/600',
      'https://picsum.photos/id/237/600/600',
      'https://picsum.photos/id/659/600/600',
      'https://picsum.photos/id/1025/600/600'
    ],
    messages: [
      { id: 'msg_001', content: '咪咪小天使，在天堂要快乐呀~', createTime: '2026-06-01 10:20', authorName: '小明' },
      { id: 'msg_002', content: '愿你在另一个世界继续撒娇', createTime: '2026-06-05 15:30', authorName: '阿姨' },
      { id: 'msg_003', content: '想你了，可爱的咪咪', createTime: '2026-06-15 09:12', authorName: '主人' }
    ]
  }
];

// 周年祭提醒Mock
export const mockAnniversaryReminders: AnniversaryReminder[] = [
  {
    id: 'rem_001',
    petId: 'pet_001',
    petName: '豆豆',
    date: '2027-03-15',
    type: 'birthday',
    enabled: true
  },
  {
    id: 'rem_002',
    petId: 'pet_001',
    petName: '豆豆',
    date: '2027-06-10',
    type: 'passing',
    enabled: true
  },
  {
    id: 'rem_003',
    petId: 'pet_002',
    petName: '咪咪',
    date: '2027-07-22',
    type: 'birthday',
    enabled: true
  }
];

// 关怀回访Mock
export const mockCareFollowUps: CareFollowUp[] = [
  {
    id: 'care_001',
    orderId: 'order_002',
    date: '2026-06-04 14:00',
    content: '电话回访客户情绪状态，客户表示已逐渐平复，对服务满意，感谢我们的用心。',
    type: 'phone',
    completed: true
  },
  {
    id: 'care_002',
    orderId: 'order_002',
    date: '2026-06-14 10:00',
    content: '消息推送周年祭预约提醒，附赠心理疏导文章。',
    type: 'message',
    completed: true
  },
  {
    id: 'care_003',
    orderId: 'order_003',
    date: '2026-06-18 15:00',
    content: '电话回访，了解骨灰领取后情况。',
    type: 'phone',
    completed: false
  }
];

// 首页快速入口
export const mockQuickEntries: QuickEntry[] = [
  { key: 'pickup', title: '预约接运', desc: '上门服务', pagePath: '/pages/pickup-detail/index', bgColor: '#F3F0FF', emoji: '🚗' },
  { key: 'pet', title: '宠物建档', desc: '信息录入', pagePath: '/pages/pet-profile/index', bgColor: '#FFFBEB', emoji: '🐾' },
  { key: 'hall', title: '告别厅', desc: '预订预约', pagePath: '/pages/farewell-hall/index', bgColor: '#ECFDF5', emoji: '🕯️' },
  { key: 'cremation', title: '火化登记', desc: '单独/集体', pagePath: '/pages/cremation/index', bgColor: '#FEF2F2', emoji: '🔥' },
  { key: 'ashes', title: '骨灰处理', desc: '盒与纪念', pagePath: '/pages/ashes/index', bgColor: '#EFF6FF', emoji: '🏺' },
  { key: 'memorial', title: '云纪念馆', desc: '永远怀念', pagePath: '/pages/cloud-memorial/index', bgColor: '#FDF4FF', emoji: '🕊️' },
  { key: 'care', title: '关怀回访', desc: '心理疏导', pagePath: '/pages/care-followup/index', bgColor: '#F0FDF4', emoji: '💚' },
  { key: 'settle', title: '费用结算', desc: '订单支付', pagePath: '/pages/order-detail/index', bgColor: '#FFF7ED', emoji: '💰' }
];

// 服务步骤模板
export const getServiceSteps = (currentStep: number, cremationType?: string): ServiceStep[] => {
  const baseSteps: ServiceStep[] = [
    { key: 'pickup', title: '上门接运', description: '专业车辆上门接送', status: currentStep > 1 ? 'done' : currentStep === 1 ? 'active' : 'pending' },
    { key: 'farewell', title: '告别仪式', description: '温馨庄严的告别', status: currentStep > 2 ? 'done' : currentStep === 2 ? 'active' : 'pending' },
    { key: 'cremation', title: cremationType === 'collective' ? '集体火化' : '单独火化', description: '环保火化炉处理', status: currentStep > 3 ? 'done' : currentStep === 3 ? 'active' : 'pending' },
    { key: 'ashes', title: '骨灰处理', description: '骨灰收集与装盒', status: currentStep > 4 ? 'done' : currentStep === 4 ? 'active' : 'pending' },
    { key: 'memorial', title: '纪念服务', description: '纪念馆与纪念品', status: currentStep > 5 ? 'done' : currentStep === 5 ? 'active' : 'pending' },
    { key: 'complete', title: '服务完成', description: '后续关怀回访', status: currentStep >= 6 ? 'active' : 'pending' }
  ];
  return baseSteps;
};

// 订单状态对应颜色
export const orderStatusConfig: Record<string, { text: string; color: string; bgColor: string }> = {
  pending: { text: '等待接运', color: '#F59E0B', bgColor: '#FFFBEB' },
  picking_up: { text: '接运中', color: '#7B5BFF', bgColor: '#F3F0FF' },
  farewell: { text: '告别中', color: '#6366F1', bgColor: '#EEF2FF' },
  cremating: { text: '火化进行中', color: '#EF4444', bgColor: '#FEF2F2' },
  ashes_ready: { text: '骨灰待领取', color: '#10B981', bgColor: '#ECFDF5' },
  completed: { text: '服务已完成', color: '#6B7280', bgColor: '#F3F4F6' },
  cancelled: { text: '已取消', color: '#9CA3AF', bgColor: '#F3F4F6' }
};
