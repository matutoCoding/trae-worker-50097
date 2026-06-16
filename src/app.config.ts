export default defineAppConfig({
  pages: [
    'pages/home/index',
    'pages/booking/index',
    'pages/memorial/index',
    'pages/mine/index',
    'pages/pickup-detail/index',
    'pages/pet-profile/index',
    'pages/farewell-hall/index',
    'pages/cremation/index',
    'pages/ashes/index',
    'pages/cloud-memorial/index',
    'pages/order-detail/index',
    'pages/care-followup/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#FFFFFF',
    navigationBarTitleText: '宠物善终',
    navigationBarTextStyle: 'black',
    backgroundColor: '#FAF9FF'
  },
  tabBar: {
    color: '#9CA3AF',
    selectedColor: '#7B5BFF',
    backgroundColor: '#FFFFFF',
    borderStyle: 'white',
    list: [
      {
        pagePath: 'pages/home/index',
        text: '首页'
      },
      {
        pagePath: 'pages/booking/index',
        text: '预约'
      },
      {
        pagePath: 'pages/memorial/index',
        text: '纪念'
      },
      {
        pagePath: 'pages/mine/index',
        text: '我的'
      }
    ]
  }
})
