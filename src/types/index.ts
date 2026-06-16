// 宠物信息
export interface PetInfo {
  id: string;
  name: string;
  species: string;
  breed: string;
  gender: 'male' | 'female';
  age: string;
  weight: string;
  avatar?: string;
  color: string;
  birthday?: string;
  passingDate?: string;
}

// 订单状态
export type OrderStatus = 
  | 'pending'      // 待处理
  | 'picking_up'   // 接运中
  | 'farewell'     // 告别中
  | 'cremating'    // 火化中
  | 'ashes_ready'  // 骨灰待取
  | 'completed'    // 已完成
  | 'cancelled';   // 已取消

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
  avatar?: string;
  banner?: string;
  description: string;
  createTime: string;
  visitCount: number;
  photos: string[];
  messages: MemorialMessage[];
}

export interface MemorialMessage {
  id: string;
  content: string;
  createTime: string;
  authorName: string;
}

// 周年祭提醒
export interface AnniversaryReminder {
  id: string;
  petId: string;
  petName: string;
  date: string;
  type: 'birthday' | 'passing' | 'custom';
  enabled: boolean;
}

// 关怀回访
export interface CareFollowUp {
  id: string;
  orderId: string;
  date: string;
  content: string;
  type: 'phone' | 'message' | 'visit';
  completed: boolean;
}

// 订单
export interface Order {
  id: string;
  orderNo: string;
  petInfo: PetInfo;
  status: OrderStatus;
  createTime: string;
  updateTime: string;
  pickupAddress?: string;
  pickupTime?: string;
  hallId?: string;
  hallName?: string;
  cremationType?: CremationType;
  urnProductId?: string;
  memorialProducts?: MemorialProduct[];
  pawPrint?: boolean;
  furSave?: boolean;
  cloudMemorialId?: string;
  totalPrice: number;
  paidAmount?: number;
  statusText: string;
  currentStep: number;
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
