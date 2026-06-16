import type { 
  Order, PetInfo, FarewellHall, UrnProduct, 
  MemorialProduct, CloudMemorial, AnniversaryReminder, 
  CareFollowUp, QuickEntry, ServiceStep, OrderServiceItem 
} from '@/types';

// ========== 宠物信息 ==========
export const mockPetList: PetInfo[] = [
  {
    id: 'pet_001',
    name: '豆豆',
    species: 'dog',
    breed: '金毛犬',
    gender: 'male',
    age: '8岁',
    weight: '28kg',
    color: '金黄色',
    birthday: '2016-03-15',
    passingDate: '2026-06-10',
    avatar: 'https://picsum.photos/seed/pet1/400/400'
  },
  {
    id: 'pet_002',
    name: '咪咪',
    species: 'cat',
    breed: '英短蓝猫',
    gender: 'female',
    age: '5岁',
    weight: '4.2kg',
    color: '灰色',
    birthday: '2019-07-22',
    passingDate: '2026-05-28',
    avatar: 'https://picsum.photos/seed/pet2/400/400'
  },
  {
    id: 'pet_003',
    name: '旺财',
    species: 'dog',
    breed: '中华田园犬',
    gender: 'male',
    age: '12岁',
    weight: '15kg',
    color: '黄棕色',
    birthday: '2012-01-08',
    passingDate: '2026-06-05',
    avatar: 'https://picsum.photos/seed/pet3/400/400'
  },
  {
    id: 'pet_004',
    name: '小白',
    species: 'dog',
    breed: '比熊犬',
    gender: 'female',
    age: '6岁',
    weight: '5kg',
    color: '白色',
    birthday: '2017-11-20',
    passingDate: '2026-06-17',
    avatar: 'https://picsum.photos/seed/pet4/400/400'
  }
];

// ========== 订单服务明细 ==========
const order001Services: OrderServiceItem[] = [
  { name: '上门接运服务', desc: '专车接送 · 标准距离(5km内)', price: 380 },
  { name: '宁静告别厅', desc: '容纳8人 · 2小时使用', price: 800 },
  { name: '单独火化', desc: '标准体型 · 独立火化炉', price: 1680 },
  { name: '汉白玉骨灰盒', desc: '典雅款 · 中号尺寸', price: 1880 },
  { name: '爪印留存', desc: '水晶滴胶 · 附纪念卡', price: 380 },
  { name: '毛发留存', desc: '玻璃许愿瓶 · 精美包装', price: 280 }
];

const order002Services: OrderServiceItem[] = [
  { name: '上门接运服务', desc: '专车接送 · 标准距离', price: 380 },
  { name: '追思告别厅', desc: '容纳20人 · 2小时使用', price: 1500 },
  { name: '单独火化', desc: '标准体型 · 独立火化炉', price: 1680 },
  { name: '紫檀木骨灰盒', desc: '珍藏款 · 手工雕琢', price: 1280 },
  { name: '爪印留存', desc: '水晶滴胶 · 附纪念卡', price: 380 },
  { name: '云纪念馆', desc: '永久保存 · 主题定制', price: 280 }
];

const order003Services: OrderServiceItem[] = [
  { name: '上门接运服务', desc: '专车接送', price: 380 },
  { name: '集体火化', desc: '环保火化 · 纪念花园撒放', price: 680 },
  { name: '毛发留存', desc: '水晶吊坠 · 精美包装', price: 368 },
  { name: '纪念相框', desc: '实木相框 · 含照片打印', price: 128 }
];

const order004Services: OrderServiceItem[] = [
  { name: '上门接运服务', desc: '紧急接运 · 专车接送', price: 380 }
];

// ========== 订单 ==========
// 计算规则: subtotal = sum(serviceItems.price)
//          totalPrice = subtotal - discountAmount
//          remainingAmount = totalPrice - paidAmount
export const mockOrderList: Order[] = [
  {
    id: 'order_001',
    orderNo: 'CS20260610001',
    pet: mockPetList[0],
    petInfo: mockPetList[0],
    status: 'cremating',
    createTime: '2026-06-10 09:30',
    createdAt: '2026-06-10 09:30',
    updateTime: '2026-06-10 14:20',
    pickupAddress: '北京市朝阳区望京街道某某小区3号楼2单元501',
    pickupTime: '2026-06-10 10:00',
    address: '北京市朝阳区望京街道某某小区3号楼2单元501',
    hallId: 'hall_001',
    hallName: '宁静厅',
    cremationType: 'single',
    urnProductId: 'urn_002',
    pawPrint: true,
    furSave: true,
    serviceItems: order001Services,
    // subtotal = 380+800+1680+1880+380+280 = 5400
    // discount = 0, totalPrice = 5400
    // paid = 1620 (30%订金), remaining = 3780
    totalPrice: 5400,
    paidAmount: 1620,
    discountAmount: 0,
    statusText: '火化进行中',
    currentStep: 3,
    customerName: '张女士',
    customerPhone: '138****6688',
    phone: '138****6688'
  },
  {
    id: 'order_002',
    orderNo: 'CS20260528002',
    pet: mockPetList[1],
    petInfo: mockPetList[1],
    status: 'completed',
    createTime: '2026-05-28 14:15',
    createdAt: '2026-05-28 14:15',
    updateTime: '2026-05-30 16:00',
    pickupAddress: '北京市海淀区中关村大街1号院8号楼',
    pickupTime: '2026-05-28 15:30',
    address: '北京市海淀区中关村大街1号院8号楼',
    hallId: 'hall_002',
    hallName: '追思厅',
    cremationType: 'single',
    urnProductId: 'urn_001',
    pawPrint: true,
    furSave: false,
    cloudMemorialId: 'memorial_001',
    serviceItems: order002Services,
    // subtotal = 380+1500+1680+1280+380+280 = 5500
    // discount = 275 (新客9.5折), totalPrice = 5500 - 275 = 5225
    // paid = 5225 (全额付清), remaining = 0
    totalPrice: 5225,
    paidAmount: 5225,
    discountAmount: 275,
    statusText: '服务已完成',
    currentStep: 6,
    customerName: '李先生',
    customerPhone: '139****2233',
    phone: '139****2233'
  },
  {
    id: 'order_003',
    orderNo: 'CS20260605003',
    pet: mockPetList[2],
    petInfo: mockPetList[2],
    status: 'ashes_ready',
    createTime: '2026-06-05 08:00',
    createdAt: '2026-06-05 08:00',
    updateTime: '2026-06-06 11:30',
    pickupAddress: '北京市西城区西直门南大街6号楼',
    pickupTime: '2026-06-05 08:30',
    address: '北京市西城区西直门南大街6号楼',
    cremationType: 'collective',
    pawPrint: false,
    furSave: true,
    serviceItems: order003Services,
    // subtotal = 380+680+368+128 = 1556
    // discount = 0, totalPrice = 1556
    // paid = 1556 (全额), remaining = 0
    totalPrice: 1556,
    paidAmount: 1556,
    discountAmount: 0,
    statusText: '骨灰待领取',
    currentStep: 5,
    customerName: '王大爷',
    customerPhone: '136****8899',
    phone: '136****8899'
  },
  {
    id: 'order_004',
    orderNo: 'CS20260617004',
    pet: mockPetList[3],
    petInfo: mockPetList[3],
    status: 'pending',
    createTime: '2026-06-17 07:45',
    createdAt: '2026-06-17 07:45',
    updateTime: '2026-06-17 07:45',
    pickupAddress: '北京市丰台区南三环西路16号',
    pickupTime: '2026-06-17 09:00',
    address: '北京市丰台区南三环西路16号',
    serviceItems: order004Services,
    // subtotal = 380
    // discount = 0, totalPrice = 380
    // paid = 0 (未支付订金), remaining = 380
    totalPrice: 380,
    paidAmount: 0,
    discountAmount: 0,
    statusText: '等待接运',
    currentStep: 1,
    customerName: '赵小姐',
    customerPhone: '137****5566',
    phone: '137****5566'
  }
];

// ========== 告别厅 ==========
export const mockFarewellHalls: FarewellHall[] = [
  {
    id: 'hall_001',
    name: '宁静厅',
    description: '小型告别厅，温馨雅致，适合小型宠物与亲友私密告别',
    capacity: 8,
    price: 800,
    availableTime: ['09:00-10:00', '10:30-11:30', '14:00-15:00', '15:30-16:30'],
    image: 'https://picsum.photos/seed/hall1/800/400'
  },
  {
    id: 'hall_002',
    name: '追思厅',
    description: '中型告别厅，庄重典雅，可容纳亲友齐聚送别',
    capacity: 20,
    price: 1500,
    availableTime: ['09:00-11:00', '13:30-15:30', '16:00-18:00'],
    image: 'https://picsum.photos/seed/hall2/800/400'
  },
  {
    id: 'hall_003',
    name: '永念厅',
    description: '大型告别厅，豪华装修，配备专业影音设备与追思视频制作',
    capacity: 50,
    price: 2800,
    availableTime: ['09:00-12:00', '13:00-16:00'],
    image: 'https://picsum.photos/seed/hall3/800/400'
  }
];

// ========== 骨灰盒 ==========
export const mockUrnProducts: UrnProduct[] = [
  {
    id: 'urn_001',
    name: '紫檀木骨灰盒',
    description: '精选紫檀实木，手工雕琢，纹理细腻，庄重典雅',
    price: 1280,
    material: '紫檀木',
    image: 'https://picsum.photos/seed/urn1/400/400'
  },
  {
    id: 'urn_002',
    name: '汉白玉骨灰盒',
    description: '天然汉白玉，洁白无瑕，象征纯洁永恒',
    price: 1880,
    material: '汉白玉',
    image: 'https://picsum.photos/seed/urn2/400/400'
  },
  {
    id: 'urn_003',
    name: '陶瓷骨灰罐',
    description: '景德镇手工陶瓷，描金彩绘，精美典雅',
    price: 980,
    material: '陶瓷',
    image: 'https://picsum.photos/seed/urn3/400/400'
  },
  {
    id: 'urn_004',
    name: '水晶骨灰盒',
    description: 'K9水晶材质，通透璀璨，永藏美好回忆',
    price: 2580,
    material: 'K9水晶',
    image: 'https://picsum.photos/seed/urn4/400/400'
  }
];

// ========== 纪念品 ==========
export const mockMemorialProducts: MemorialProduct[] = [
  {
    id: 'mem_001',
    name: '爪印泥套装',
    type: 'print',
    description: '记录爱宠独一无二的爪印，永久留存',
    price: 198,
    image: 'https://picsum.photos/seed/mem1/400/400'
  },
  {
    id: 'mem_002',
    name: '毛发吊坠',
    type: 'pendant',
    description: '将爱宠毛发封装入精美925银吊坠，随身携带',
    price: 368,
    image: 'https://picsum.photos/seed/mem2/400/400'
  },
  {
    id: 'mem_003',
    name: '纪念相框',
    type: 'photo',
    description: '实木相框，承载爱宠美好瞬间',
    price: 128,
    image: 'https://picsum.photos/seed/mem3/400/400'
  },
  {
    id: 'mem_004',
    name: '骨灰晶石吊坠',
    type: 'pendant',
    description: '将骨灰通过特殊工艺制成璀璨晶石',
    price: 888,
    image: 'https://picsum.photos/seed/mem4/400/400'
  },
  {
    id: 'mem_005',
    name: '定制油画',
    type: 'other',
    description: '专业画师手绘爱宠油画，艺术传承',
    price: 688,
    image: 'https://picsum.photos/seed/mem5/400/400'
  }
];

// ========== 云纪念馆 ==========
export const mockCloudMemorials: CloudMemorial[] = [
  {
    id: 'memorial_001',
    petName: '咪咪',
    petAvatar: 'https://picsum.photos/seed/pet2/400/400',
    birthDate: '2019-07-22',
    passDate: '2026-05-28',
    epitaph: '亲爱的咪咪，感谢你5年的温暖陪伴。你永远是我们家的小公主，愿你在喵星永远快乐撒娇，我们永远爱你想你。',
    candleCount: 128,
    flowerCount: 56,
    visitCount: 326,
    photos: [
      'https://picsum.photos/seed/mem_photo1/400/400',
      'https://picsum.photos/seed/mem_photo2/400/400',
      'https://picsum.photos/seed/mem_photo3/400/400',
      'https://picsum.photos/seed/mem_photo4/400/400'
    ],
    messages: [
      { id: 'msg_001', content: '咪咪小天使，在天堂要快乐呀~', createTime: '2026-06-01 10:20', authorName: '小明' },
      { id: 'msg_002', content: '愿你在另一个世界继续撒娇打滚', createTime: '2026-06-05 15:30', authorName: '王阿姨' },
      { id: 'msg_003', content: '想你了，可爱的咪咪宝贝', createTime: '2026-06-15 09:12', authorName: '主人' }
    ],
    createTime: '2026-05-29',
    themeIndex: 3
  },
  {
    id: 'memorial_002',
    petName: '豆豆',
    petAvatar: 'https://picsum.photos/seed/pet1/400/400',
    birthDate: '2016-03-15',
    passDate: '2026-06-10',
    epitaph: '亲爱的豆豆大暖男，感谢你8年的忠诚守护，你是全家人最温暖的阳光。汪星球没有病痛，尽情奔跑吧，我们永远记得你。',
    candleCount: 256,
    flowerCount: 89,
    visitCount: 512,
    photos: [
      'https://picsum.photos/seed/doudou1/400/400',
      'https://picsum.photos/seed/doudou2/400/400',
      'https://picsum.photos/seed/doudou3/400/400'
    ],
    messages: [
      { id: 'msg_004', content: '豆豆一路走好，你是最棒的狗狗', createTime: '2026-06-12 14:30', authorName: '邻居张叔' },
      { id: 'msg_005', content: '想念你每天在门口迎接我的样子', createTime: '2026-06-14 20:15', authorName: '小主人' }
    ],
    createTime: '2026-06-10',
    themeIndex: 0
  }
];

// ========== 周年祭提醒 ==========
export const mockAnniversaryReminders: AnniversaryReminder[] = [
  {
    id: 'rem_001',
    petId: 'pet_001',
    petName: '豆豆',
    date: '2027-03-15',
    title: '豆豆生日纪念',
    type: 'birthday',
    enabled: true,
    daysLeft: 271
  },
  {
    id: 'rem_002',
    petId: 'pet_001',
    petName: '豆豆',
    date: '2027-06-10',
    title: '豆豆离去一周年',
    type: 'passing',
    enabled: true,
    daysLeft: 358
  },
  {
    id: 'rem_003',
    petId: 'pet_002',
    petName: '咪咪',
    date: '2027-07-22',
    title: '咪咪生日纪念',
    type: 'birthday',
    enabled: true,
    daysLeft: 400
  },
  {
    id: 'rem_004',
    petId: 'pet_002',
    petName: '咪咪',
    date: '2027-05-28',
    title: '咪咪离去一周年',
    type: 'passing',
    enabled: false,
    daysLeft: 345
  }
];

// ========== 关怀回访 ==========
export const mockCareFollowUps: CareFollowUp[] = [
  {
    id: 'care_001',
    orderId: 'order_002',
    petName: '咪咪',
    date: '2026-05-29 14:00',
    type: 'phone',
    content: '电话回访客户情绪状态，客户表示刚送走咪咪心情低落，我们耐心倾听并给予安慰。客户对服务整体满意。',
    counselor: '心理咨询师 陈老师',
    status: 'done'
  },
  {
    id: 'care_002',
    orderId: 'order_002',
    petName: '咪咪',
    date: '2026-06-04 10:00',
    type: 'message',
    content: '微信消息推送心理疏导文章《如何与宠物好好告别》，并发送纪念馆链接邀请客户上传照片。',
    counselor: '关怀专员 小林',
    status: 'done'
  },
  {
    id: 'care_003',
    orderId: 'order_001',
    petName: '豆豆',
    date: '2026-06-18 15:00',
    type: 'phone',
    content: '火化服务完成后第三天电话回访，了解家属情绪状态，并通知骨灰盒制作进度。',
    counselor: '心理咨询师 陈老师',
    status: 'pending'
  },
  {
    id: 'care_004',
    orderId: 'order_003',
    petName: '旺财',
    date: '2026-06-20 09:30',
    type: 'visit',
    content: '计划上门回访王大爷，递送骨灰留存纪念品，并陪伴老人聊天倾诉。',
    counselor: '关怀专员 小林',
    status: 'pending'
  }
];

// ========== 首页快速入口 ==========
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

// ========== 服务步骤模板 ==========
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

// ========== 订单状态配置 ==========
export interface OrderStatusConfig {
  text: string;
  stepText: string;
  description: string;
  color: string;
  bgColor: string;
}

export const orderStatusConfig: Record<string, OrderStatusConfig> = {
  pending: { 
    text: '待处理', 
    stepText: 'Step 1',
    description: '已下单，正在安排接运车辆，请保持电话畅通。',
    color: '#F59E0B', bgColor: '#FFFBEB' 
  },
  picking_up: { 
    text: '接运中', 
    stepText: 'Step 1',
    description: '专业接运车辆已出发，正在前往您的地址。',
    color: '#7B5BFF', bgColor: '#F3F0FF' 
  },
  farewell: { 
    text: '告别中', 
    stepText: 'Step 2',
    description: '正在进行告别仪式，为爱宠做最后道别。',
    color: '#6366F1', bgColor: '#EEF2FF' 
  },
  cremating: { 
    text: '火化进行中', 
    stepText: 'Step 3',
    description: '正在进行火化处理，您可以通过进度条查看实时状态。',
    color: '#EF4444', bgColor: '#FEF2F2' 
  },
  ashes_ready: { 
    text: '骨灰待领取', 
    stepText: 'Step 5',
    description: '火化完成，骨灰已妥善保管，请预约时间领取或选择配送服务。',
    color: '#10B981', bgColor: '#ECFDF5' 
  },
  completed: { 
    text: '服务已完成', 
    stepText: '已完成',
    description: '全部服务已完成，感谢您的信任，我们将持续提供关怀回访服务。',
    color: '#6B7280', bgColor: '#F3F4F6' 
  },
  cancelled: { 
    text: '已取消', 
    stepText: '已取消',
    description: '该订单已取消，如有疑问请联系客服。',
    color: '#9CA3AF', bgColor: '#F3F4F6' 
  }
};

// ========== 工具：根据ID获取订单 ==========
export const getOrderById = (id: string): Order | undefined => {
  return mockOrderList.find(o => o.id === id);
};

// ========== 工具：根据宠物ID获取纪念馆 ==========
export const getMemorialByPetId = (petId: string): CloudMemorial | undefined => {
  return mockCloudMemorials.find(m => {
    const pet = mockPetList.find(p => p.id === petId);
    return pet && m.petName === pet.name;
  });
};

// ========== 工具：根据纪念馆ID获取纪念馆 ==========
export const getMemorialById = (id: string): CloudMemorial | undefined => {
  return mockCloudMemorials.find(m => m.id === id);
};
