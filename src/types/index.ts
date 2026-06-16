// 宠物信息
export interface PetInfo {
  id: string;
  name: string;
  species: 'dog' | 'cat' | 'rabbit' | 'bird' | 'other';
  breed: string;
  gender: 'male' | 'female';
  age: string;
  weight: string;
  avatar?: string;
  color?: string;
  birthday?: string;
  passingDate?: string;
}

// 订单状态
export type OrderStatus = 
  | 'pending'
  | 'picking_up'
  | 'farewell'
  | 'cremating'
  | 'ashes_ready'
  | 'completed'
  | 'cancelled';

// 火化类型
export type CremationType = 'single' | 'collective';

// 告别厅
export interface FarewellHall {
  id: string;
  name: string;
  description: string;
  capacity: number;
  price: number;
  availableTime: string[];
  image?: string;
}

// 骨灰盒
export interface UrnProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  material: string;
  image?: string;
}

// 纪念品
export interface MemorialProduct {
  id: string;
  name: string;
  type: 'urn' | 'pendant' | 'photo' | 'print' | 'other';
  description: string;
  price: number;
  image?: string;
}

// 云纪念馆
export interface CloudMemorial {
  id: string;
  petName: string;
  petAvatar?: string;
  birthDate: string;
  passDate: string;
  epitaph: string;
  candleCount: number;
  flowerCount: number;
  visitCount: number;
  photos: string[];
  messages: MemorialMessage[];
  createTime: string;
  themeIndex?: number;
}

export interface MemorialMessage {
  id: string;
  content: string;
  createTime: string;
  authorName: string;
}

// 周年祭提醒
export type AnniversaryReminderType = 'birthday' | 'passing' | 'custom';

export interface AnniversaryReminder {
  id: string;
  petId: string;
  petName: string;
  date: string;
  title: string;
  type: AnniversaryReminderType;
  enabled: boolean;
  daysLeft: number;
}

// 关怀回访
export type CareFollowUpType = 'phone' | 'message' | 'visit';
export type CareFollowUpStatus = 'pending' | 'done';

export interface CareFollowUp {
  id: string;
  orderId: string;
  petName: string;
  date: string;
  type: CareFollowUpType;
  content: string;
  counselor: string;
  status: CareFollowUpStatus;
}

// 订单项
export interface OrderServiceItem {
  name: string;
  desc: string;
  price: number;
}

// 订单
export interface Order {
  id: string;
  orderNo: string;
  pet: PetInfo;
  petInfo?: PetInfo;
  status: OrderStatus;
  createTime: string;
  createdAt?: string;
  updateTime: string;
  pickupAddress?: string;
  pickupTime?: string;
  address?: string;
  hallId?: string;
  hallName?: string;
  cremationType?: CremationType;
  urnProductId?: string;
  memorialProducts?: MemorialProduct[];
  pawPrint?: boolean;
  furSave?: boolean;
  cloudMemorialId?: string;
  serviceItems?: OrderServiceItem[];
  totalPrice: number;
  paidAmount?: number;
  discountAmount?: number;
  statusText?: string;
  currentStep: number;
  customerName: string;
  customerPhone: string;
  phone?: string;
}

// 服务步骤
export interface ServiceStep {
  key: string;
  title: string;
  description: string;
  status: 'done' | 'active' | 'pending';
}

// 快速入口
export interface QuickEntry {
  key: string;
  title: string;
  desc: string;
  pagePath: string;
  bgColor: string;
  emoji: string;
}
